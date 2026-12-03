# Proposal: make the ConversationRoot session header reusable for non-Conversation panels

**Status**: draft, archived — not to be submitted

> 归档说明（2026-12-03）：上游仓库已关闭 Issues，本文件**仅作仓库内留档**，不提交到任何地方、不开 PR、不发邮件。日后若宿主重开 Issue/讨论区，可直接拿去用。
**Affected host**: `@deepseek-ai/dsh-client-ui-conversation` (ConversationRoot)
**Reporter context**: `dsh-multipane` (a split-view plugin that takes over the `main` slot)

---

## 1. Current state

`ConversationRoot` builds the session title bar (`headerUtilities`) as a **mix of slot seats and inline factory calls**:

| Element | How the host renders it |
| --- | --- |
| `conversation.session.header.lineage` | slot seat (`renderSlot`) |
| `conversation.session.header.actions` | slot seat |
| `conversation.session.header.utilities` | slot seat |
| `conversation.session.header.corner` | slot seat, wrapped in `headerCorner` |
| `conversation.session.header.views.actions` | slot seat |
| **`contextMenu.button` (the `⋯` "more actions" trigger)** | **inline factory call, not a seat** |

Raw structure from `resources/app.asar` (whitespace added for readability):

```js
headerUtilities, children: [
  renderSlot(`conversation.session.header.utilities`, {}),
  renderFactorySlot(`contextMenu.button`, {
    target: { kind: `sessionHeader`, value: { sessionId } },
    label: t(`header.more`),
    className: ConversationRoot_module_css_default.headerMenuButton,
    size: `sm`
  })
]
```

and immediately after:

```js
(0, react_jsx_runtime.jsx)(`div`, {
  className: ConversationRoot_module_css_default.headerCorner,
  "data-conversation-header-corner": ``,
  children: renderSlot(`conversation.session.header.corner`, {})
})
```

The factory itself already refuses to draw an empty button:

```js
function ContextMenuButton({ target, label, className, size, useOpener, useRegisteredKinds, toggle }) {
  const id = react.useId()
  const expanded = useOpener(opener => opener === id)
  if (!useRegisteredKinds(kinds => kinds.includes(target.kind))) return null
  ...
}
```

So `contextMenu.button` is **conditional on a registered contribution for `target.kind`**, and currently `sessionHeader` is one of the registered kinds (`directory`, `file`, `image`, `session`, `sessionHeader`, `tab`, `url`, `workspace` — measured in a live host).

## 2. Problem

A plugin that occupies the `main` slot with its own key (for example `key: 'split-view', priority: -1`) replaces the whole `ConversationRoot`. Everything `ConversationRoot` renders **inline** goes away with it, while everything declared as a slot seat survives if the plugin re-renders those seats itself.

Consequences:

1. **The `⋯` button silently disappears.** Reproduced: enable `dsh-multipane`, open any session, look at the end of the title bar — the `更多操作` / `More actions` trigger is gone. Disable the plugin and it comes back immediately (no host restart needed).
2. **Every future inline element will be lost the same way.** Each time the host adds something directly inside `headerUtilities` (or `titleCluster`, or `headerCorner`), every main-slot-replacing plugin has to notice, re-derive the exact props, and re-render it by hand. This is an open-ended follow-the-host-internals contract.
3. **The plugin cannot reproduce the host's behaviour faithfully.** To re-render the trigger we must copy the host's own arguments (`target: { kind, value: { sessionId } }`, `size: 'sm'`, the CSS class), which are implementation details, not a published contract. We already had to add a wrapper element so our own overflow logic could measure it — the host has no way of knowing we exist.

## 3. Proposal

Two options, either one solves it.

### Option A — turn `contextMenu.button` into a slot seat (smallest change)

Inside `ConversationRoot`, replace the inline call with a seat, and keep the factory as the seat's **default occupant**:

```js
// before
headerUtilities, children: [
  renderSlot('conversation.session.header.utilities', {}),
  renderFactorySlot('contextMenu.button', { target, label: t('header.more'), className: …, size: 'sm' })
]

// after
headerUtilities, children: [
  renderSlot('conversation.session.header.utilities', {}),
  renderSlot('conversation.session.header.menu', {})   // seat; default occupant = the same factory call
]
```

where the seat is declared with `kind: 'single', scope: 'session'` and its built-in entry is the current `renderFactorySlot('contextMenu.button', …)` call, so **nothing changes visually for anyone not overriding it**.

- **Host effort**: one slot declaration + move one call into an entry. Low.
- **Compatibility**: purely additive. Existing plugins are unaffected; plugins that override the seat opt in explicitly. If a plugin overrides the seat and renders nothing, the `⋯` disappears by that plugin's own choice — which is the correct semantics.
- **Risk**: the seat must be declared by the `main.conversation` entry (that is what `renderSlot` authorisation is bound to), so the entry's `children` map grows by one key. From `ISSUE-session-scope.md` route 2, **duplicate declarations of the same slot name break boot**, so the name must be new and unique.

### Option B — expose a reusable whole-header entry (larger change, more future-proof)

Publish `conversation.session.header` as a **session-scoped** entry that any panel can render, with the host doing its own owner-prop injection:

```
// something like
renderFactorySlot('conversation.session.header', { variant: 'embedded' })
```

- **Host effort**: medium — the header currently gets `useConversationViews`, `useStore`, `selectView`, `setPinned`, `useEntryPins`, `useEntryActions`, `open`, `t`, `renderSlot` from the `main.conversation` entry's owner contract. A session-scoped variant has to make that injection available outside the Conversation panel.
- **Compatibility**: additive, but the injection surface is bigger, so it needs a documented contract.
- **Payoff**: solves the whole class of problems at once (title, mode chips, lineage, view strip, `⋯`), instead of one element at a time. It also unblocks anything else a plugin might want to host (floating windows, side-by-side compare, presentation mode).

**Preference**: Option A as an immediate fix (cheap, unblocks the current report), Option B as the structural answer. They are not mutually exclusive.

## 4. Minimal reproduction

1. Install `dsh-multipane` (any version that takes over `main`), enable it, and reload the client.
2. Open any session.
3. Look at the end of the session title bar: **the `⋯` (更多操作 / More actions) trigger is missing.**
4. Disable the plugin (`- id: split-view` / `disabled: true`, or the plugin's own toggle) and re-open the session: the trigger is back, and its menu contains `在应用中打开` (Open in app), `文件资源管理器`, `Android Studio`, `Git Bash`, `导出 Markdown`, `反馈`.

Measured both ways in a 0.2.3-alpha.2 host:

| State | `⋯` button present | Menu items |
| --- | --- | --- |
| plugin enabled | yes, after the plugin re-renders the factory itself (`aria-label="更多操作"`, `data-context-menu-trigger`) | 复制会话为 Markdown / 下载 Session 日志 / 在应用中打开 / 反馈 |
| plugin enabled, before the workaround | **absent** | — |
| plugin disabled (host renders) | present | same set |

## 5. Appendix — what a plugin currently needs to re-render it by hand

```js
renderFactorySlot('contextMenu.button', {
  target: { kind: 'sessionHeader', value: { sessionId } },
  label: t('更多操作'),
  className: 'dsv-btn dsv-hostbar-menu',
  size: 'sm'
})
```

Every one of these values is copied from `ConversationRoot`'s internals. `target.kind` in particular is a magic string that must match whatever the host registers; if it ever changes, the plugin's copy silently renders nothing (the factory's `useRegisteredKinds` guard turns a mistake into a silent no-op rather than an error, which makes it hard to notice).

A published seat or entry would remove this copying entirely.
