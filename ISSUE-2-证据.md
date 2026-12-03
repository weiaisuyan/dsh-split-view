# Issue #2 证据：会话头「对话 / 轨迹 / 上下文」入口为何消失

供回 Issue 引用。结论一句话：**插件从不挂载宿主的 per-session 会话头，而宿主也没有为「非 Conversation 面板」提供会话作用域入口，所以多栏视图下每栏都没有那一排视图入口。**

## 一、组件与来源

| 项 | 值 |
| --- | --- |
| 插件侧函数 | `SessionHead(props)`，`lib/client.js`（1.1.x 第 4195 行附近；1.0.x 第 4029 行附近） |
| 它渲染的宿主槽位 | `conversation.session.header`，找不到时回退 `conversation.header` |
| 宿主包（npm） | `@deepseek-ai/dsh-client-ui-conversation` |
| 宿主包（桌面版） | 打包进 `resources/app.asar` |
| 该槽位属主 | `main.conversation` 面板条目（`ConversationRoot`），只有它被渲染时才声明并注入 owner props |

## 二、关键事实：零调用点

```
git log --all -S "h(SessionHead" -- lib/client.js     → 空（所有分支）
git log --all -S "SessionHead, { sessionId" -- lib/client.js → 空
```

四个发布版本的源码里都**只有定义、没有任何调用**：

| 版本 | `function SessionHead` | 调用点数 |
| --- | --- | --- |
| v1.0.53 | 1 | 0 |
| v1.0.54 | 1 | 0 |
| v1.0.56 | 1 | 0 |
| v1.1.10 | 1 | 0 |

所以启用多栏后，每栏只有 `conversation.content` 工厂（消息 / 输入框 / 统计），**没有宿主会话头**。

## 三、A/B 实测（0.2.2-rc.1 + 1.0.53，独立 DSH_HOME，Edge headless + CDP）

探针：统计 `pane 内 .dsv-sessionhead` 与宿主会话头座位。

| 状态 | `.dsv-sessionhead` 数量 | 视图条按钮 |
| --- | --- | --- |
| 插件启用 | **0** | 无 |
| 插件禁用（同一页面，`prefs.update({enabled:false})` 后 4.5s） | **2** | 有（对话 / 轨迹） |

禁用后宿主自己渲染，所以出现 2 个（两栏各一个）。

## 四、补调用点为什么会失败

尝试：把 `SessionHead` 挂进 `TabContent` 的 `SessionProvider` 子树（唯一具备会话作用域的位置）。

实测结果：

```
headCount=1   headHeight=0   stripButtons=[]   viewEntries=[chat:对话, trajectory:轨迹]
```

组件确实挂上了，但渲染成 **0 高、0 个按钮**。原因是这些 owner props 由宿主按**条目契约**注入，不在插件能拿到的 `HOST_SLOT_PROPS` 里：

- `useConversationViews`
- `useStore`
- `selectView`
- `setPinned`
- `useEntryPins`
- `useEntryActions`
- `open`

（完整清单见仓库根目录 `ISSUE-session-scope.md` 的 route 3 一节，那里记录了四次尝试及各自报错。）

该改动已在两条线上**撤回**，最终 diff 不含它。

## 五、复现与验收口径

复现（无需插件）：在 0.2.2-rc.1 上启用任一多栏插件前，先确认 `document.querySelectorAll('.dsv-sessionhead').length === 0` 且宿主会话头座位数为 2；点「上下文 / 对话详情」按钮有反应。启用后座位数变 0，按钮消失。

验收「Issue #2 修好」必须同时满足：

1. 每栏 `.dsv-sessionhead` 数量为 1；
2. 高度 > 0；
3. 里面有 `对话 / 轨迹 / 上下文` 这类按钮，且点击后正文确实切换；
4. 与禁用插件时的按钮集合一致。

按第四节的结果，仅补调用点达不到 2 和 3。

## 六、根治方向

1. **宿主侧**：给非 Conversation 面板一个会话作用域的 header 入口，或放宽 `renderSlot` 的按条目授权（`ISSUE-session-scope.md` 就是这份上游提案）。
2. **插件侧自绘**：自己画一条等价的视图切换条。代价是要复刻宿主的视图注册表消费逻辑，并处理与 `conversation.view` 条目并存的二套状态问题，风险高于收益。
