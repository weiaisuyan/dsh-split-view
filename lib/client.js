window.__ModuleLoader__.load({
	id: "dsh-multipane",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

		let react = require("react");
		const h = react.createElement;



		//#region constants
		const PANEL_ID = "split-view";
		/**
		 * 插件显示名（侧栏入口 + 设置分区标题都用它）。
		 *
		 * 改名字只改这一行。四个字，与「多栏」语义衔接。
		 */
		const PLUGIN_LABEL = "多栏视图";
		/* 与 package.json 的 version 必须一致（发版时两处同改；check-names.cjs 会校验）。 */
const PLUGIN_VERSION = "1.1.14";
		const NPM_LATEST_URL = "https://registry.npmjs.org/dsh-multipane/latest";


		//#region i18n
		/**
		 * 中英切换：只读宿主的「当前语言」，文案自己查表。
		 *
		 * 为什么不直接 ctx.locale.register(ns, { zh, en }) + bind(ns)：
		 * 宿主 translate() 的 fallback 链末端必定补 'en'（见 dsh-client-locale/lib/client.js，
		 * fallbackChain 末尾强制 push 'en'），只注册 en 字典时中文界面会落到英文；
		 * 而且注册表捕获的文案在语言切换时不会重算，做不到「切了就变」。
		 * 这里 t() 在**渲染时**现取，语言一变、界面重渲染，文案自然跟着变。
		 */
		const I18N = { lang: "zh", ctx: void 0 };
		/** 中文原文 → 英文。查不到就退回中文（宁可中文，也不要空白或 key）。 */
		const I18N_EN = {
			"多栏视图": "Multi-pane",
			"石墨灰": "Graphite",
			"雾蓝": "Mist blue",
			"青绿": "Teal",
			"草绿": "Grass",
			"藕紫": "Mauve",
			"雾玫": "Rose",
			"琥珀": "Amber",
			"细": "Thin",
			"标准": "Normal",
			"粗": "Thick",
			"很粗": "Heavy",
			"很淡": "Very light",
			"偏淡": "Light",
			"适中": "Medium",
			"实色": "Solid",
			"JSON 设置文件": "JSON settings file",
			"不是有效的 JSON 文件": "Not a valid JSON file",
			"文件内容不是设置对象": "This file does not contain a settings object",
			"文件里没有可识别的设置项": "No recognizable settings in this file",
			"文件里的设置项都不认识（可能来自别的插件）": "None of these settings are recognized (they may come from another plugin)",
			"该标签页渲染失败：{0}": "This tab failed to render: {0}",
			"多栏视图渲染失败：{0}": "Multi-pane failed to render: {0}",
			"回到单栏视图": "Back to single pane",
			"这个版本没有提供会话内容区域": "This version does not expose a session content area",
			"sessions 服务不可用": "sessions service unavailable",
			"正在打开会话…": "Opening session…",
			"该会话暂时没有可用的绑定": "This session has no binding available yet",
			"这个版本没有提供会话上下文": "This version does not expose session context",
			"{0} — 已锁定（右键解锁后才能关闭）": "{0} — locked (right-click to unlock before closing)",
			"{0} — {1}（右键可锁定）": "{0} — {1} (right-click to lock)",
			"双击或中键关闭": "double-click or middle-click to close",
			"中键关闭": "middle-click to close",
			"关闭标签": "Close tab",
			"关闭 {0}": "Close {0}",
			"新会话": "New session",
			"已失效会话": "Expired session",
			"未命名会话": "Untitled session",
			"松手：加到这一栏": "Drop: add to this pane",
			"最多 {0} 栏": "Up to {0} panes",
			"新建标签": "New tab",
			"最多支持 {0} 栏": "Up to {0} panes supported",
			"松手：在这一栏左侧新开一栏": "Drop: open a new pane to the left",
			"松手：在这一栏右侧新开一栏": "Drop: open a new pane to the right",
			"轮次": "Turns",
			"用量": "Usage",
			"缓存命中": "Cache hit",
			"智能体": "Agent",
			"没有可用的统计": "No stats available",
			"收起右侧边栏": "Collapse right sidebar",
			"打开右侧边栏": "Open right sidebar",
			"更多操作": "More actions",
			"更多": "More",
			"暂无可用视图": "No views available",
			"更多会话视图": "More session views",
			"不显示": "Hidden",
			"顶部": "Top",
			"底部": "Bottom",
			"会话视图切换条": "Session view switcher",
			"每栏顶部（或底部）那一行视图切换条。内容自动跟随应用当前的视图列表，不写死任何一项；装了新插件、或插件新增了视图，会自动出现。下面每一项可单独开关、上下排序。": "The row of view tabs at the top (or bottom) of each pane. It follows the app's current view list instead of hard-coding entries, so new plugins and new views appear automatically. Each item below can be toggled and reordered.",
			"视图切换条位置": "Switcher position",
			"显示哪些视图、什么顺序": "Which views to show, in what order",
			"共发现 {0} 个已注册视图。关掉的会被收进「…」按钮，点开还能选；顺序决定它们在条上的先后。": "{0} registered views found. Hidden ones go into the \"…\" button and stay selectable; the order sets their place in the bar.",
			"暂无可用视图。": "No views available.",
			"点击显示": "Click to show",
			"点击隐藏（收进「…」）": "Click to hide (moves into \"…\")",
			"显示 {0}": "Show {0}",
			"上移": "Move up",
			"上移 {0}": "Move {0} up",
			"下移": "Move down",
			"下移 {0}": "Move {0} down",
			"恢复默认顺序与显示": "Restore default order and visibility",
			"{0} 最暗": "{0} darkest",
			"{0} 最亮": "{0} brightest",
			"颜色": "Color",
			"跟随全局": "Follow global",
			"当前跟随全局色；点一下改成单独颜色": "Currently follows the global color; click for a separate color",
			"点一下恢复跟随全局色": "Click to follow the global color again",
			"已单独设置": "Custom color",
			"选择颜色": "Choose color",
			"选一个颜色（选完自动变成单独颜色）": "Pick a color (switches to a custom color automatically)",
			"已导出：{0}": "Exported: {0}",
			"已取消导出": "Export canceled",
			"导出失败：{0}": "Export failed: {0}",
			"已恢复 {0} 项设置（来自 {1}）": "Restored {0} settings from {1}",
			"恢复失败：{0}": "Restore failed: {0}",
			"读取文件失败": "Could not read the file",
			"设置备份": "Settings backup",
			"导出一个 JSON 文件，换机器或重装后导回来即可还原全部外观与开关。文件只含本插件设置，不含会话内容。": "Export a JSON file and import it on another machine or after a reinstall to restore every appearance setting and toggle. The file contains only this plugin's settings, no session content.",
			"导出设置文件": "Export settings file",
			"从文件恢复": "Restore from file",
			"激活会话": "Active session",
			"打开并显示": "Open and shown",
			"打开未显示": "Open but hidden",
			"未打开会话": "Not open",
			"会话 A": "Session A",
			"会话 B": "Session B",
			"悬停": "Hover",
			"会话 C": "Session C",
			"锁定": "Locked",
			"拖文件到这里": "Drop files here",
			"实时预览 · 实际大小": "Live preview · actual size",
			"收起": "Collapse",
			"展开": "Expand",
			"收起高级项": "Collapse advanced",
			"更多（高级项）": "More (advanced)",
			"恢复本组默认": "Reset this group",
			"全局线条颜色": "Global line color",
			"所有线条默认用这个颜色；下面每一组都可以单独换成别的颜色。": "Every line uses this color by default; each group below can override it.",
			"自定义": "Custom",
			"自定义全局线条颜色": "Custom global line color",
			"任意颜色；选完所有「跟随全局」的线都会变": "Any color; every line set to follow global will change",
			"{0}（正在使用）": "{0} (in use)",
			"栏间分隔条": "Pane divider",
			"两栏之间那条竖线；悬停或拖动时自动变实色，方便对准。": "The vertical line between panes; it turns solid on hover or drag so you can aim.",
			"平时浓度": "Idle opacity",
			"不悬停、不拖动时有多浓": "Opacity when not hovering or dragging",
			"粗细": "Thickness",
			"标签页焦点线": "Tab focus line",
			"激活标签底部那条横线；焦点栏最亮，其它栏更淡，悬停居中。": "The underline under the active tab; brightest in the focused pane, lighter in others, in between on hover.",
			"焦点栏浓度": "Focused pane opacity",
			"你正在操作的那一栏": "The pane you are working in",
			"非焦点栏浓度": "Unfocused pane opacity",
			"其它栏的激活标签": "Active tabs in other panes",
			"悬停时浓度": "Hover opacity",
			"鼠标移到非焦点栏上时，那一栏当前标签的下划线与淡底有多浓（把鼠标移到这一行，预览里会框出「悬停」标签）": "How strong the underline and tint are on a non-focused pane's active tab while the pointer is over it (hover this row to see the \"Hover\" tab outlined in the preview)",
			"侧栏会话行": "Sidebar session rows",
			"会话列表每一行的左竖线和底色，按四种状态区分：焦点 / 已打开并显示 / 已打开未显示 / 未打开。": "The left bar and background of each session-list row, by state: focused / open and shown / open but hidden / not open.",
			"焦点行竖线浓度": "Focused row bar opacity",
			"你正在看的那个会话": "The session you are viewing",
			"焦点行底色浓度": "Focused row background opacity",
			"焦点行竖线粗细": "Focused row bar thickness",
			"拖动滑轨，0.5% 一档，最大 30%（占会话行宽度）": "Drag the slider; 0.5% steps, up to 30% of the session-row width",
			"最粗 8px；调这里最直观": "Up to 8px; the most visible knob",
			"焦点行文字加粗": "Bold focused row text",
			"默认不加粗（本机中文字体只有常规/粗两档，加粗会明显变重）": "Off by default (the CJK font here only has regular and bold, so bold looks much heavier)",
			"打开显示行竖线浓度": "Shown-row bar opacity",
			"已打开、并且是某一栏当前标签": "Open and the active tab of a pane",
			"打开行底色浓度": "Open-row background opacity",
			"「打开显示」和「打开未显示」共用": "Shared by \"open and shown\" and \"open but hidden\"",
			"打开行竖线粗细": "Open-row bar thickness",
			"「打开未显示」也画竖线": "Draw a bar for \"open but hidden\" too",
			"默认不画：开过但没显示在屏幕上的会话，只保留底色": "Off by default: sessions that are open but not on screen only get the tint",
			"拖放提示": "Drag and drop",
			"拖文件进窗口时的目标栏边框，拖标签时的虚线框、半屏预览、虚位标签，统一在这一组调。": "Target-pane border when dropping files, plus the dashed box, half-pane preview and placeholder tab when dragging tabs — all tuned here.",
			"边框浓度": "Border opacity",
			"边框、虚线、边缘线都用它": "Used for borders, dashed outlines and edge lines",
			"目标栏蒙层浓度": "Target pane tint opacity",
			"拖文件时整栏那层淡色": "The tint over the whole pane while dragging files",
			"线条粗细": "Line thickness",
			"半屏预览底色": "Half-pane preview color",
			"拖到栏边缘「新开一栏」时那块半屏": "The half pane shown when dropping on an edge to open a new pane",
			"虚位标签底色": "Placeholder tab color",
			"拖到标签条时「松手：加到这一栏」那块": "The \"drop: add to this pane\" target on the tab bar",
			"其它细节": "Other details",
			"锁定标签的底色、标签重排时的插入竖线。": "Background of locked tabs, and the insertion line when reordering tabs.",
			"锁定标签底色浓度": "Locked tab background opacity",
			"重排插入线浓度": "Reorder insertion line opacity",
			"拖动标签换位时，标出「将插到这里」的那条细竖线（平时不存在；把鼠标移到这一行才在预览里显示）": "The thin vertical line marking \"insert here\" while dragging a tab (not shown normally; hover this row to preview it)",
			"运行中呼吸": "Running pulse",
			"会话在执行任务时，它在侧栏那一行的底色会一浓一淡地「呼吸」，一眼就能看出哪个还在干活。按任务真实的运行状态判断，不是估的。": "While a session is running a task its sidebar row gently pulses, so you can see at a glance who is still working. Driven by real task state, not an estimate.",
			"开启呼吸": "Enable pulse",
			"关掉后静默，不占资源": "Silent and free when off",
			"哪几类「正在跑」的会话要呼吸（可多选）：": "Which running sessions should pulse (multi-select):",
			"已激活": "Active",
			"你现在正在看的那一行": "The row you are viewing now",
			"已打开且显示": "Open and shown",
			"已经拖进某一栏、并且是那一栏当前标签": "Dragged into a pane and active there",
			"已打开未显示": "Open but hidden",
			"打开了、但在后台标签里": "Open but in a background tab",
			"未打开": "Not open",
			"还在侧栏列表里、没拖进多栏的会话": "Still only in the sidebar, not dragged into a pane",
			"跟随「已打开且显示」": "Same as \"open and shown\"",
			"低点 / 高点 / 节奏都用「已打开且显示」那一组": "Low, high and tempo all use the \"open and shown\" group",
			"亮度范围（最暗 ↔ 最亮）": "Brightness range (darkest ↔ brightest)",
			"当前底板 {0}%": "Base {0}%",
			"两个滑块之间就是呼吸范围": "The two handles define the pulse range",
			"两个滑块之间就是呼吸范围；白线 = 当前底板 {0}%": "The two handles define the pulse range; white line = base {0}%",
			"节奏": "Tempo",
			"没有找到插件市场。请关闭这个窗口，改从左侧「插件市场」→「已安装」里更新本插件。": "Plugin marketplace not found. Close this window and update this plugin from \"Plugin marketplace\" → \"Installed\" on the left.",
			"打开插件市场面板失败：": "Could not open the plugin marketplace panel: ",
			"。请改从左侧「插件市场」更新。": ". Please update from \"Plugin marketplace\" on the left instead.",
			"正在检查…": "Checking…",
			"发现新版本 {0}": "New version {0} available",
			"已是最新版本（{0}，{1} 检查）": "Up to date ({0}, checked {1})",
			"插件市场未启用更新检查": "The marketplace does not support update checks",
			"返回里没有版本信息": "No version info in the response",
			"已是最新版本（{0}，{1} 检查）；npm 上已有 {2}，插件市场还没放行，稍后再点一次": "Up to date ({0}, checked {1}); npm already has {2} but the marketplace has not published it yet — try again shortly",
			"返回里没有版本号": "No version number in the response",
			"已是最新版本（{0}）": "Up to date ({0})",
			"本机没有可用的插件市场（dshmarket），无法在这里自动安装。到「插件」页填 ": "No plugin marketplace (dshmarket) here, so this cannot install automatically. On the \"Plugins\" page, fill in ",
			" 安装。": " to install.",
			"检查失败：{0}": "Check failed: {0}",
			"正在从 npm 下载…": "Downloading from npm…",
			"已更新到 {0}，重启 App 后生效": "Updated to {0}; restart the app to apply",
			"已更新到 {0}，但依赖登记没同步（{1}）：下次装/卸别的插件可能把它退回旧版": "Updated to {0}, but the profile's dependency record was not synced ({1}) — installing or removing another plugin later may roll it back",
			"更新失败：{0}": "Update failed: {0}",
			"正在更新…": "Updating…",
			"现在有 {0} 个会话正在运行。更新会替换插件文件，那个会话可能在半路读到新旧混着的代码而报错。确定要继续，就再点一次「仍然更新」。": "{0} sessions are running now. Updating replaces plugin files, so a running session may read a mix of old and new code and fail. Click \"Update anyway\" again to continue.",
			"HTTP {0}{1}": "HTTP {0}{1}",
			"：": ":",
			"没有返回操作 id": "No operation id returned",
			"已更新{0}{1}": "Updated{0}{1}",
			"到 ": " to ",
			"，重启 App 后生效": ", restart the app to apply",
			"，刷新页面即可生效": ", refresh the page to apply",
			"这个版本刚发布，市场还要等几分钟才能装。过会儿再点一次「立即更新」就行。": "This version was just published; the marketplace needs a few minutes. Click \"Update now\" again shortly.",
			"正在更新… {0}%": "Updating… {0}%",
			"等待超时，请到插件市场查看结果": "Timed out waiting; check the result in the plugin marketplace",
			"已启用": "Enabled",
			"已停用": "Disabled",
			"把对话区变成可分栏的工作区：多个会话并排，各自有输入框、工具调用和插件面板。": "Turns the chat area into a splittable workspace: several sessions side by side, each with its own input box, tool calls and plugin panels.",
			"当前版本 {0}": "Version {0}",
			"检查中…": "Checking…",
			"检查更新": "Check for updates",
			"插件市场": "Plugin marketplace",
			"基本": "Basics",
			"总开关与入口": "Master switch and entry",
			"启用{0}": "Enable {0}",
			"已启用：打开 App 直接进入工作区，点左侧会话替换当前标签。": "Enabled: the app opens straight into the workspace; click a session on the left to replace the current tab.",
			"未启用：保持原生单栏对话界面。": "Disabled: keeps the native single-pane chat UI.",
			"界面元素": "UI elements",
			"每一栏里显示什么": "What each pane shows",
			"显示会话头": "Show session header",
			"已关闭：每栏不显示标题 / 标准模式 / 子智能体 / 右侧按钮那一行。": "Off: panes hide the row with title / standard mode / sub-agents / right-side buttons.",
			"已开启：每栏顶部显示标题、标准模式、子智能体、右侧按钮那一行。": "On: panes show the title, standard mode, sub-agents and right-side buttons row at the top.",
			"显示视图切换条": "Show view switcher bar",
			"已关闭：每栏不显示「对话 / 轨迹 / 上下文 …」那一行。": "Off: panes hide the \"Chat / Trace / Context …\" row.",
			"已开启：每栏显示「对话 / 轨迹 / 上下文 …」那一行。位置与显示哪些视图，见下面两项。": "On: panes show the \"Chat / Trace / Context …\" row. Position and which views appear are set in the next two items.",
			"双击关闭标签": "Double-click to close tabs",
			"Ctrl+W 关闭标签": "Ctrl+W closes the tab",
			"已关闭：Ctrl+W 按应用默认行为处理（关闭窗口）。": "Off: Ctrl+W falls back to the app default (close the window).",
			"已开启：Ctrl+W 关闭当前栏的当前标签。": "On: Ctrl+W closes the current tab of the active pane.",
			"最后一个标签时关闭窗口": "Close the window on the last tab",
			"需要先打开上面的「Ctrl+W 关闭标签」。": "Turn on \"Ctrl+W closes the tab\" above first.",
			"已关闭：只剩一个标签时 Ctrl+W 不动作，标签保留。": "Off: Ctrl+W does nothing when only one tab is left.",
			"已开启：只剩一个标签时再按 Ctrl+W 直接关闭窗口。": "On: pressing Ctrl+W again on the last tab closes the window.",
			"已关闭：双击标签不关闭（中键、× 仍然可用）。": "Off: double-clicking a tab does not close it (middle-click and × still work).",
			"已开启：双击标签直接关闭（中键、× 也可用）。": "On: double-clicking a tab closes it (middle-click and × also work).",
			"窄栏隐藏轮次导航条": "Hide the turn rail in narrow panes",
			"栏宽不超过 {0}px 时隐藏这条导航；每栏按自己的宽度判断。": "Hidden when a pane is {0}px wide or narrower; each pane is judged on its own width.",
			"已关闭：无论栏多窄都显示这条导航。": "Off: the rail stays visible no matter how narrow a pane gets.",
			"隐藏阈值": "Hide below",
			"0 = 永不隐藏；默认 240px": "0 = never hide; default 240px",
			"在侧边栏显示入口": "Show entry in sidebar",
			"已关闭：侧边栏不显示本插件入口。": "Off: the sidebar hides this plugin's entry.",
			"已开启：侧边栏显示本插件入口（默认）。": "On: the sidebar shows this plugin's entry (default).",
			"外观": "Appearance",
			"颜色、粗细、呼吸": "Colors, thickness, pulse",
			"交互": "Interaction",
			"动效说明": "Motion",
			"动效依赖系统动画设置，系统关闭动画时 DSH 会自动静止，属设计行为。": "Animations follow the Windows animation setting. With system animations off, DSH stays still by design.",
			"鼠标移到任一组上，上方预览会高亮对应元素；每组可单独换色，也可全部跟随全局色。": "Hover any group to highlight it in the preview above; each group can take its own color or follow the global one.",
			"怎么用": "How to use",
			"点左侧会话，替换当前标签；把会话拖进标签栏可新开标签。": "Click a session on the left to replace the current tab; drag a session onto the tab bar to open a new tab.",
			"把会话拖到两栏之间的分隔条上，会在那里拆出一栏。": "Drag a session onto the divider between two panes to split a new pane there.",
			"标签支持中键关闭、双击关闭；右键可锁定，锁定后要先解锁才能关。": "Tabs close on middle-click or double-click; right-click locks a tab, and a locked tab must be unlocked before it closes.",
			"布局和启用状态存在本机，升级插件或重启 App 后自动恢复。": "Layout and enabled state are stored locally and restored after plugin upgrades or app restarts.",
			"备份与恢复": "Backup and restore",
			"导出 / 导入设置文件": "Export / import settings file",
			"回到会话（退出设置）": "Back to sessions (leave settings)",
			"进入会话": "Go to sessions",
			"更新完成": "Update complete",
			"更新没有完成": "Update did not finish",
			"当前版本": "Current version",
			"新版本": "New version",
			"检查时间": "Checked at",
			"刷新页面": "Refresh page",
			"稍后": "Later",
			"立即更新": "Update now",
			"重新检查": "Check again",
			"插件市场 · 已安装": "Plugin marketplace · Installed",
			"关闭": "Close",
			"启用后，对话区会变成 Hermes 式工作区：顶部一条标签栏，可并排多个会话，每个会话都有独立输入框。": "Once enabled the chat area becomes a workspace: a tab bar on top, several sessions side by side, each with its own input box.",
			"未启用（保持原生单栏对话）": "Disabled (keep the native single-pane chat)",
			"要回到会话：点左侧栏的「多栏视图」，或直接关掉本设置页。完整的外观设置在「多栏视图」里。": "To get back to the sessions, click \"Multi-pane\" in the left sidebar, or simply close this settings page. Full appearance settings live in \"Multi-pane\".",
			"解锁标签": "Unlock tab",
			"锁定标签": "Lock tab"
		};
		function isZhLang(id) {
			return typeof id !== "string" || id === "" ? true : id.toLowerCase().startsWith("zh");
		}
		/** 宿主当前语言 id；拿不到就按中文（本插件母语是中文）。 */
		function hostLangId() {
			try {
				const locale = I18N.ctx?.get?.("locale");
				const active = locale?.getSnapshot?.()?.active;
				if (typeof active === "string" && active !== "") return active;
			} catch {
				/* 宿主没有 locale 服务时按中文 */
			}
			return I18N.lang;
		}
		/**
		 * 取一条文案。params 是数组时 {0} {1} 按下标替换；
		 * 中文界面原样返回（不做替换，模板本来就在调用处插好了值）。
		 */
		function t(text, params) {
			const raw = typeof text === "string" ? text : String(text === void 0 || text === null ? "" : text);
			const base = isZhLang(I18N.lang) ? raw : typeof I18N_EN[raw] === "string" ? I18N_EN[raw] : raw;
			if (params === void 0 || params === null || base.indexOf("{") < 0) return base;
			return base.replace(/\{(\d+)\}/g, (all, index) => {
				const value = Array.isArray(params) ? params[Number(index)] : params[index];
				return value === void 0 || value === null ? all : String(value);
			});
		}
		/** 插件显示名：侧栏入口标签用它，跟随界面语言。 */
		function pluginName() {
			return t(PLUGIN_LABEL);
		}
		/** 设置页标题：中英都给（用户要求标题常显双语，正文随语言）。 */
		function pluginTitle() {
			return "多栏视图 (Multi-pane)";
		}
		/**
		 * 宿主侧（lib/index.js 的自更新路由）回的是中文错误串，
		 * 英文界面下按前几条已知形状翻一遍；认不出的原样显示。
		 */
		const HOST_MESSAGE_PATTERNS = [
			[/^下载失败：([\s\S]+)$/, "Download failed: {0}"],
			[/^解压失败：([\s\S]+)$/, "Extraction failed: {0}"],
			[/^包里没有 package\.json$/, "The package has no package.json"],
			[/^包内版本是 ([\s\S]+)，不是 ([\s\S]+)$/, "Package version is {0}, not {1}"],
			[/^已安装 ([\s\S]+)$/, "Installed {0}"],
			[/^version 参数不合法$/, "Invalid version parameter"]
		];
		function hostMessage(text) {
			const raw = String(text === void 0 || text === null ? "" : text);
			if (raw === "" || isZhLang(I18N.lang)) return raw;
			for (const rule of HOST_MESSAGE_PATTERNS) {
				const matched = raw.match(rule[0]);
				if (matched !== null) return t(rule[1], matched.slice(1));
			}
			return raw;
		}
		/**
		 * 宿主自己在会话头里那颗「更多/更多操作」按钮的文案，各语言都认 ——
		 * 名称取自宿主 DOM 的 aria-label，按宿主当前语言渲染，所以不能只比中文。
		 */
		const HOST_MORE_LABELS = ["更多操作", "更多", "More actions", "More"];
		function isHostMoreLabel(label) {
			if (typeof label !== "string") return false;
			return HOST_MORE_LABELS.some((text) => label === text || label.indexOf(text) >= 0);
		}
		/** 把宿主语言抄进 I18N.lang，并让整棵界面重渲染（借 prefs 的订阅者）。 */
		function syncLang() {
			const id = hostLangId();
			I18N.lang = typeof id === "string" && id !== "" ? id : "zh";
			try {
				prefs.setLang(I18N.lang);
			} catch {
				/* prefs 还没建好（极早期调用）就先只更新 I18N.lang */
			}
		}
		//#endregion
		/**
		 * 插件市场把自己注册成客户端服务 `market`（`ctx.provide("market", …)`），
		 * 并提供 render() 用来把它的完整面板嵌进任何宿主界面。
		 * 安装/更新/回滚/会话运行检查全是它自己的逻辑 —— 凡是「自己再实现一遍」的做法
		 * 都会漏掉它的某个参数（confirmAgentsRunning、缓存时间戳、同版本重装保护…），
		 * 所以这里只调它的 render()，不复制它的流程。
		 */
		function getMarketService() {
			try {
				const ctx = window.__dsv === void 0 ? void 0 : window.__dsv.ctx;
				if (ctx === void 0 || ctx === null || typeof ctx.reflect?.get !== "function") return null;
				const svc = ctx.reflect.get("market");
				return svc !== null && svc !== void 0 && typeof svc.render === "function" ? svc : null;
			} catch {
				return null;
			}
		}
		/* 插件市场的公开更新 API v1（dshmarket 提供，见其 UPDATE-API-V1.md）。
		   它自己负责装包/校验版本/回滚，我们只负责触发和显示结果——
		   不要再自己去跑 npm install，那会覆盖正在运行的文件。 */
		const PKG_NAME = "dsh-multipane";
		const MARKET_CAPS_URL = "/dsh-market/api/v1/capabilities";
		const MARKET_UPDATES_URL = "/dsh-market/api/v1/updates";
		const MARKET_OPS_URL = "/dsh-market/api/v1/operations";
		/* 自己的更新通道（host 侧注册，见 lib/index.js）：直接走 npm registry，
		   不经 pnpm 的版本等待期，也不经第三方插件市场的同步。 */
		const SELF_STATUS_URL = "/dsh-multipane/status";
		const SELF_UPDATE_URL = "/dsh-multipane/update";
		/* 按 x.y.z 数值比较，不能用字符串比大小：字典序下 "1.0.10" < "1.0.9"，
		   而且降级场景（本地 1.0.10、线上 1.0.9）会被误判成「有新版本」。 */
		function compareVersion(a, b) {
			const pa = String(a).split(".");
			const pb = String(b).split(".");
			for (let index = 0; index < Math.max(pa.length, pb.length); index += 1) {
				const na = parseInt(pa[index], 10);
				const nb = parseInt(pb[index], 10);
				const va = Number.isFinite(na) ? na : 0;
				const vb = Number.isFinite(nb) ? nb : 0;
				if (va !== vb) return va > vb ? 1 : -1;
			}
			return 0;
		}
		const STORAGE_KEY = "dsh-split-view:workspace:v1";
		const STYLE_ID = "dsh-split-view-style";
		/* 自清开关：宿主说插件已被禁用后置 true。置上之后，所有"补样式 / 补行标记"的
		   心跳都必须停手 —— 否则 700ms 那一拍会把刚删掉的 <style> 和 data-dsv-row 又加回来，
		   用户看到的就是"清了又回来、根本关不掉"。页面重新加载后归 false。 */
		let hostPurged = false;
/* 轮次导航条的阈值规则单独一张表：阈值是设置项，改一次只重写这一小段。 */
const RAIL_STYLE_ID = "dsh-split-view-rail-threshold";
		const CONTENT_FACTORY = "conversation.content";
		const PANE_SLOT = "split-view.pane";
		const RETAIN_SOURCE = "splitView";
		/* ⚠️ 不要用 "mainView" 当保留来源。
		   踩过两次坑：
		     ① 只用 "splitView" → retainedBy.mainView 恒 0 → 宿主 completionUnread 永不清除
		        （点开看过的会话绿点还在）
		     ② 改用 "mainView" → 和宿主自己的 blank 会话**同时**持有 mainView，
		        而宿主 mainSessionId = 「第一个含 mainView 的会话」（按 byId 键顺序猜），
		        于是侧栏"新会话"那一行时而出现时而不出现（2026-11-07 用户实测）
		   正解：保留仍用 "splitView"，但**直接清宿主的 completionUnread 集合**
		   （见 clearHostUnread）—— 精准、无副作用。 */
		const MAX_PANES = 4;
		const MIN_WEIGHT = 0.18;
		/**
		 * 标签宽度策略 —— 直接照搬 Chromium 的 TabStripLayout 算法
		 * （chrome/browser/ui/views/tabs/tab_strip_layout.cc 的 TabSizer）。
		 *
		 * 三档宽度：
		 *   MIN      ：只放得下图标 + 关闭按钮，标题隐藏
		 *   CROSSOVER：标题开始出现（"刚好能读"）
		 *   PREFERRED：完整标题的理想宽度，再多也不加宽
		 *
		 * 空间充足度 spaceFraction ∈ [0,1] 决定一切：
		 *   space < crossover → 第一段：在 MIN..CROSSOVER 之间插值（标题逐渐出现）
		 *   space ≥ crossover → 第二段：在 CROSSOVER..PREFERRED 之间插值（标题逐渐变宽）
		 * 然后再用 AllocateExtraSpace 把取整剩下的零头从左到右每格 +1px 分掉，
		 * 所以整条标签会精确铺满、不会留缝也不会溢出。
		 */
		const TAB_MIN_PX = 46;          /* 极限压缩：图标 + × */
		const TAB_CROSSOVER_PX = 96;    /* 标题开始显示 */
		const TAB_PREFERRED_PX = 200;   /* 理想宽度的上限（真正的理想宽按标题文字算，见 tabIdealWidth） */
		/* 标签里除了文字之外的固定占位：左 padding 9 + 右 padding 6 + 关闭按钮 18 + 间隙 4
		   + 状态点 6 + 间隙 4 + 边框 2 ≈ 49，取 52 留一点余量。 */
		const TAB_LABEL_CHROME_PX = 36;
/* 带状态点时还要多占 9px（.dsv-dot 6px + .dsv-tab 的 flex gap 3px）。
   实测：「报错排查」这种无点标签 tabW=86，子元素合计 65 + padding 13 + border 1.33 = 82.3，
   还余 3.7px；一旦前面多出绿点就变成 91.3 > 86 —— text-overflow:clip 直接把字切掉。
   用户报「右边那个标签被压得很厉害、挡住字」就是这条（截图里那个标签正好带绿点）。 */
const TAB_LABEL_CHROME_DOT_PX = 46;
		const TAB_GAP_PX = 2;           /* 标签之间的间距 */

		/**
		 * 按 Chromium 的两段插值算出这一组标签每个的宽度。
		 *
		 * @param available 标签条可用宽度（px）
		 * @param count 标签数量
		 * @returns 每个标签的宽度数组（总和 ≤ available）
		 */
		let tabMeasureCanvas = null;
		const TAB_LABEL_W_CACHE = new Map();
		/**
		 * 一个标签「刚好放下它的标题」需要多宽：文字宽 + 关闭按钮等固定占位。
		 * 用 canvas 量文字（与布局解耦，窄栏下也准），并按标题做缓存。
		 */
		function tabIdealWidth(label, withDot) {
			const text = String(label ?? "");
			/* 缓存 key 必须带「有没有状态点」：同一标题两种情况占位差 9px，
			   只按标题做 key 会让先渲染的那种把另一种的宽度带偏。 */
			const cacheKey = `${withDot === true ? "d" : "n"}:${text}`;
			const cached = TAB_LABEL_W_CACHE.get(cacheKey);
			if (cached !== void 0) return cached;
			let textW = text.length * 12.5; /* 兜底：按中文宽估 */
			try {
				if (tabMeasureCanvas === null) tabMeasureCanvas = document.createElement("canvas");
				const ctx2d = tabMeasureCanvas.getContext("2d");
				if (ctx2d !== null) {
					ctx2d.font = "500 12.5px system-ui, 'Segoe UI', 'Microsoft YaHei', sans-serif";
					textW = ctx2d.measureText(text).width;
				}
			} catch {
				/* 忽略：用估算值 */
			}
			const width = Math.ceil(textW) + (withDot === true ? TAB_LABEL_CHROME_DOT_PX : TAB_LABEL_CHROME_PX);
			TAB_LABEL_W_CACHE.set(cacheKey, width);
			return width;
		}

		function layoutTabWidths(available, count, idealWidths) {
			if (count <= 0) return [];
			/* 可用宽度还没量到（headW 初值 0、窗口刚最小化恢复、面板刚挂载）：
			   一律按理想宽渲染，让 overflow 去兜底。以前会走到下面的「连 MIN 都放不下」分支，
			   把每个标签压成 12px（标题、状态点、关闭按钮全看不见），而且不保证会重算。 */
			if (!(available > 0)) {
				const fallbackWidths = [];
				for (let index = 0; index < count; index += 1) {
					const rawIdeal = idealWidths !== void 0 && idealWidths[index] !== void 0 ? idealWidths[index] : TAB_PREFERRED_PX;
					fallbackWidths.push(Math.max(TAB_MIN_PX, Math.min(TAB_PREFERRED_PX, Math.round(rawIdeal))));
				}
				return fallbackWidths;
			}
			/* 每个标签的理想宽 = 自己标题的文字宽 + 固定占位（关闭按钮等），夹在 MIN..PREFERRED。
			   以前统一 200 且下限被 CROSSOVER(96) 卡住 —— 「新会话」只要 70 多像素，
			   却被撑到 96，多出来的全落在名字和 × 之间（用户 2026-11-09 报的就是这个）。 */
			const ideals = [];
			for (let index = 0; index < count; index += 1) {
				const raw = idealWidths !== void 0 && idealWidths[index] !== void 0 ? idealWidths[index] : TAB_PREFERRED_PX;
				ideals.push(Math.max(TAB_MIN_PX, Math.min(TAB_PREFERRED_PX, Math.round(raw))));
			}
			const gaps = TAB_GAP_PX * Math.max(0, count - 1);
			const usable = Math.max(0, available - gaps);
			const minTotal = TAB_MIN_PX * count;
			const prefTotal = ideals.reduce((sum, width) => sum + width, 0);
			/* 极端情况：连 MIN 都放不下（栏被拖得极窄）。按可用宽度均分，宁挤不裁。 */
			if (usable < minTotal) {
				const each = Math.max(12, Math.floor(usable / count));
				const out = [];
				for (let index = 0; index < count; index += 1) out.push(each);
				let extra = usable - each * count;
				for (let index = 0; index < out.length && extra > 0; index += 1) { out[index] += 1; extra -= 1; }
				return out;
			}
			/* 放得下就各自用理想宽，**多余空间留在标签条右侧**，不再摊进标签里。 */
			if (usable >= prefTotal) return ideals.slice();
			/* 放不下：按各自理想宽等比压缩（不低于 MIN），再把取整零头补回去，尽量铺满。 */
			const scale = prefTotal === 0 ? 1 : usable / prefTotal;
			const widths = ideals.map((ideal) => Math.max(TAB_MIN_PX, Math.floor(ideal * scale)));
			let extra = usable - widths.reduce((sum, width) => sum + width, 0);
			for (let index = 0; index < widths.length && extra > 0; index += 1) { widths[index] += 1; extra -= 1; }
			return widths;
		}

		/* 单栏最小像素宽度：拖动分隔条不能把任何一栏压得比这更窄。
		   权重下限（MIN_WEIGHT）在栏多时仍然可能算出很窄的像素宽度，
		   所以要再按像素卡一道。 */
		/* 一栏最窄多少像素。
		 * 220 时代实测出过问题：宿主那边的右侧按钮组（日志下载 / 更多操作 /
		 * 底部面板 / 上下文诊断 / 右栏）总宽能到 428px，栏一窄就整组溢出、被
		 * .dsv-paneheader 的 overflow:hidden 裁掉，用户看到「右分栏的侧边栏
		 * 按钮没有显示」。340 是能让那组按钮基本完整的最小实用宽度。
		 * （右栏按钮另外还做了绝对定位常驻，见 .dsv-hostbar [data-slot-place="corner"]，
		 *  所以即使更窄它也一定在。） */
		const MIN_PANE_PX = 340;
		/* 只有**窗口总宽**小于这个值才改成竖向堆叠；用户把某一栏拖窄不该触发竖排。 */
		const STACK_BREAKPOINT_PX = 900;
		const EMPTY_LIST = { ids: [], byId: {} };
		const NATIVE_PANEL = null;
		/* Set on every WorkspaceRoot render: the prop bag the host injects into this
		   slot entry (renderSlot / renderFactorySlot / SessionProvider / the useX
		   hooks). The per-pane session header is itself a host slot entry and needs
		   the same props, so they are stashed here instead of being threaded through
		   Pane → TabContent → SessionHead. */
		let HOST_SLOT_PROPS = null;

		/**
		 * The desktop app runs a hidden title bar with a transparent overlay, so the
		 * OS paints the window buttons (minimise / maximise / close) into the top-right
		 * corner of the page — 42px tall, about 140px wide. The tab strips ride that
		 * same line, so the last one has to stop short of the overlay or its own
		 * buttons disappear underneath the window controls.
		 */
		const DESKTOP_SHELL = typeof navigator !== "undefined" && /Electron/i.test(String(navigator.userAgent ?? ""));

		/** Services captured once at apply() time — the slot kit never carries them. */
		const SERVICES = { ctx: void 0, sessions: void 0, layout: void 0, uiWorkspace: void 0, workspaces: void 0 };

		/** Resolve a service lazily: cordis may materialise it after apply() ran. */
		function service(name) {
			const ctx = SERVICES.ctx;
			if (ctx === void 0) return void 0;
			try {
				return ctx.get(name) ?? void 0;
			} catch {
				return void 0;
			}
		}

		function resolveSessions() {
			if (SERVICES.sessions === void 0) SERVICES.sessions = service("sessions");
			return SERVICES.sessions;
		}

		function resolveWorkspaceService() {
			if (SERVICES.uiWorkspace === void 0) SERVICES.uiWorkspace = service("uiWorkspace");
			return SERVICES.uiWorkspace;
		}

		/** 宿主的工作区注册表（IWorkspaces）。只读快照，用来判断会话归属。 */
		function resolveWorkspaces() {
			if (SERVICES.workspaces === void 0) SERVICES.workspaces = service("workspaces");
			return SERVICES.workspaces;
		}

		/**
		 * 0.2.2 → 0.2.3 兼容层（2026-11-23 实测）。
		 *
		 * 宿主 0.2.3-alpha.2 做了两处搬家：
		 *   · 右栏方法从 `layout.panels.openRightbar/closeRightbar` **拍平**到 `layout` 自己身上；
		 *   · 删掉 `uiWorkspace.replaceMain(sid, signal, mode)`，只留 `openSession(target)`。
		 * 插件里这两个接口共 6 处调用，宿主一升级就全部空转：右栏点不开、焦点会话不再跟着
		 * 切标签走、退回单栏时宿主主会话还停在上一个。这里各包一层，两代接口都认。
		 */
		function layoutPanels() {
			try {
				const layout = SERVICES.layout ?? service("layout");
				SERVICES.layout = layout;
				if (layout === void 0 || layout === null) return null;
				/* 0.2.2：包在 layout.panels 里 */
				if (layout.panels !== void 0 && layout.panels !== null) return layout.panels;
				/* 0.2.3：直接挂在 layout 上 */
				return typeof layout.openRightbar === "function" || typeof layout.closeRightbar === "function" ? layout : null;
			} catch {
				return null;
			}
		}

		function openRightbarCompat(track, fullscreen) {
			const panels = layoutPanels();
			if (panels === null || typeof panels.openRightbar !== "function") return false;
			try {
				panels.openRightbar(track !== false, fullscreen === true);
				return true;
			} catch (error) {
				console.warn("[split-view] 打开右栏失败:", error);
				return false;
			}
		}

		function closeRightbarCompat() {
			const panels = layoutPanels();
			if (panels === null || typeof panels.closeRightbar !== "function") return false;
			try {
				panels.closeRightbar();
				return true;
			} catch {
				return false;
			}
		}

		/**
		 * 让宿主的「当前会话」切到 sessionId。0.2.2 走 replaceMain，0.2.3/0.3 走 openSession。
		 *
		 * ⚠️ 0.2.3 起宿主把「当前会话」定在 uiWorkspace 内部（replaceMain 里 retain({source:"mainView"})
		 * → uiSession.adapter.current → 右侧边栏按会话选视图）。0.3.0 删掉 replaceMain 只留 openSession，
		 * 而 openSession 又被我们自己的 installOpenSessionHook 截去开标签页 —— 直调会被拦下，宿主那边
		 * 什么都不发生：焦点标签换成 B，宿主仍以为当前会话是 A，右栏就一直留在 A 的侧边栏上不跟着走。
		 * 同步主会话时临时抬起三个旗标让路：
		 *   routing    —— 放行 openSession，真的走一次宿主的 replaceMain；
		 *   mainSync   —— replaceMain 末尾的 layout.selectPanel(null) 不走 base（base 会 navigation.abort()，
		 *                 打断正在进行的宿主导航，比如新建会话的 connectWorkspace），也跳过「新建会话」折叠；
		 *   selfSelect —— 兜底：即使 selectPanel 走的是普通分支也不当成进设置页。
		 */
		function openMainCompat(sessionId) {
			if (typeof sessionId !== "string" || sessionId === "") return false;
			const prevRouting = bridge.routing;
			const prevSelf = bridge.selfSelect;
			const prevMainSync = bridge.mainSync;
			try {
				const workspace = resolveWorkspaceService();
				if (workspace === void 0 || workspace === null) return false;
				bridge.routing = true;
				bridge.selfSelect = true;
				bridge.mainSync = true;
				if (typeof workspace.replaceMain === "function") {
					const ac = typeof AbortController === "function" ? new AbortController() : null;
					workspace.replaceMain(sessionId, ac === null ? void 0 : ac.signal, "keep");
					return true;
				}
				if (typeof workspace.openSession === "function") {
					workspace.openSession(sessionId);
					return true;
				}
			} catch (error) {
				console.warn("[split-view] 切换宿主主会话失败:", error);
			} finally {
				bridge.routing = prevRouting;
				bridge.selfSelect = prevSelf;
				bridge.mainSync = prevMainSync;
			}
			return false;
		}

		/** 清掉宿主的「当前会话」（焦点落在还没绑定会话的空白标签上时用）。老宿主没有 clearMain 就返回 false。 */
		function clearMainCompat() {
			const prevRouting = bridge.routing;
			const prevSelf = bridge.selfSelect;
			const prevMainSync = bridge.mainSync;
			try {
				const workspace = resolveWorkspaceService();
				if (workspace === void 0 || workspace === null || typeof workspace.clearMain !== "function") return false;
				bridge.routing = true;
				bridge.selfSelect = true;
				bridge.mainSync = true;
				workspace.clearMain();
				return true;
			} catch (error) {
				console.warn("[split-view] 清除宿主主会话失败:", error);
				return false;
			} finally {
				bridge.routing = prevRouting;
				bridge.selfSelect = prevSelf;
				bridge.mainSync = prevMainSync;
			}
		}

		/** 0.2.3 的会话面板开关（官方那颗三横线）；它自己就是「右栏」的官方入口。 */
		function hostPanelToggle(root) {
			try {
				const scope = root === void 0 || root === null ? document : root;
				return scope.querySelector("[data-session-panel-toggle]");
			} catch {
				return null;
			}
		}

		/** Handles the panel publishes so document-level bridges can drive it. */
		const bridge = {
			open: null,
			openSettings: null,
			/* Published by the mounted workspace: `blank` opens a fresh tab, and
			   `focusedSession` tells whether a session the host created is already
			   on screen (so the follow-up navigation can be skipped). */
			blank: null,
			focusedSession: null,
			selfSelect: false,
			routing: false,
			/* 正在替插件同步宿主的「当前会话」（openMainCompat / clearMainCompat）：期间 installCreateHook 不记 pendingNew。 */
			mainSync: false
		};

		/**
		 * A session id waiting for the workspace to mount. Clicking a session while
		 * the panel shows the settings page (or the native view) has no live bridge
		 * yet, so the request parks here and the panel picks it up on mount.
		 */
		/* mode: "replace"（用户点某个会话，就地替换）| "tab"（新建会话，必须作为新标签落地）
		   工作区被卸载时（停在别的插件设置页）两条路径都会走到 pendingOpen，
		   不区分就会让「新建会话」把用户正在看的会话顶掉。 */
		const pendingOpen = { sessionId: null, mode: null };

		/**
		 * The session the host created a moment ago (新建会话 / Ctrl+Alt+N / any
		 * other new-session entry point).
		 *
		 * Every one of those flows ends the same way: create the session, then ask
		 * the layout for the native panel (`selectPanel(null)`) so the single-pane
		 * view can show it. With the workspace switched on that switch is exactly
		 * what threw the user back to the native view, and the created id was never
		 * announced anywhere the plugin could see. Capturing it here lets the panel
		 * hook adopt the session into the workspace instead.
		 *
		 * workspaceId / workspaceAt：这次新建的目标工作区。新会话刚创建时
		 * 列表里那行 placeholder 还没有 cwd，工作区快照也可能来不及把它收录 ——
		 * 「这个新会话属于哪个工作区」必须在 create 调用发生时记下来，
		 * 否则 bridge.openTab 只能靠猜，跨工作区的空白标签又会被错误合并。
		 */
		const pendingNew = { id: null, at: 0, workspaceId: null, workspaceAt: 0, hasDraft: false };
		/* 合并空白标签后 80ms 要把宿主主会话切回原空白会话；新的新会话请求到来时
		   必须取消上一个定时器，否则它会把刚绑定的新会话主视图又拽走。 */
		let pendingMainRevert = 0;
		/* 关掉「唯一栏的最后一个标签」时，不要留 sessionId=null 的空白标签 ——
		   宿主的 conversation.content 会把**当前焦点会话**渲染进空白标签，
		   看起来就是「旧内容残留在页面上」（2026-11-07 用户实测）。
		   正确做法：走宿主的新建会话流程，拿到新 id 后**替换**当前标签。
		   期间旧标签保持原样，用户看不到中间态。 */
		const pendingReplace = { on: false };
		/* ── 会话状态三态推导（用户 2026-11-07 设计）────────────────────────
		   宿主只给了一个 running 字段，另外两态自己推：
		     running      = row.running === true                     → 进行中
		     done/unread  = 曾经 running 过、现在不 running，且用户没看过 → 未读
		     read         = 用户激活过（该会话当过焦点标签）           → 已读
		   判据「曾经跑过」= 本会话在运行中列表里出现过（runningEver）。
		   「看过」= 它当过焦点栏的激活标签（focusSeen）。两者都持久化，
		   重启后未读状态不会丢。 */
		const STATUS_KEY = "dsh-split-view:session-status:v1";
		const statusStore = (() => {
			try {
				const raw = window.localStorage.getItem(STATUS_KEY);
				if (raw === null) return { ranEver: [], seen: [], unreadDone: [] };
				const parsed = JSON.parse(raw);
				const arr = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === "string") : []);
				return { ranEver: arr(parsed?.ranEver), seen: arr(parsed?.seen), unreadDone: arr(parsed?.unreadDone) };
			} catch {
				return { ranEver: [], seen: [], unreadDone: [] };
			}
		})();
		const statusSave = () => {
			try {
				/* 只保留最近 400 条，避免无限增长 */
				statusStore.ranEver = statusStore.ranEver.slice(-400);
				statusStore.seen = statusStore.seen.slice(-400);
				statusStore.unreadDone = statusStore.unreadDone.slice(-400);
				window.localStorage.setItem(STATUS_KEY, JSON.stringify(statusStore));
			} catch {
				/* 存不进去不影响显示 */
			}
		};
		/* 上一轮的 running 集合：用来检测 true→false 的那一瞬间（任务刚跑完）。
		   只有那一瞬间才可能产生「未读完成」—— 平时查历史 running 是 false，判不出来。 */
		const prevRunning = { ids: new Set() };
		/**
		 * 读取宿主给某个会话渲染的状态点（StateDot 的 data-state）。
		 *
		 * 宿主在 `sidebar.session.row.leading` 插槽里渲染 `._dot_1i3xo_2`，
		 * 带 `data-state`：done（已完成/绿）/ warning（等待回答/橙）/ error（红）/ idle（灰）。
		 * 这是宿主自己的判定，插件直接复用，不再自己推 running/unread —— 两套并存会打架。
		 *
		 * @param sessionId - 会话 id。
		 * @returns data-state 字符串，取不到时返回空串。
		 */
		function hostStateOf(sessionId) {
			if (typeof sessionId !== "string" || sessionId === "") return "";
			try {
				const row = document.querySelector(`[data-row-key="session:${sessionId}"]`);
				if (row === null) return "";
				const dot = row.querySelector('[data-slot="sidebar.session.row.leading"] [data-state]')
					?? row.querySelector("[data-state]");
				if (dot === null) return "";
				const state = dot.getAttribute("data-state");
				return typeof state === "string" ? state : "";
			} catch {
				return "";
			}
		}

		/* statusStore 是普通对象，改它不会触发 React 重渲染。
		   用这个版本号做触发器：每次状态变化 +1，标签圆点才会跟着出现/消失。 */
		const statusVersion = { value: 0 };
		/* 上一轮抓到的宿主状态点签名，用于检测变化并刷新标签圆点。 */
		const hostStateSig = { value: "" };

		/**
		 * 直接清掉宿主给某个会话记的「完成未读」标记。
		 *
		 * 宿主 UiSession 里 `completionUnread` 是个普通 Set，`publishStatus()`
		 * 负责把它推给订阅者（侧栏的 StateDot 就读这个）。
		 * 插件自己渲染标签、不走宿主 mainView，所以宿主永远不知道该清谁 ——
		 * 与其伪造 mainView（会和宿主的 blank 会话抢 mainSessionId，导致
		 * 侧栏"新会话"行忽隐忽现），不如直接把这条清掉。
		 *
		 * @param sessionId - 已经被用户看到的会话。
		 */
		function clearHostUnread(sessionId) {
			if (typeof sessionId !== "string" || sessionId === "") return;
			try {
				const uiSession = SERVICES.ctx?.get?.("uiSession");
				if (uiSession === void 0 || uiSession === null) return;
				const set = uiSession.completionUnread;
				if (set instanceof Set && set.has(sessionId) === true) {
					set.delete(sessionId);
					if (typeof uiSession.publishStatus === "function") uiSession.publishStatus();
				}
			} catch {
				/* 宿主内部结构变了就放弃，不影响渲染 */
			}
		}

		function rememberNewSession(id) {
			if (typeof id !== "string" || id === "") return;
			pendingNew.id = id;
			pendingNew.at = Date.now();
		}

		/**
		 * 记下这次新建请求的目标工作区。
		 *
		 * 必须在 `sessions.create({ workspaceId })` 发生的同一拍写入：
		 * 宿主给新会话先记的 placeholder 只有 blank=true，没有 cwd；
		 * 等工作区快照追上时，bridge.openTab 往往已经做完合并决定了。
		 */
		function rememberNewWorkspace(workspaceId) {
			const id = typeof workspaceId === "string" && workspaceId !== "" ? workspaceId : null;
			pendingNew.workspaceId = id;
			pendingNew.workspaceAt = id === null ? 0 : Date.now();
		}

		function sessionListItems() {
			try {
				const snapshot = resolveSessions()?.list?.getSnapshot?.();
				if (Array.isArray(snapshot)) return snapshot;
				if (Array.isArray(snapshot?.items)) return snapshot.items;
				if (Array.isArray(snapshot?.sessions)) return snapshot.sessions;
				return [];
			} catch {
				return [];
			}
		}

		/** The newest session created within `withinMs` — the fallback when no id was captured. */
		function newestFreshSession(withinMs) {
			let best = null;
			let bestAt = 0;
			for (const item of sessionListItems()) {
				const id = typeof item === "string" ? item : (item?.id ?? item?.sessionId);
				if (typeof id !== "string" || id === "") continue;
				const stamp = Date.parse(item?.createdAt ?? item?.updatedAt ?? "") || 0;
				if (stamp > bestAt && Date.now() - stamp <= withinMs) {
					best = id;
					bestAt = stamp;
				}
			}
			return best;
		}

		/** Open a freshly created session as its own tab, keeping the others. */
		function openAsNewTab(sessionId, workspaceId, hasDraft) {
			if (typeof bridge.openTab === "function") {
				bridge.openTab(sessionId, workspaceId, hasDraft);
				return;
			}
			/* 工作区此刻不在（例如用户停在别的插件的设置页）：先挂起，并明确标记
			   「工作区回来后要作为**新标签**落地」，否则消费端会用替换语义把当前会话顶掉。 */
			pendingOpen.mode = "tab";
			requestOpen(sessionId);
		}

		/**
		 * Put a freshly created session into the workspace after the host asked for
		 * the native panel. Sources, best first: the id captured from the host's
		 * create calls (or its `replaceMain`), the newest session that appeared in
		 * the list seconds ago, and finally a blank tab — a new-session click must
		 * never end in a workspace that silently dropped what the user asked for.
		 *
		 * Deliberately NOT used: the workspace selection. It is whatever row the
		 * sidebar happens to highlight, which is an OLD conversation — that made
		 * 「新建会话」 reopen some previous session instead of a blank one.
		 */
		function foldNewSession(attempt) {
			const replace = pendingReplace.on === true;
			/* 这次新建的目标工作区与「带草稿」标记：只跟抓到的新会话 id 绑定，
			   免得 pendingNew.id 过期后 newestFreshSession 的 12 秒回退继承上一次
			   请求的工作区。 */
			const fresh = Date.now() - pendingNew.at < 5000 ? pendingNew.id : null;
			const freshId = typeof fresh === "string" && fresh !== "" ? fresh : null;
			const requestedWorkspace = freshId !== null && Date.now() - pendingNew.workspaceAt < 5000 ? pendingNew.workspaceId : null;
			const hasDraft = freshId !== null && pendingNew.hasDraft === true;
			const finish = (id, workspaceId, draft) => {
				pendingReplace.on = false;
				pendingNew.id = null;
				pendingNew.workspaceId = null;
				pendingNew.workspaceAt = 0;
				pendingNew.hasDraft = false;
				if (replace === true && typeof bridge.replaceTab === "function") bridge.replaceTab(id);
				else openAsNewTab(id, workspaceId, draft);
			};
			if (freshId !== null) {
				pendingNew.id = null;
				finish(freshId, requestedWorkspace, hasDraft);
				return;
			}
			const appeared = newestFreshSession(12000);
			if (typeof appeared === "string" && appeared !== "") {
				finish(appeared, null, false);
				return;
			}
			/* The list may lag the creation by a tick, so retry briefly before
			   settling for a blank tab. */
			if (attempt < 6) {
				setTimeout(() => foldNewSession(attempt + 1), 120);
				return;
			}
			if (typeof bridge.blank === "function") {
				bridge.blank();
				return;
			}
			selectPanel(NATIVE_PANEL);
		}

		/**

		 * 切主面板（与 selectPanel 等价，但走的是 layout 的对外面）。

		 *

		 * 为什么不只用 selectPanel：那是插件内部包装，只在 layout.selectPanel 上；

		 * 而设置页/侧栏这些调用点分布在两处包装里。统一走这里，

		 * 保证 activePanelId 一定被设到宿主能识别的值上（侧栏选中态依赖它）。

		 */

		function panelSelect(panelId) {

			const layout = SERVICES.layout ?? service("layout");

			if (layout === void 0 || layout.panels === void 0) return;

			bridge.selfSelect = true;

			try {

				layout.panels.selectPanel(panelId);

			} catch (error) {

				console.warn("[split-view] panelSelect failed:", error);

			} finally {

				bridge.selfSelect = false;

			}

		}



		/** Switch the main panel without being mistaken for a sidebar click. */
		function selectPanel(panelId) {
			const layout = service("layout");
			if (layout === void 0) return;
			bridge.selfSelect = true;
			try {
				layout.selectPanel(panelId);
			} catch (error) {
				console.warn("[split-view] selectPanel failed:", error);
			} finally {
				bridge.selfSelect = false;
			}
		}

		/** Whatever is currently being dragged (session row from the tree, or a tab). */
		const drag = { sessionId: null, tab: null, fromPointer: false };

		/* 宿主「会话右键菜单」里的贡献项在 React 之外被 resolve，拿不到组件内的 state / apply，
		   所以留两个模块级指针：最近一次渲染的布局状态、以及写状态的 apply。 */
		let LIVE_STATE = null;
		let LIVE_APPLY = null;
		/* 宿主的会话右键菜单服务：必须从 ctx.inject(["contextMenus"]) 的授权 ctx 上取，
		   直接读 ctx.contextMenus 会报 cannot get property contextMenus without inject。 */
		let MENUS = null;

		/**
		 * Route "open this session" into the workspace, whatever the main panel is
		 * currently showing: a live workspace takes it directly, the settings page
		 * and the native panel go through the pending slot after switching over.
		 *
		 * `fallback` runs when the workspace still has not picked the click up a
		 * moment later. Swallowing a session click that then goes nowhere is the
		 * worst possible outcome — the app looks frozen — so the host's own open
		 * wins over silence.
		 */
		function requestOpen(sessionId, fallback) {
			if (typeof sessionId !== "string" || sessionId === "") return;
			if (bridge.open !== null && prefs.state.showSettings !== true) {
				bridge.open(sessionId);
				return;
			}
			pendingOpen.sessionId = sessionId;
			if (prefs.state.showSettings === true) prefs.update({ showSettings: false });
			selectPanel(NATIVE_PANEL);
			if (typeof fallback !== "function") return;
			setTimeout(() => {
				if (pendingOpen.sessionId !== sessionId) return;
				pendingOpen.sessionId = null;
				try {
					fallback();
				} catch (error) {
					console.warn("[split-view] could not fall back to the host:", error);
				}
			}, 800);
		}

		/**
		 * Tiny external store for the two persisted preferences, so the settings
		 * page, the sidebar entry and the workspace all stay in sync.
		 */
		const PREFS_KEY = "dsh-split-view:prefs:v1";

		/**
		 * 分割线 / 焦点指示线的配色。
		 *
		 * 为什么不用 --dsh-accent-color：实测宿主的根元素上**根本没有这个变量**
		 * （getComputedStyle 读出来是空串），所以以前每条 var(--dsh-accent-color,#4a8cf7)
		 * 全都落到备用值 #4a8cf7 —— 高饱和亮蓝（S=91%），在深色底上会“发光”。
		 *
		 * 配色依据 Radix Colors 深色色阶（专为深色界面设计、带对比度保证）推导：
		 * 统一取 L=67%（够亮），饱和度按色相气质给 48–62%（不艳），
		 * 相邻色相间隔 ≥38°，保证任意两色可分辨。
		 * 第一版用 L≈45-52% + 45% 透明度绘制，实际渲染对比只有 1.7-2.1，偏暗 —— 已废弃。
		 */
		const LINE_COLORS = [
			{ id: "graphite", get name() { return t("石墨灰"); }, hex: "#a7aaaf" },
			{ id: "mist-blue", get name() { return t("雾蓝"); }, hex: "#7dabd9" },
			{ id: "jade", get name() { return t("青绿"); }, hex: "#82d3c8" },
			{ id: "grass", get name() { return t("草绿"); }, hex: "#7dd989" },
			{ id: "violet", get name() { return t("藕紫"); }, hex: "#a27fd7" },
			{ id: "rose", get name() { return t("雾玫"); }, hex: "#d5819a" },
			{ id: "amber", get name() { return t("琥珀"); }, hex: "#dfc377" }
		];
		const LINE_COLOR_IDS = LINE_COLORS.map((item) => item.id);
		const DEFAULT_LINE_COLOR = "graphite";

		/* 轮次导航条（会话右侧那列短横线）在栏窄到放不下时隐藏。
		   1.0.51 起阈值由设置项 railHideBelow 决定，默认 240px；0 = 永不隐藏。 */
		const DEFAULT_RAIL_HIDE_BELOW = 240;
		const RAIL_HIDE_MIN = 0;
		const RAIL_HIDE_MAX = 600;

		/* 线宽档位。**只作用于分隔条、拖动预览虚线框、虚位标签边框**；
		   标签下方的焦点线固定 2px，不跟这个档位走（用户明确要求）。 */
		const LINE_WIDTHS = [
			{ id: "thin", get name() { return t("细"); }, px: 1 },
			{ id: "normal", get name() { return t("标准"); }, px: 2 },
			{ id: "bold", get name() { return t("粗"); }, px: 3 },
			{ id: "heavy", get name() { return t("很粗"); }, px: 4 }
		];
		const LINE_WIDTH_IDS = LINE_WIDTHS.map((item) => item.id);
		const DEFAULT_LINE_WIDTH = "normal";

		function lineWidthPx(id) {
			const found = LINE_WIDTHS.find((item) => item.id === id);
			return found !== undefined ? found.px : LINE_WIDTHS.find((item) => item.id === DEFAULT_LINE_WIDTH).px;
		}

		function lineColorHex(id) {
			/* 自定义取色器存的是 "#rrggbb"，直接用它（以前只认线色板 id）。 */
			if (typeof id === "string" && /^#[0-9a-fA-F]{6}$/.test(id)) return id;
			const found = LINE_COLORS.find((item) => item.id === id);
			return found !== undefined ? found.hex : LINE_COLORS.find((item) => item.id === DEFAULT_LINE_COLOR).hex;
		}

		/* 分割条 / 预览框 / 焦点线的**不透明度**档位。
		   以前分隔条是硬编码 85%，只能改颜色不能改浓淡（2026-11-07 用户要求可调）。
		   默认 85% 与旧外观一致，升级后不会突变。 */
		const LINE_OPACITIES = [
			{ id: "faint", get name() { return t("很淡"); }, alpha: 0.3 },
			{ id: "soft", get name() { return t("偏淡"); }, alpha: 0.5 },
			{ id: "medium", get name() { return t("适中"); }, alpha: 0.7 },
			{ id: "strong", get name() { return t("标准"); }, alpha: 0.85 },
			{ id: "solid", get name() { return t("实色"); }, alpha: 1 }
		];
		const LINE_OPACITY_IDS = LINE_OPACITIES.map((item) => item.id);

		/* 视图条（会话视图切换条）的显示位置。
		   off   = 不接管，沿用宿主默认（栏内没有视图切换条）
		   top   = 画在每栏正文上方
		   bottom= 画在每栏底部（输入框之下）
		   位置与「显示哪些视图」「什么顺序」都是独立设置，见 prefs.viewBar*。 */
		const VIEWBAR_PLACEMENTS = ["off", "top", "bottom"];
		const DEFAULT_VIEWBAR_PLACEMENT = "top";
		const DEFAULT_LINE_OPACITY = "strong";

		function lineAlpha(id) {
			const found = LINE_OPACITIES.find((item) => item.id === id);
			return found !== undefined ? found.alpha : LINE_OPACITIES.find((item) => item.id === DEFAULT_LINE_OPACITY).alpha;
		}

		/** 把 #rrggbb 换成带 alpha 的 rgba() —— 避免在 CSS 里做 calc 百分比插值。 */
		function withAlpha(hex, alpha) {
			const text = String(hex).replace("#", "");
			const r = parseInt(text.slice(0, 2), 16);
			const g = parseInt(text.slice(2, 4), 16);
			const b = parseInt(text.slice(4, 6), 16);
			const a = Math.max(0, Math.min(1, alpha));
			return `rgba(${r}, ${g}, ${b}, ${a})`;
		}

		/* ── 外观分组（2026-11-09）────────────────────────────────────
		   把原先写死的数值全部提到设置里，五组各自可调：
		     divider  栏间分隔条
		     tabline  标签页焦点线（激活标签下横线）
		     siderow  侧栏会话行（左竖线 + 底色 + 加粗）
		     drop     拖放提示（文件拖入框 / 虚线框 / 半屏预览 / 虚位标签）
		     misc     锁定标签底色 / 标签重排插入线
		   每组的 color 为空串 = 跟随全局线色；非空 = "#rrggbb" 或线色板 id。
		   数值全部是「当时手调定下的值」，所以升级后观感不变。 */
		const APPEARANCE_GROUPS = ["divider", "tabline", "siderow", "drop", "misc", "pulse"];

		function DEFAULT_APPEARANCE() {
			return {
				divider: { color: "", alpha: 0.85, width: 2 },
				tabline: { color: "", focus: 0.75, idle: 0.3, hover: 0.45, width: 2 },
				siderow: { color: "", barFocus: 0.75, bgFocus: 0.15, barOpen: 0.52, bgOpen: 0.06, widthFocus: 3, widthOpen: 1.5, widthUnit: "pct", bold: false, hiddenBar: false },
				drop: { color: "", alpha: 0.8, bg: 0.06, width: 2, previewBg: 0.12, ghostBg: 0.16 },
				misc: { color: "", lockedBg: 0.12, caret: 0.45 },
				/* 运行中呼吸：呼吸的是行底色（底板）。
				   targets = 四类会话各自开关（已激活 / 已打开且显示 / 已打开未显示 / 未打开）
				   min / max = 呼吸的**绝对透明度**上下限（0–1），与「底色浓度」无关，呼吸时用这两个值
				   period = 一次完整呼吸的秒数（无级） */
				pulse: {
					enabled: true,
					targets: { active: false, openShown: true, openHidden: true, unopened: false },
					/* 四类会话各自一套：min/max = 该状态底板的**绝对透明度**；period = 一次呼吸秒数。
					   openHidden / unopened 可以 follow = 跟随「已打开且显示」。 */
					states: {
						active: { min: 0.12, max: 0.3, period: 3 },
						openShown: { min: 0.06, max: 0.26, period: 3 },
						openHidden: { follow: true, min: 0.06, max: 0.26, period: 3 },
						unopened: { follow: true, min: 0.06, max: 0.26, period: 3 }
					}
				}
			};
		}

		function clampNum(value, min, max, fallback) {
			const n = typeof value === "number" && Number.isFinite(value) ? value : fallback;
			return Math.min(max, Math.max(min, n));
		}
		function clampAlpha(value, fallback) {
			return clampNum(value, 0, 1, fallback);
		}
		function clampWidth(value, fallback) {
			/* 1–8px，0.5px 一档（2026-11-10 竖线粗细改成无级滑轨，允许小数）。 */
			return Math.round(clampNum(value, 1, 8, fallback) * 2) / 2;
		}
		/* 侧栏会话行竖线粗细：2026-11-10 起按「占行宽的百分比」存，最大 30%（用户要求）。 */
		function clampPct(value, fallback) {
			return Math.round(clampNum(value, 0.5, 30, fallback) * 2) / 2;
		}
		/* 老配置是 px（1–8），按 1% ≈ 2.6px 折算成百分比，升级只折算一次。 */
		function pctFromPx(px, fallback) {
			const n = Number(px);
			if (Number.isFinite(n) !== true) return fallback;
			return clampPct(n / 2.6, fallback);
		}

		/* ── 设置的导入 / 导出（2026-11-10 用户要求：备份 & 恢复）────────────
		   只读写 prefs.write() 那套白名单字段，跟 localStorage 里存的内容同构；
		   appearance 走 normalizeAppearance()，坏文件进来只会回落默认，不会把设置页搞崩。 */
		const PREFS_EXPORT_TAG = "dsh-multiview/prefs";

		function buildPrefsExport() {
			const state = prefs.state;
			const appearance = normalizeAppearance(state.appearance, state);
			return {
				tag: PREFS_EXPORT_TAG,
				version: 1,
				exportedAt: new Date().toISOString(),
				prefs: {
					enabled: state.enabled === true,
					showInSidebar: state.showInSidebar !== false,
					titlebarDrag: state.titlebarDrag !== false,
					lineColor: state.lineColor,
					lineWidth: nearestWidthId(appearance.divider.width),
					lineOpacity: nearestOpacityId(appearance.divider.alpha),
					appearance,
					dblclickClose: state.dblclickClose !== false,
					ctrlWCloseTab: state.ctrlWCloseTab !== false,
					ctrlWCloseWindowOnLast: state.ctrlWCloseWindowOnLast !== false,
					viewBarPlacement: state.viewBarPlacement,
					viewBarOrder: cleanIdList(state.viewBarOrder),
					viewBarHidden: cleanIdList(state.viewBarHidden),
					hostBar: state.hostBar !== false,
					railHideBelow: clampRailHide(state.railHideBelow)
				}
			};
		}

		/* 调试用：把导出/导入挂到 window，方便排查「导出的文件能不能原样导回」。
		   只读导出 + 复用同一个导入函数，不改任何状态。 */
		try {
			window.__dsvPrefsIO = { build: buildPrefsExport, importText: importPrefsFromText };
		} catch {}

		function prefsFileStamp() {
			const d = new Date();
			const p2 = (n) => String(n).padStart(2, "0");
			return `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}-${p2(d.getHours())}${p2(d.getMinutes())}`;
		}

		/**
		 * 把当前设置存成 JSON 文件。
		 * 返回文件名，失败时抛错（调用方负责显示）。
		 */
		async function exportPrefsToFile() {
			const payload = buildPrefsExport();
			const text = JSON.stringify(payload, null, 2);
			const name = `多栏视图设置-${prefsFileStamp()}.json`;
			/* 优先用系统「另存为」对话框：能自己选目录，也能拿到确定的文件名。
			   实测 Chromium 的 a[download] 在 dsh-app:// 下只会在下载目录留一个 .tmp 收不了尾。 */
			if (typeof window.showSaveFilePicker === "function") {
				const handle = await window.showSaveFilePicker({
					suggestedName: name,
					types: [{ description: t("JSON 设置文件"), accept: { "application/json": [".json"] } }]
				});
				const writable = await handle.createWritable();
				await writable.write(text);
				await writable.close();
				return handle.name || name;
			}
			const blob = new Blob([text], { type: "application/json" });
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = name;
			a.style.display = "none";
			document.body.appendChild(a);
			a.click();
			a.remove();
			setTimeout(() => { try { URL.revokeObjectURL(url); } catch {} }, 5000);
			return name;
		}

		/**
		 * 从一段文本恢复设置。
		 * 兼容两种文件：本插件导出的 { tag, prefs:{...} } 外壳，或直接是设置对象。
		 * 返回应用了多少个字段；格式不对时抛错。
		 */
		function importPrefsFromText(text) {
			let parsed;
			try {
				parsed = JSON.parse(String(text === null || text === void 0 ? "" : text));
			} catch {
				throw new Error(t("不是有效的 JSON 文件"));
			}
			if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error(t("文件内容不是设置对象"));
			const src = parsed.prefs !== null && typeof parsed.prefs === "object" ? parsed.prefs : parsed;
			const ignore = ["tag", "version", "exportedAt", "prefs", "showSettings"];
			const keys = Object.keys(src).filter((k) => ignore.indexOf(k) < 0);
			if (keys.length === 0) throw new Error(t("文件里没有可识别的设置项"));
			/* 只接受已知字段，其余忽略：别让陌生键混进 state。 */
			const known = ["enabled", "showInSidebar", "titlebarDrag", "lineColor", "lineWidth", "lineOpacity", "appearance", "dblclickClose", "ctrlWCloseTab", "ctrlWCloseWindowOnLast", "viewBarPlacement", "viewBarOrder", "viewBarHidden", "hostBar", "railHideBelow"];
			const patch = {};
			let applied = 0;
			for (const k of keys) {
				if (known.indexOf(k) < 0) continue;
				patch[k] = src[k];
				applied += 1;
			}
			if (applied === 0) throw new Error(t("文件里的设置项都不认识（可能来自别的插件）"));
			prefs.update(patch);
			return applied;
		}

		/** 归一化外观配置：坏值 / 缺项一律回默认，设置页永远不会被存坏的 JSON 搞崩。 */
		function normalizeAppearance(raw, legacy) {
			const base = DEFAULT_APPEARANCE();
			const src = raw !== null && raw !== void 0 && typeof raw === "object" ? raw : null;
			if (src === null) {
				/* 老版本只有 lineOpacity / lineWidth：搬进分隔条组，升级不跳变。 */
				if (legacy !== null && legacy !== void 0 && typeof legacy === "object") {
					base.divider.alpha = clampAlpha(lineAlpha(legacy.lineOpacity), base.divider.alpha);
					base.divider.width = clampWidth(lineWidthPx(legacy.lineWidth), base.divider.width);
				}
				return base;
			}
			for (const key of APPEARANCE_GROUPS) {
				const group = src[key];
				if (group === null || group === void 0 || typeof group !== "object") continue;
				const target = base[key];
				if (key === "pulse") {
					if (typeof group.enabled === "boolean") target.enabled = group.enabled;
					const tg = group.targets;
					if (tg !== null && typeof tg === "object") {
						for (const k of ["active", "openShown", "openHidden", "unopened"]) {
							if (typeof tg[k] === "boolean") target.targets[k] = tg[k];
						}
					}
					/* 旧配置：scope/includeActive → 四开关 */
					if (group.scope !== void 0 && tg === void 0) {
						target.targets.active = group.scope === "active" || group.scope === "opened" || group.scope === "all" || group.includeActive === true;
						target.targets.openShown = group.scope !== "active" && group.scope !== "unopened";
						target.targets.openHidden = target.targets.openShown;
						target.targets.unopened = group.scope === "unopened" || group.scope === "all";
					}
					if (typeof group.period === "number" && Number.isFinite(group.period)) target.period = clampNum(group.period, 0.5, 6, target.period);
					/* 四状态细分（2026-11-09 用户要求）：缺项回默认；老配置的 period/min/max 兜底灌进 openShown */
					const legacy = { min: group.min, max: group.max, period: group.period };
					const st = group.states;
					for (const k of ["active", "openShown", "openHidden", "unopened"]) {
						const src = st !== null && typeof st === "object" && st[k] !== null && typeof st[k] === "object" ? st[k] : null;
						const dst = target.states[k];
						if (src !== null) {
							if (typeof src.follow === "boolean") dst.follow = src.follow;
							if (typeof src.min === "number" && Number.isFinite(src.min)) dst.min = clampNum(src.min, 0, 0.85, dst.min);
							if (typeof src.max === "number" && Number.isFinite(src.max)) dst.max = clampNum(src.max, 0.02, 1, dst.max);
							if (typeof src.period === "number" && Number.isFinite(src.period)) dst.period = clampNum(src.period, 0.5, 6, dst.period);
							if (dst.max < dst.min) dst.max = dst.min;
						} else if (st === void 0) {
							/* 老结构（只有顶层 min/max/period）：四状态都用它 */
							if (typeof legacy.min === "number" && Number.isFinite(legacy.min)) dst.min = clampNum(legacy.min, 0, 0.85, dst.min);
							if (typeof legacy.max === "number" && Number.isFinite(legacy.max)) dst.max = clampNum(legacy.max, 0.02, 1, dst.max);
							if (typeof legacy.period === "number" && Number.isFinite(legacy.period)) dst.period = clampNum(legacy.period, 0.5, 6, dst.period);
							if (dst.max < dst.min) dst.max = dst.min;
						}
					}
					continue;
				}
				if (typeof group.color === "string" && (group.color === "" || /^#[0-9a-fA-F]{6}$/.test(group.color) || LINE_COLOR_IDS.indexOf(group.color) >= 0)) {
					target.color = group.color;
				}
				for (const field of Object.keys(target)) {
					if (field === "color" || field === "bold" || field === "hiddenBar") continue;
					if (typeof group[field] !== "number" || !Number.isFinite(group[field])) continue;
					const fallback = target[field];
					if (field.indexOf("width") === 0) target[field] = clampWidth(group[field], fallback);
					else target[field] = clampAlpha(group[field], fallback);
				}
				if (typeof group.bold === "boolean") target.bold = group.bold;
				if (typeof group.hiddenBar === "boolean") target.hiddenBar = group.hiddenBar;
			}
			/* 竖线粗细 2026-11-10 起按「占会话行宽度的百分比」存（上限 30%）。
			   老配置里这两个值是 px（1–8），这里折算一次并打上 pct 标记，之后不再重复折算。 */
			const srow = src.siderow !== void 0 && src.siderow !== null && typeof src.siderow === "object" ? src.siderow : null;
			if (srow !== null && srow.widthUnit === "pct") {
				base.siderow.widthFocus = clampPct(srow.widthFocus, base.siderow.widthFocus);
				base.siderow.widthOpen = clampPct(srow.widthOpen, base.siderow.widthOpen);
				base.siderow.widthUnit = "pct";
			} else if (srow !== null) {
				base.siderow.widthFocus = pctFromPx(srow.widthFocus, base.siderow.widthFocus);
				base.siderow.widthOpen = pctFromPx(srow.widthOpen, base.siderow.widthOpen);
				base.siderow.widthUnit = "pct";
			}
			return base;
		}

		/** 当前分组实际用的颜色（没覆盖就用全局色）。 */
		function groupColorHex(state, key) {
			const group = state.appearance !== void 0 && state.appearance !== null ? state.appearance[key] : void 0;
			const own = group !== void 0 && group !== null && typeof group.color === "string" ? group.color : "";
			return own !== "" ? lineColorHex(own) : lineColorHex(state.lineColor);
		}

		function nearestOpacityId(alpha) {
			let best = LINE_OPACITIES[0];
			for (const item of LINE_OPACITIES) if (Math.abs(item.alpha - alpha) < Math.abs(best.alpha - alpha)) best = item;
			return best.id;
		}
		function nearestWidthId(px) {
			let best = LINE_WIDTHS[0];
			for (const item of LINE_WIDTHS) if (Math.abs(item.px - px) < Math.abs(best.px - px)) best = item;
			return best.id;
		}
		/**
		 * 视图条（会话视图切换条）的默认配置。
		 *
		 * viewBarPlacement  off / top / bottom —— 在哪画；off = 完全不动宿主自己的行为
		 * viewBarOrder      自定义顺序（存 id 列表，没列到的排在后面按宿主 order）
		 * viewBarHidden     用户关掉的视图 id —— 这些不进主行，全部收进「…」折叠菜单
		 *
		 * 这几项都是「每个用户自己调」的，所以老用户第一次升级拿到的是这一份默认。
		 */
		function DEFAULTS() {
			return {
				enabled: true,
				showSettings: false,
				showInSidebar: true,
				titlebarDrag: true,
				lineColor: DEFAULT_LINE_COLOR,
				lineWidth: DEFAULT_LINE_WIDTH,
				lineOpacity: DEFAULT_LINE_OPACITY,
				appearance: DEFAULT_APPEARANCE(),
				dblclickClose: true,
				/* Ctrl+W 关标签（用户 2026-11-11 要求做成开关）。关掉后 Ctrl+W 完全交还宿主。 */
				ctrlWCloseTab: true,
				/* 只剩最后一个标签时，Ctrl+W 是否关整个窗口。仅上一个开关打开时有效。 */
				ctrlWCloseWindowOnLast: true,
				viewBarPlacement: DEFAULT_VIEWBAR_PLACEMENT,
				viewBarOrder: [],
				viewBarHidden: [],
				hostBar: true,
				/* 栏宽小于这个值就隐藏轮次导航条；0 = 永不隐藏。 */
				railHideBelow: DEFAULT_RAIL_HIDE_BELOW
			};
		}

		/** 阈值统一成 0–600、10px 一档的整数；坏值回默认，别让存坏的 JSON 把导航条弄没。 */
		function clampRailHide(value) {
			if (typeof value !== "number" || !Number.isFinite(value)) return DEFAULT_RAIL_HIDE_BELOW;
			const clamped = Math.min(RAIL_HIDE_MAX, Math.max(RAIL_HIDE_MIN, value));
			return Math.round(clamped / 10) * 10;
		}

		/** 只留下字符串 id，去重保序 —— 存坏了的 JSON 不该把设置页搞乱。 */
		function cleanIdList(value) {
			if (!Array.isArray(value)) return [];
			const out = [];
			for (const item of value) {
				if (typeof item === "string" && item !== "" && out.indexOf(item) < 0) out.push(item);
			}
			return out;
		}

		const prefs = {
			state: { enabled: true, showSettings: false, showInSidebar: true },
			/* 每次 write 自增：700ms 心跳用它判断"颜色设置变过没有"，避免每拍都重写 40 多个 CSS 变量。 */
			rev: 0,
			listeners: new Set(),
			read() {
				try {
					const raw = window.localStorage.getItem(PREFS_KEY);
					/* First run: the workspace is on by default, so the split view is
					   what the app opens with instead of a panel the user never picks. */
					if (raw === null) return DEFAULTS();
					const parsed = JSON.parse(raw);
					/* The settings page is a transient view, never a boot destination:
					   restoring it is what made "click 多栏" feel like the only way in.
					   A profile that was parked on it never got the switch flipped, so
					   treat it as enabled rather than bouncing the user back there. */
					const parked = parsed?.showSettings === true;
					return {
						enabled: parsed?.enabled === true || parked,
						showSettings: false,
						/* 侧边栏是否显示本插件入口：默认显示。 */
						showInSidebar: parsed?.showInSidebar !== false,
						titlebarDrag: parsed?.titlebarDrag !== false,
						lineColor: typeof parsed?.lineColor === "string" && (LINE_COLOR_IDS.indexOf(parsed.lineColor) >= 0 || /^#[0-9a-fA-F]{6}$/.test(parsed.lineColor)) ? parsed.lineColor : DEFAULT_LINE_COLOR,
							lineWidth: LINE_WIDTH_IDS.indexOf(parsed?.lineWidth) >= 0 ? parsed.lineWidth : DEFAULT_LINE_WIDTH,
							lineOpacity: LINE_OPACITY_IDS.indexOf(parsed?.lineOpacity) >= 0 ? parsed.lineOpacity : DEFAULT_LINE_OPACITY,
							/* 外观分组：老数据没有这一项 → 用 lineOpacity / lineWidth 还原分隔条，升级不跳变。 */
							appearance: normalizeAppearance(parsed?.appearance, parsed),
							dblclickClose: parsed?.dblclickClose !== false,
						ctrlWCloseTab: parsed?.ctrlWCloseTab !== false,
						ctrlWCloseWindowOnLast: parsed?.ctrlWCloseWindowOnLast !== false,
						viewBarPlacement: VIEWBAR_PLACEMENTS.indexOf(parsed?.viewBarPlacement) >= 0 ? parsed.viewBarPlacement : DEFAULT_VIEWBAR_PLACEMENT,
						viewBarOrder: cleanIdList(parsed?.viewBarOrder),
						viewBarHidden: cleanIdList(parsed?.viewBarHidden),
						hostBar: parsed?.hostBar !== false,
						railHideBelow: clampRailHide(parsed?.railHideBelow)
					};
				} catch {
					return DEFAULTS();
				}
			},
			write(next) {
				const appearance = normalizeAppearance(next.appearance, next);
				prefs.state = { ...next, appearance };
				prefs.rev += 1;
				try {
					window.localStorage.setItem(
						PREFS_KEY,
						JSON.stringify({
							enabled: prefs.state.enabled === true,
							showInSidebar: prefs.state.showInSidebar !== false,
							lineColor: typeof prefs.state.lineColor === "string" && (LINE_COLOR_IDS.indexOf(prefs.state.lineColor) >= 0 || /^#[0-9a-fA-F]{6}$/.test(prefs.state.lineColor)) ? prefs.state.lineColor : DEFAULT_LINE_COLOR,
							/* 旧字段继续写（回退到旧版插件时还有值可读）：取分隔条组最接近的档位。 */
							lineWidth: nearestWidthId(appearance.divider.width),
							lineOpacity: nearestOpacityId(appearance.divider.alpha),
							appearance,
							dblclickClose: prefs.state.dblclickClose !== false,
							ctrlWCloseTab: prefs.state.ctrlWCloseTab !== false,
							ctrlWCloseWindowOnLast: prefs.state.ctrlWCloseWindowOnLast !== false,
							viewBarPlacement: VIEWBAR_PLACEMENTS.indexOf(prefs.state.viewBarPlacement) >= 0 ? prefs.state.viewBarPlacement : DEFAULT_VIEWBAR_PLACEMENT,
							viewBarOrder: cleanIdList(prefs.state.viewBarOrder),
							viewBarHidden: cleanIdList(prefs.state.viewBarHidden),
							hostBar: prefs.state.hostBar !== false,
							railHideBelow: clampRailHide(prefs.state.railHideBelow)
						})
					);
				} catch {
					/* storage may be unavailable */
				}
				prefs.listeners.forEach((listener) => {
					try {
						listener();
					} catch {
						/* ignore a broken subscriber */
					}
				});
			},
			update(patch) {
				prefs.write({ ...prefs.state, ...patch });
			},
			subscribe(listener) {
				prefs.listeners.add(listener);
				return () => prefs.listeners.delete(listener);
			},
			getSnapshot() {
				return prefs.state;
			}
		};
		prefs.state = prefs.read();

		/**
		 * 语言变了：换一个 state 引用，让所有 usePrefs 订阅者重渲染。
		 * **不落 localStorage**（write() 的落盘白名单里没有 lang），
		 * 否则切一次语言就会改一次偏好文件的语义。
		 */
		prefs.setLang = function setLang(id) {
			if (prefs.state.lang === id) return;
			prefs.state = { ...prefs.state, lang: id };
			prefs.listeners.forEach((listener) => {
				try {
					listener();
				} catch {
					/* 某个订阅者坏了不影响其它 */
				}
			});
		};
		syncLang();

		/**
		 * 把「当前是否停在设置页」同步到 `<html data-dsv-settings>`。
		 *
		 * 侧栏入口的选中态靠它决定（见 CSS）：
		 * 在设置页 → 保留宿主高亮；在工作区 → 中和掉。
		 * 宿主的 activePanelId 认不出这个区别（插件的 panel id 恒等于主面板 id），
		 * 只能由插件自己广播这一位。
		 */
		function syncSettingsFlag() {
			try {
				document.documentElement.setAttribute("data-dsv-settings", prefs.state.showSettings === true ? "1" : "0");
			} catch {
				/* non-web host */
			}
		}

		/**
		 * 把线条颜色 / 浓度 / 粗细写到 `<html>` 上。
		 *
		 * 为什么必须挂到 documentElement：侧栏会话行（[data-row-key^="session:"]）
		 * 在插件自己的 DOM 树之外 —— `.dsv-root` 上的内联变量它读不到，以前那几条
		 * var(--dsv-line) 全部回落到备用值，也就是「颜色设置管不到侧栏」。
		 * 写到根上之后，无论在插件根里还是在宿主侧栏里，读到的都是同一份。
		 */
		let lastLineRev = -1;
		function applyLineVars() {
			try {
				/* 关掉插件后不该继续往根上写变量（连同样的变量都会让宿主看起来"没关干净"）。
				   重新打开时这里会再跑一遍，样式表一并补回来。 */
				if (prefs.state.enabled !== true || hostPurged === true) return;
				installStyles();
				const el = document.documentElement;
				const state = prefs.state;
				const a = state.appearance ?? DEFAULT_APPEARANCE();
				const set = (name, value) => el.style.setProperty(name, value);

				/* 分隔条 */
				const divC = groupColorHex(state, "divider");
				set("--dsv-line", divC); /* 兼容旧引用（老版本留下的一条规则） */
				set("--dsv-div-c", divC);
				set("--dsv-div-soft", withAlpha(divC, a.divider.alpha));
				set("--dsv-div-w", `${a.divider.width}px`);

				/* 标签页焦点线 */
				const tabC = groupColorHex(state, "tabline");
				set("--dsv-tab-c", tabC);
				set("--dsv-tab-focus", withAlpha(tabC, a.tabline.focus));
				set("--dsv-tab-idle", withAlpha(tabC, a.tabline.idle));
				set("--dsv-tab-hover", withAlpha(tabC, a.tabline.hover));
				/* 悬停时的底色/描边跟着悬停浓度走，按固定比例派生，不单独开两个旋钮。 */
				set("--dsv-tab-hover-bg", withAlpha(tabC, Math.min(1, a.tabline.hover * 0.18)));
				set("--dsv-tab-hover-border", withAlpha(tabC, Math.min(1, a.tabline.hover * 0.5)));
				set("--dsv-tab-w", `${a.tabline.width}px`);

				/* 侧栏会话行 */
				const rowC = groupColorHex(state, "siderow");
				set("--dsv-row-c", rowC);
				set("--dsv-row-focus-a", withAlpha(rowC, a.siderow.barFocus));
				set("--dsv-row-focus-bg", withAlpha(rowC, a.siderow.bgFocus));
				set("--dsv-row-open-a", withAlpha(rowC, a.siderow.barOpen));
				set("--dsv-row-open-bg", withAlpha(rowC, a.siderow.bgOpen));
				set("--dsv-row-w-focus", `${a.siderow.widthFocus}%`);
				set("--dsv-row-w-open", `${a.siderow.widthOpen}%`);
				set("--dsv-row-fw", a.siderow.bold === true ? "600" : "400");
				/* 「打开但未显示」默认没有左竖线；这个开关打开才画（用渐变，能盖住宿主的透明左边框）。 */
				set(
					"--dsv-row-hidden-bar",
					a.siderow.hiddenBar === true
						? `linear-gradient(to right, ${withAlpha(rowC, a.siderow.barOpen)} 0, ${withAlpha(rowC, a.siderow.barOpen)} ${a.siderow.widthOpen}%, transparent ${a.siderow.widthOpen}%)`
						: "none"
				);

				/* 运行中呼吸：四类会话各一套 低点/高点/周期（openHidden、unopened 可跟随 openShown）。 */
				const pv = a.pulse ?? DEFAULT_APPEARANCE().pulse;
				const pvStates = pv.states ?? {};
				const pvCfg = (k) => {
					const own = pvStates[k] ?? {};
					if (k !== "openShown" && own.follow === true) return pvStates.openShown ?? own;
					return own;
				};
				for (const k of ["active", "openShown", "openHidden", "unopened"]) {
					const cfg = pvCfg(k);
					set(`--dsv-pv-${k}-lo`, withAlpha(rowC, cfg.min));
					set(`--dsv-pv-${k}-hi`, withAlpha(rowC, cfg.max));
					set(`--dsv-pv-${k}-dur`, `${cfg.period}s`);
					/* 真实列表走「伪元素 + opacity」：颜色取不透明版，浓度交给 opacity 插值。
					   lo/hi 本来就只是同一颜色不同 alpha，换成不透明底 + opacity 视觉等价。 */
					set(`--dsv-pv-${k}-solid`, withAlpha(rowC, 1));
					set(`--dsv-pv-${k}-o-lo`, String(cfg.min));
					set(`--dsv-pv-${k}-o-hi`, String(cfg.max));
				}

				/* 拖放提示 */
				const dropC = groupColorHex(state, "drop");
				set("--dsv-drop-c", dropC);
				set("--dsv-drop-a", withAlpha(dropC, a.drop.alpha));
				set("--dsv-drop-bg", withAlpha(dropC, a.drop.bg));
				set("--dsv-drop-w", `${a.drop.width}px`);
				set("--dsv-drop-preview-bg", withAlpha(dropC, a.drop.previewBg));
				set("--dsv-drop-ghost-bg", withAlpha(dropC, a.drop.ghostBg));

				/* 其它细节 */
				const miscC = groupColorHex(state, "misc");
				set("--dsv-misc-c", miscC);
				set("--dsv-misc-locked-bg", withAlpha(miscC, a.misc.lockedBg));
				set("--dsv-misc-caret", String(a.misc.caret));

				/* 设置页吸顶预览的底色：取 body 的真实背景，主题变了也跟着变。 */
				try {
					const pageBg = getComputedStyle(document.body).backgroundColor;
					if (typeof pageBg === "string" && pageBg !== "" && pageBg !== "transparent" && pageBg !== "rgba(0, 0, 0, 0)") {
						set("--dsv-page-bg", pageBg);
					}
				} catch {
					/* 忽略 */
				}
				lastLineRev = prefs.rev;
			} catch {
				/* 非浏览器环境 */
			}
		}

		/**
		 * 清掉我们写在宿主 <html> 上的 --dsv-* 变量（43 个）。
		 * 宿主侧栏行读的就是它们，插件不启用时不该留在页面上。
		 */
		function clearLineVars() {
			try {
				const el = document.documentElement;
				const names = [];
				for (let index = 0; index < el.style.length; index += 1) {
					const name = el.style.item(index);
					if (typeof name === "string" && name.indexOf("--dsv") === 0) names.push(name);
				}
				for (const name of names) el.style.removeProperty(name);
				el.removeAttribute("data-dsv-settings");
			} catch {
				/* 非浏览器环境 */
			}
		}

		/**
		 * 清掉宿主会话行上的标记（data-dsv-row / data-dsv-pulse / 复用来的 _selected）。
		 *
		 * 这是「关掉插件后会话列表还带着我们的样子」的总开关：样式表里所有作用于宿主侧栏的
		 * 规则都挂在 [data-dsv-row] / [data-dsv-pulse] 上，标记一清，普通行立刻回官方样式。
		 */
		function clearHostMarks() {
			try {
				for (const row of document.querySelectorAll("[data-dsv-row]")) row.removeAttribute("data-dsv-row");
				for (const row of document.querySelectorAll("[data-dsv-pulse]")) row.removeAttribute("data-dsv-pulse");
				for (const row of document.querySelectorAll("[data-dsv-pane-blank]")) {
					row.removeAttribute("data-dsv-pane-blank");
					unguardPaneBlankRow(row);
				}
				for (const row of document.querySelectorAll('[data-row-key^="session:"]')) {
					for (const cls of Array.from(row.classList)) {
						if (cls.endsWith("_selected")) row.classList.remove(cls);
					}
				}
			} catch {
				/* 非浏览器环境 */
			}
		}

		/**
		 * 把插件留在页面上的**全部**痕迹清掉（卸载 / 关闭应用时调用）。
		 * 插件只是「停用」时不走这里：那时只清行标记与根上变量，样式表留着 ——
		 * 删掉它会让正开着的设置页闪一帧白板，重新启用也要等下一拍才补回来。
		 */
		function clearAllDsvState() {
			try {
				syncPaneBlankRows(null, true);
			} catch {
				/* 服务可能已经拆了 */
			}
			try {
				const style = document.getElementById(STYLE_ID);
				if (style !== null) style.remove();
				const railStyle = document.getElementById(RAIL_STYLE_ID);
				if (railStyle !== null) railStyle.remove();
			} catch {
				/* 非浏览器环境 */
			}
			clearLineVars();
			clearHostMarks();
		}

		/**
		 * 让 `prefs.showSettings` 始终等于「当前面板是不是我们的设置页」。
		 *
		 * 现在设置页是 main 槽里 key=PANEL_ID 的真面板，宿主自己会把
		 * activePanelId 设成它并给侧栏图标上选中态。但插件内部还有不少地方
		 * 读 prefs.showSettings（比如 requestOpen 判断"停在设置页"），
		 * 两边必须一致，否则行为会分叉。以 panelInfo 为唯一真源往 prefs 镜像。
		 */
		function mirrorSettingsFromPanel() {
			try {
				const layout = SERVICES.layout ?? service("layout");
				SERVICES.layout = layout;
				if (layout === void 0 || layout.panelInfo === void 0) return;
				const active = layout.panelInfo.getSnapshot()?.activePanelId ?? null;
				const shouldShow = active === PANEL_ID;
				if (prefs.state.showSettings !== shouldShow) prefs.update({ showSettings: shouldShow });
			} catch {
				/* 忽略 */
			}
		}

		/**
		 * 切到全局面板（插件页 / 设置页等）时隐藏右栏，切回会话视图恢复。
		 *
		 * 背景（真机实测 2026-12-03）：宿主右栏轨道（.mP3x-q_rightbarCol）在
		 * `syncPresentation({shown:false})` 后把列宽收成 0，但已安装的
		 * dsh-better-sidebar 的「开始」等 keepMounted 面板是 **absolute 定位**、
		 * 固定 576px 宽，不跟随轨道收缩 —— 于是插件页上残留「占位还在、
		 * 内容没了、顶部 tab 按钮还在但不可点」的壳（Issue #1 症状 A 的
		 * 真实形态）。宿主原生 tab（对话/轨迹/标卡/上下文/编队）会自己卸载，
		 * 唯独 keepMounted 面板不清场。
		 *
		 * 这里只动**视觉层**：visibility + pointer-events，不卸载 DOM、不动
		 * better-sidebar 的 keepMounted 状态（切回会话后它会原样恢复，
		 * 上次打开的 tab 还在）。不要用 display:none —— 那会改变几何，
		 * 让宿主的 isExpanded() 误判为收起、把 store.expanded 写成 false，
		 * 破坏「切回会话右栏还开着」的既有行为。
		 */
		function syncRightbarVisibility() {
			try {
				const layout = SERVICES.layout ?? service("layout");
				SERVICES.layout = layout;
				if (layout === void 0 || layout.panelInfo === void 0) return;
				const active = layout.panelInfo.getSnapshot()?.activePanelId ?? null;
				const col = rightbarColumn();
				if (col === null) return;
				if (active === null) {
					/* 会话视图：恢复 */
					try { col.style.removeProperty("visibility"); } catch { /* 忽略 */ }
					try { col.style.removeProperty("pointer-events"); } catch { /* 忽略 */ }
					col.removeAttribute("data-dsv-rightbar-hidden");
					try { col.style.removeProperty("overflow"); } catch { /* 忽略 */ }
					try { col.style.removeProperty("opacity"); } catch { /* 忽略 */ }
				} else {
					/* 全局面板：隐藏（不止宿主原生壳，还有 keepMounted 面板）
					   ⚠️ 必须加 overflow:hidden：better-sidebar 的 tab 条（iH70Mq_tabHost 系）
					   在自己 CSS 里显式写了 visibility:visible，后代声明覆盖祖先的 hidden
					   继承；而它是 absolute 定位、溢出已缩到 0 宽的 col 轨道渲染
					   （面板钉在 x=704 宽 576，col 已移到 x=1280 宽 0）。
					   overflow:hidden 在 col 上会把所有溢出容器的内容直接裁掉，
					   无论 better-sidebar 怎么覆盖 visibility。展开时 col 宽 576，
					   内容正好放下，不会裁到正常内容。 */
					try { col.style.setProperty("overflow", "hidden", "important"); } catch { /* 忽略 */ }
					try { col.style.setProperty("opacity", "0", "important"); } catch { /* 忽略 */ }
					try { col.style.setProperty("visibility", "hidden", "important"); } catch { /* 忽略 */ }
					try { col.style.setProperty("pointer-events", "none", "important"); } catch { /* 忽略 */ }
					col.setAttribute("data-dsv-rightbar-hidden", "1");
				}
			} catch {
				/* 忽略 */
			}
		}
		syncSettingsFlag();
		prefs.subscribe(syncSettingsFlag);
		/* 颜色 / 浓度 / 粗细写到 <html>：侧栏会话行在插件根之外，只有根上的变量它读得到。
		   ⚠️ 这里**不能**直接调用：样式表文案是后面才初始化的 `const CSS`，模块体跑到这一行
		   时它还在 TDZ 里，installStyles 会抛 `Cannot access 'CSS' before initialization`
		   → 样式表没装上、整块界面裸奔（0.2.3 实测连报两条）。推迟一个微任务，等模块体
		   跑完（CSS 已初始化）再调，副作用只是晚一拍，样式照常装上。 */
		if (typeof queueMicrotask === "function") queueMicrotask(applyLineVars);
		else window.setTimeout(applyLineVars, 0);
		prefs.subscribe(applyLineVars);
		/* 阈值改了要立刻重写那段容器查询，不用重启。 */
		prefs.subscribe(applyRailThreshold);
		/* 把解析后的完整 prefs 立即写回一次。
		   老用户存的 JSON 里根本没有 showInSidebar 这个键 —— 不写回的话，
		   每次 read() 都用默认 true 覆盖，导致「关闭侧栏入口」改了等于没改。 */
		prefs.write(prefs.state);

		/**
		 * 给侧栏的会话行打标记，恢复「哪个是焦点会话、哪个只是已打开」的区分。
		 *
		 * 背景：插件接管 selectPanel 之后，宿主不再把行标成选中（实测所有行
		 * aria-selected=false、背景透明），于是侧栏看起来全一样。这里自己算：
		 *   data-dsv-row="focus"       → 焦点栏当前激活标签对应的会话
		 *   data-dsv-row="open"        → 已打开、并且是某一栏的当前标签（看得见）
		 *   data-dsv-row="open-hidden" → 已打开、但不是任何栏的当前标签（在后台）
		 * 用轮询 + MutationObserver 双保险（宿主会重渲染列表）。
		 */
		/**
		 * 给侧栏的会话行打「焦点 / 已打开」标记 —— **不依赖 React 生命周期**。
		 *
		 * 为什么必须抽成独立函数：这段逻辑原来只活在 `WorkspaceRoot` 的
		 * `useSidebarRowMarks` 里。用户点侧栏「多栏视图」入口 → main 槽切到设置页
		 * → `WorkspaceRoot` 卸载 → hook 清理时把所有 `data-dsv-row` 抹掉、也不再补
		 * `_selected` class → **会话列表当场变回官方裸形态**（用户原话「割裂感很强」）。
		 * 而插件的分栏功能明明还开着。
		 *
		 * 现在 apply 层有一个常驻循环（`startSidebarMarks`）始终在跑这一段，
		 * 不管当前在看工作区还是设置页。
		 *
		 * 幂等：重复调用只是重复设置同样的属性，没有副作用。
		 */
		/**
		 * 运行中呼吸：要不要给这一行开呼吸（只决定属性，动画在 CSS 里）。
		 *
		 * 状态来自宿主 `session.list` 的 `row.running`（官方字段，不猜）。
		 * 目标范围（2026-11-09 用户口径）：
		 *   · 默认只给「已打开但没激活」的会话（open / open-hidden）
		 *   · scope="all" 时所有会话都呼吸
		 *   · 无论哪种范围，激活那一行都**单独由 includeActive 开关**决定
		 */
		/* 呼吸的生效范围（用户 2026-11-09：可覆盖打开的 / 激活的 / 未打开的） */
		function shouldPulse(mark, id) {
			const pulse = (prefs.state.appearance ?? DEFAULT_APPEARANCE()).pulse;
			if (pulse === void 0 || pulse.enabled !== true) return false;
			if (prevRunning.ids.has(id) !== true) return false;
			const targets = pulse.targets ?? {};
			if (mark === "focus") return targets.active === true;
			if (mark === "open") return targets.openShown === true;
			if (mark === "open-hidden") return targets.openHidden === true;
			return targets.unopened === true;
		}
		function applyPulseAttr(row, mark, id) {
			if (shouldPulse(mark, id)) {
				if (row.getAttribute("data-dsv-pulse") !== "1") row.setAttribute("data-dsv-pulse", "1");
			} else if (row.getAttribute("data-dsv-pulse") !== null) {
				row.removeAttribute("data-dsv-pulse");
			}
		}

		/* ── 新会话行保活（2026-11-19）────────────────────────────────
		   宿主只渲染「当前主会话」那一个空白 New Session 行：侧栏的
		   sessionVisible() 写死了 `session.blank && session.id !== current → 不显示`。
		   多栏里一个空白新会话被切到后台后，焦点栏一换、宿主 mainSessionId 跟着换，
		   它就会从侧栏消失 —— 虽然它还开在某一栏的标签里（用户实测）。

		   做法：只在**显示层**把「还开着但不是当前」的空白会话投影成普通行
		   （blank=false，标题仍是「新会话」），让宿主的侧栏把它画出来；收到第一条
		   消息 / 被关掉 / 变成当前会话 / 插件停用后还原。真实 blank、retention、
		   标题都不改。

		   ⚠️ 这个投影会让宿主的会话页从 hero 变成 active（输入框从中间沉到底部）。
		   本插件自己渲染 conversation.content 并传 phase，所以下面的 Pane / 标签
		   用 isPaneBlankRow() 读「真实 blank」来算 hero，不受投影影响 —— 这样侧栏
		   行还在，新会话页仍然是居中的 hero。 */
		const PANE_BLANK_MARK = Symbol.for("dsh-split-view:pane-blank");
		const paneBlankOriginals = new Map();
		const paneBlankShown = new Set();
		const paneBlankGuards = new WeakMap();

		/** 当前各栏里的会话：焦点栏激活标签 + 所有打开着的标签。 */
		function paneSessionsOf(state) {
			const panes = Array.isArray(state?.panes) ? state.panes : [];
			const focusPane = panes.find((pane) => pane.id === state?.focusPaneId) ?? panes[0];
			const focusTab = focusPane === void 0 ? void 0 : focusPane.tabs.find((tab) => tab.id === focusPane.activeTabId) ?? focusPane.tabs[0];
			const focusSession = typeof focusTab?.sessionId === "string" && focusTab.sessionId !== "" ? focusTab.sessionId : null;
			const open = new Set();
			for (const pane of panes) {
				for (const tab of pane.tabs) {
					if (typeof tab.sessionId === "string" && tab.sessionId !== "") open.add(tab.sessionId);
				}
			}
			return { focusSession, open };
		}

		/** 宿主判定的「当前主会话」= 第一个带 mainView 保留的会话（与宿主同一规则）。 */
		function hostMainSessionId(byId) {
			for (const id of Object.keys(byId ?? {})) {
				const row = byId[id];
				if (row !== void 0 && row !== null && (row.retainedBy?.mainView ?? 0) > 0) return id;
			}
			return null;
		}

		/** 工作区注册表的条目（快照还没到 / 服务缺失时为空数组）。 */
		function workspaceItems() {
			try {
				const snapshot = resolveWorkspaces()?.list?.getSnapshot?.();
				return Array.isArray(snapshot?.items) ? snapshot.items : [];
			} catch {
				return [];
			}
		}

		/** 目录路径 → 工作区 id；没有登记的工作区返回 null。 */
		function workspaceIdOfPath(path) {
			if (typeof path !== "string" || path === "") return null;
			for (const item of workspaceItems()) {
				if (item !== null && item !== void 0 && item.path === path && typeof item.workspaceId === "string") return item.workspaceId;
			}
			return null;
		}

		/**
		 * 这个会话属于哪个工作区。
		 *
		 * 与宿主同一判据：工作区的 sessionIds 成员列表；成员表还没收录时
		 * 退回 cwd 与 workspace.path 比对。**返回 null = 判不出来**，
		 * 不是「不属于任何工作区」——调用方在 null 时必须保持旧行为。
		 */
		function workspaceIdOfSession(sessionId) {
			if (typeof sessionId !== "string" || sessionId === "") return null;
			const items = workspaceItems();
			for (const item of items) {
				if (item === null || item === void 0 || Array.isArray(item.sessionIds) === false) continue;
				if (item.sessionIds.includes(sessionId) === true) return typeof item.workspaceId === "string" ? item.workspaceId : null;
			}
			let cwd = null;
			try {
				cwd = resolveSessions()?.list?.getSnapshot?.()?.byId?.[sessionId]?.cwd ?? null;
			} catch {
				cwd = null;
			}
			return workspaceIdOfPath(cwd);
		}

		/**
		 * 标签属于哪个工作区：先按会话归属查快照，再退回标签自带的 workspaceId。
		 * 后者是给「新会话刚创建、工作区快照还没收录」的那几拍用的。
		 */
		function tabWorkspaceId(tab) {
			if (tab === null || tab === void 0) return null;
			if (typeof tab.sessionId === "string" && tab.sessionId !== "") {
				const resolved = workspaceIdOfSession(tab.sessionId);
				if (resolved !== null) return resolved;
			}
			return typeof tab.workspaceId === "string" && tab.workspaceId !== "" ? tab.workspaceId : null;
		}

		/**
		 * 宿主 `uiWorkspace.startSession()`（不带 workspaceId）会落到哪个工作区。
		 *
		 * 与宿主同一套规则：当前主会话所在工作区，否则最近更新的工作区
		 * （成员会话 updatedAt 最大值；空工作区用 createdAt）。镜像自
		 * 0.2.2-rc.5 / 0.2.3-alpha.2 的 navigation.ts，两代一致。
		 * 返回 null = 判不出来，调用方保持旧行为。
		 */
		function hostTargetWorkspaceId() {
			try {
				const snapshot = resolveWorkspaces()?.list?.getSnapshot?.();
				const sessionSnapshot = resolveSessions()?.list?.getSnapshot?.();
				const byId = sessionSnapshot?.byId ?? {};
				let selected = null;
				try {
					selected = resolveWorkspaceService()?.selection?.getSnapshot?.()?.sessionId ?? null;
				} catch {
					selected = null;
				}
				const current = typeof selected === "string" && selected !== "" ? selected : hostMainSessionId(byId);
				const currentWorkspace = current === null ? null : workspaceIdOfSession(current);
				if (currentWorkspace !== null) return currentWorkspace;
				/* 宿主只在两张快照都 ready 时才走「最近工作区」这一步；否则宁可判不出来。 */
				if (snapshot?.phase !== "ready" || sessionSnapshot?.phase !== "ready") return null;
				const items = Array.isArray(snapshot.items) ? snapshot.items : [];
				let target = null;
				let targetTime = -Infinity;
				for (const item of items) {
					if (item === null || item === void 0) continue;
					let latest = -Infinity;
					const ids = Array.isArray(item.sessionIds) ? item.sessionIds : [];
					for (const id of ids) {
						const row = byId[id];
						if (row !== void 0 && row !== null && typeof row.updatedAt === "number" && row.updatedAt > latest) latest = row.updatedAt;
					}
					if (latest === -Infinity) {
						const created = Date.parse(item.createdAt ?? "");
						latest = Number.isFinite(created) ? created : 0;
					}
					if (target === null || latest > targetTime) {
						target = typeof item.workspaceId === "string" ? item.workspaceId : null;
						targetTime = latest;
					}
				}
				return target;
			} catch {
				return null;
			}
		}

		function hasOwn(target, key) {
			return Object.prototype.hasOwnProperty.call(target, key);
		}

		/**
		 * 这个会话**真实**是不是空白新会话。
		 *
		 * 行上的 blank 可能被本插件投影成 false（为了让侧栏显示它），
		 * 但会话页的 hero 布局必须按真实值算 —— 否则新会话页的输入框会在
		 * 「中间」和「下面」之间跳。投影前把真实值记在 paneBlankOriginals 里。
		 */
		function isPaneBlankRow(row, id) {
			if (row?.blank === true) return true;
			const stored = paneBlankOriginals.get(id);
			return stored?.blank === true;
		}

		/* uiWorkspace.startSession 的拦截状态。BASE 保存宿主原始方法，
		   热更新后新模块会以 BASE 为底重新包一层，不会越包越深。 */
		const START_SESSION_MARK = Symbol.for("dsh-split-view.startSession-guarded");
		const START_SESSION_BASE = Symbol.for("dsh-split-view.startSession-base");
		let startSessionGuardOn = false;

		/**
		 * 装上「每栏最多一个新会话」的拦截。
		 *
		 * 返回 true = 已经装上（或本次装上）。宿主服务晚到时会返回 false，
		 * 调用方下一拍再试。
		 */
		function installStartSessionGuard() {
			if (startSessionGuardOn === true) return true;
			let uiWorkspace = null;
			try {
				uiWorkspace = SERVICES.ctx?.get?.("uiWorkspace") ?? null;
			} catch {
				uiWorkspace = null;
			}
			if (uiWorkspace === null || typeof uiWorkspace.startSession !== "function") return false;
			const base = uiWorkspace[START_SESSION_BASE] ?? uiWorkspace.startSession;
			uiWorkspace[START_SESSION_BASE] = base;
			uiWorkspace[START_SESSION_MARK] = true;
			uiWorkspace.startSession = function (workspaceId, options) {
				const plain = (workspaceId === void 0 || workspaceId === null)
					&& (options === void 0 || options === null || (typeof options === "object" && Object.keys(options).length === 0));
				/* pendingReplace.on = 正在「关掉唯一一栏的最后一个标签、换成新会话」：
				   那次调用必须真的创建会话，不能被我换成「激活现有空白标签」，
				   否则关闭动作会静默失败。 */
				if (plain === true && pendingReplace.on !== true && typeof LIVE_APPLY === "function") {
					const state = window.__dsvState ?? readState();
					/* 宿主这次会落在哪个工作区（当前主会话 → 最近工作区）。
					   只有「本栏已有的空白标签属于同一个工作区」时才激活它；
					   别的工作区的空白是另一个会话，不能顶替这次新建。 */
					const target = hostTargetWorkspaceId();
					const tab = blankTabInPane(state?.focusPaneId ?? null, target);
					if (tab !== null) {
						/* 这次调用没有真的创建会话，别把目标工作区留给下一次合并。 */
						pendingNew.workspaceId = null;
						pendingNew.workspaceAt = 0;
						const paneId = state?.focusPaneId ?? null;
						LIVE_APPLY((prev) => ({
							...prev,
							focusPaneId: paneId ?? prev.focusPaneId,
							panes: prev.panes.map((pane) => (pane.id === (paneId ?? prev.focusPaneId) ? { ...pane, activeTabId: tab.id } : pane))
						}));
						return;
					}
				}
				return base.call(uiWorkspace, workspaceId, options);
			};
			startSessionGuardOn = true;
			return true;
		}

		function uninstallStartSessionGuard() {
			if (startSessionGuardOn !== true) return;
			startSessionGuardOn = false;
			try {
				const uiWorkspace = SERVICES.ctx?.get?.("uiWorkspace") ?? null;
				if (uiWorkspace === null) return;
				const base = uiWorkspace[START_SESSION_BASE];
				if (typeof base === "function") uiWorkspace.startSession = base;
				delete uiWorkspace[START_SESSION_MARK];
			} catch {
				/* 忽略 */
			}
		}

		/**
		 * 某一栏里已经打开的空白新会话标签；没有返回 null。
		 *
		 * 用户口径（2026-11-19）：每栏最多一个新会话。标签条上的「+」和侧栏
		 * 「新建会话」在创建前都先看这一栏有没有空白会话，有就直接切过去。
		 *
		 * `workspaceId` 给定时只认「同一个工作区」的空白标签：不同工作区的
		 * 空白是两个独立会话，互相顶替会让另一个工作区的「新建会话」看起来
		 * 没反应。判不出来（null）时保持旧行为。
		 */
		function blankTabInPane(paneId, workspaceId) {
			const state = window.__dsvState ?? readState();
			const panes = Array.isArray(state?.panes) ? state.panes : [];
			const pane = panes.find((candidate) => candidate.id === paneId) ?? panes.find((candidate) => candidate.id === state?.focusPaneId) ?? panes[0];
			if (pane === void 0) return null;
			const target = typeof workspaceId === "string" && workspaceId !== "" ? workspaceId : null;
			let byId = {};
			try {
				byId = resolveSessions()?.list?.getSnapshot?.()?.byId ?? {};
			} catch {
				byId = {};
			}
			for (const tab of pane.tabs) {
				/* sessionId===null 是无绑定占位标签：判不出工作区，只在旧行为下参与合并。 */
				if (tab.sessionId === null) {
					if (target === null) return tab;
					continue;
				}
				const id = tab.sessionId;
				if (typeof id !== "string" || isPaneBlankRow(byId[id], id) !== true) continue;
				if (target === null) return tab;
				const tabWorkspace = tabWorkspaceId(tab);
				if (tabWorkspace === target) return tab;
			}
			return null;
		}

		/**
		 * 一个空白新会话到达焦点栏时的落点计划。
		 *
		 * 规则：同一工作区的空白标签才合并；不同工作区的空白是两个独立会话。
		 * 判不出工作区时保持旧行为（任意空白标签都可合并）。目标工作区明确、
		 * 但没有同工作区空白时，优先把 sessionId===null 的占位标签接上新会话，
		 * 否则返回 null（调用方开新标签）。带草稿的新会话永不合并 / 绑定。
		 *
		 * @returns { kind: "merge" | "bind", tab } 或 null
		 */
		function planBlankArrival(pane, byId, sessionId, requestedWorkspace, hasDraft) {
			if (hasDraft === true) return null;
			/* 调用方在 create 发生的那一拍记下的目标工作区更可信：刚建出来的会话
			   在快照里既没有 cwd、也还没进 sessionIds。 */
			const incomingWorkspace = (typeof requestedWorkspace === "string" && requestedWorkspace !== "")
				? requestedWorkspace
				: workspaceIdOfSession(sessionId);
			if (incomingWorkspace === null) {
				const legacy = pane.tabs.find((tab) => {
					if (tab.sessionId === null) return true;
					const id = tab.sessionId;
					return typeof id === "string" && isPaneBlankRow(byId[id], id);
				});
				return legacy === void 0 ? null : { kind: "merge", tab: legacy };
			}
			const sameWorkspace = pane.tabs.find((tab) => {
				if (tab.sessionId === null || typeof tab.sessionId !== "string") return false;
				const id = tab.sessionId;
				if (isPaneBlankRow(byId[id], id) !== true) return false;
				return tabWorkspaceId(tab) === incomingWorkspace;
			});
			if (sameWorkspace !== void 0) return { kind: "merge", tab: sameWorkspace };
			const placeholder = pane.tabs.find((tab) => tab.sessionId === null);
			return placeholder === void 0 ? null : { kind: "bind", tab: placeholder };
		}

		/**
		 * 把「还开着、但宿主会隐藏的空白会话」补成普通行显示。
		 * @param state 多栏状态（null = 只做还原）
		 * @param force 忽略启用开关（插件卸载 / 停用时强制还原）
		 */
		function syncPaneBlankRows(state, force) {
			if (hostPurged === true) force = true;
			const sessions = resolveSessions();
			const list = sessions?.list;
			let snap;
			try {
				snap = list?.getSnapshot?.();
			} catch {
				snap = void 0;
			}
			const byId = snap?.byId;
			if (byId === void 0 || byId === null || typeof list.set !== "function") return;
			const enabled = force === true ? false : prefs.state.enabled === true;
			const { focusSession, open } = enabled === true ? paneSessionsOf(state) : { focusSession: null, open: new Set() };
			const mainId = hostMainSessionId(byId);
			const label = t("新会话");
			/* 排序完全交还给宿主：插件不改 updatedAt、不碰置顶集合。
			   位置之所以稳定，是因为这一行**始终**按普通行投影（激活与否都一样），
			   宿主就用同一个规则给它排序 —— 不会再出现「激活时在置顶之前、
			   切走后掉到置顶之后」的跳动。 */
			const wanted = new Set();
			/* 启动恢复期（宿主还没选定主会话）不要插手：宿主会用 summary.blank
			   决定「直接恢复」还是「按预设重开空白会话」，我们先把它投影成普通会话
			   会让它走错分支。等 mainView 出现后下一拍再补。 */
			if (enabled === true && mainId !== null) {
				for (const id of open) {
					const row = byId[id];
					if (row === void 0 || row === null) continue;
					if (row[PANE_BLANK_MARK] !== true) {
						/* 宿主已经不再把它当新会话（首条消息已发出 / 本来就不是）→ 永久放手 */
						if (row.blank !== true) {
							paneBlankOriginals.delete(id);
							continue;
						}
					}
					/* 焦点栏的当前标签也要投影：宿主把「空白会话」放在置顶行**之前**、
					   普通行**之后**，只投影后台那个会让行位置随激活状态跳。
					   统一按普通行呈现，位置就固定了（有置顶行时在置顶之后，没有时第一）。
					   会话页的 hero 由 isPaneBlankRow 按真实 blank 计算，不受影响。 */
					wanted.add(id);
				}
			}
			const nextById = { ...byId };
			let changed = false;
			for (const id of wanted) {
				const row = byId[id];
				if (row === void 0) continue;
				if (row[PANE_BLANK_MARK] === true) {
					if (row.title !== label || row.displayTitle !== label) {
						nextById[id] = { ...row, title: label, displayTitle: label };
						changed = true;
					}
					continue;
				}
				paneBlankOriginals.set(id, {
					blank: row.blank === true,
					title: row.title,
					hasTitle: hasOwn(row, "title"),
					displayTitle: row.displayTitle,
					hasDisplayTitle: hasOwn(row, "displayTitle")
				});
				nextById[id] = { ...row, blank: false, title: label, displayTitle: label, [PANE_BLANK_MARK]: true };
				changed = true;
			}
			for (const id of Array.from(paneBlankOriginals.keys())) {
				if (wanted.has(id)) continue;
				const row = byId[id];
				const stored = paneBlankOriginals.get(id);
				paneBlankOriginals.delete(id);
				if (row === void 0 || row === null || row[PANE_BLANK_MARK] !== true) continue;
				const restored = { ...row, blank: stored?.blank === true };
				delete restored[PANE_BLANK_MARK];
				if (stored?.hasTitle === true) restored.title = stored.title;
				else delete restored.title;
				if (stored?.hasDisplayTitle === true) restored.displayTitle = stored.displayTitle;
				else delete restored.displayTitle;
				nextById[id] = restored;
				changed = true;
			}
			let applied = true;
			if (changed === true) {
				try {
					list.set({ ...snap, byId: nextById });
				} catch (error) {
					applied = false;
					console.warn("[split-view] 新会话行保活失败:", error);
				}
			}
			paneBlankShown.clear();
			if (applied === true) {
				for (const id of paneBlankOriginals.keys()) {
					const row = nextById[id];
					if (row !== void 0 && row[PANE_BLANK_MARK] === true) paneBlankShown.add(id);
				}
			}
		}

		/* 原生空白行没有右键菜单 / 双击重命名 / 拖拽；投影行只是「补显示」，
		   这几类交互也一并挡掉，行为与原生一致。捕获阶段拦截，宿主 React 的
		   根委托就不会收到事件。 */
		function guardPaneBlankRow(row) {
			if (paneBlankGuards.has(row)) return;
			const stop = (event) => {
				event.preventDefault();
				event.stopPropagation();
			};
			const guard = { contextmenu: stop, dblclick: stop, dragstart: stop };
			for (const type of Object.keys(guard)) row.addEventListener(type, guard[type], true);
			paneBlankGuards.set(row, guard);
		}

		function unguardPaneBlankRow(row) {
			const guard = paneBlankGuards.get(row);
			if (guard === void 0) return;
			for (const type of Object.keys(guard)) row.removeEventListener(type, guard[type], true);
			paneBlankGuards.delete(row);
		}

		/** 在侧栏行上标出「投影行」，供 CSS 隐藏行尾时间 / 悬浮操作。 */
		function paintPaneBlankRow(row, id) {
			if (paneBlankShown.has(id)) {
				if (row.getAttribute("data-dsv-pane-blank") !== "1") row.setAttribute("data-dsv-pane-blank", "1");
				guardPaneBlankRow(row);
			} else {
				if (row.getAttribute("data-dsv-pane-blank") !== null) row.removeAttribute("data-dsv-pane-blank");
				unguardPaneBlankRow(row);
			}
		}

		function paintSidebarRows(state) {
			if (hostPurged === true) return;
			const sessions = resolveSessions();
			let snap;
			try {
				snap = sessions?.list?.getSnapshot?.();
			} catch {
				snap = void 0;
			}
			const runningIds = new Set();
			for (const row of sessionRows(snap)) {
				if (row?.running === true && typeof row.id === "string") runningIds.add(row.id);
			}
			prevRunning.ids = new Set(runningIds);
			const panes = Array.isArray(state?.panes) ? state.panes : [];
			const focusPane = panes.find((pane) => pane.id === state?.focusPaneId) ?? panes[0];
			const focusTab = focusPane === void 0 ? void 0 : focusPane.tabs.find((tab) => tab.id === focusPane.activeTabId) ?? focusPane.tabs[0];
			const focusSession = focusTab?.sessionId ?? null;
			if (typeof focusSession === "string") clearHostUnread(focusSession);
			const openSessions = new Set();
			const shownSessions = new Set();
			for (const pane of panes) {
				for (const tab of pane.tabs) {
					if (typeof tab.sessionId === "string") openSessions.add(tab.sessionId);
				}
				/* 「显示中」= 这一栏当前激活的那个标签；其余打开的标签算「打开但未显示」。 */
				const activeTab = pane.tabs.find((tab) => tab.id === pane.activeTabId) ?? pane.tabs[0];
				if (activeTab !== void 0 && typeof activeTab.sessionId === "string") shownSessions.add(activeTab.sessionId);
			}
			for (const row of document.querySelectorAll('[data-row-key^="session:"]')) {
				const id = (row.getAttribute("data-row-key") ?? "").slice("session:".length);
				const mark =
					id === ""
						? ""
						: id === focusSession
							? "focus"
							: shownSessions.has(id)
								? "open"
								: openSessions.has(id)
									? "open-hidden"
									: "";
				if (mark === "") {
					if (row.getAttribute("data-dsv-row") !== null) row.removeAttribute("data-dsv-row");
				} else if (row.getAttribute("data-dsv-row") !== mark) {
					row.setAttribute("data-dsv-row", mark);
				}
				applyPulseAttr(row, mark, id);
				/* 新会话投影行：保留原生空白行的外观与交互边界。 */
				paintPaneBlankRow(row, id);
				const hostSelected = row.className.split(/\s+/).some((c) => c.endsWith("_selected"));
				if (mark === "focus" && !hostSelected) {
					const base = row.className.split(/\s+/).find((c) => c.endsWith("_sessionRow"));
					if (base !== void 0) row.classList.add(base.replace(/_sessionRow$/, "_selected"));
				} else if (mark !== "focus" && hostSelected) {
					for (const cls of Array.from(row.classList)) {
						if (cls.endsWith("_selected")) row.classList.remove(cls);
					}
				}
			}
		}

		/**
		 * 常驻循环：让侧栏标记不随面板切换消失。
		 * 读 `window.__dsvState`（WorkspaceRoot 每次 state 变化写一份）；
		 * WorkspaceRoot 卸载后这个引用仍然在，所以设置页里也能正确标记。
		 * 冷启动时它还没写 → 回退到 localStorage（readState）。
		 */
		/* purge 时给 .dsv-root 写过 style.display="none"。如果宿主复用了同一个 DOM 节点，
		   这条内联样式会跨上下文活下来：新插件实例明明在跑，主区却一直是 display:none。
		   启动时和每拍都摘一次（只摘我们自己写的 display，不动别的内联样式）。 */
		function clearPurgeDisplay() {
			try {
				for (const node of document.querySelectorAll(".dsv-root")) {
					if (node.style.display === "none") node.style.removeProperty("display");
				}
			} catch {
				/* 忽略 */
			}
		}

		function startSidebarMarks() {
			clearPurgeDisplay();
			let scheduled = false;
			const tick = () => {
				scheduled = false;
				if (hostPurged !== true) clearPurgeDisplay();
				/* 已判定禁用：这一拍只负责把宿主重渲染后可能冒出来的标记再清一遍，
				   绝不补样式、绝不重新打标。 */
				if (hostPurged === true) {
					try {
						syncPaneBlankRows(null, true);
					} catch {
						/* 忽略 */
					}
					clearHostMarks();
					clearLineVars();
					/* 槽位 dispose 之后宿主可能还来不及换树；把残存的插件根也藏掉，双保险。 */
					try {
						for (const node of document.querySelectorAll(".dsv-root")) node.style.display = "none";
					} catch {
						/* 忽略 */
					}
					return;
				}
				/* 样式表 id 是全局唯一的。宿主热更新会同时跑新旧两份插件代码，
				   旧的一份可能还在删这张表 —— 每拍检查一次，缺了就补回来。 */
				if (
					(prefs.state.enabled === true || prefs.state.showSettings === true ||
						document.querySelector(".dsv-settings") !== null) &&
					document.getElementById(STYLE_ID) === null
				) {
					installStyles();
				}
				/* 插件关掉后必须**停手并清掉标记**，否则会话列表还带着插件的高亮，
				   但主区域已经还给宿主了 —— 两边对不上，用户看起来就是「关不掉」。 */
				if (prefs.state.enabled !== true) {
					try {
						syncPaneBlankRows(null, true);
					} catch {
						/* 忽略 */
					}
					/* 停用后跑的这一支：行标记每拍都清（宿主重渲染会重建行），
					   会话列表立刻回到官方样式；样式表本身**不能删** ——
					   设置页可能正开着，删了就会闪一帧白板，重新启用也得等下一拍。 */
					clearHostMarks();
					if (prefs.state.showSettings === true || document.querySelector(".dsv-settings") !== null) {
						if (document.getElementById(STYLE_ID) === null) installStyles();
						return;
					}
					/* 真的离开设置页了：连根上的 --dsv-* 变量一起清掉。 */
					clearLineVars();
					return;
				}
				try {
					/* 颜色变量也每拍补一次：禁用→启用后，applyLineVars 的 prefs 订阅可能
					   随旧 context 一起没了；只靠订阅就会出现"分栏回来了，竖条/标签颜色却是灰的"。
					   这个 tick 挂在 globalThis 上，能活过 context dispose，补变量最可靠。 */
					if (document.documentElement.style.getPropertyValue("--dsv-line") === "" || prefs.rev !== lastLineRev) {
						applyLineVars();
					}
					const state = window.__dsvState ?? readState();
					syncPaneBlankRows(state);
					paintSidebarRows(state);
				} catch {
					/* 忽略 */
				}
			};
			/* 心跳：处理「状态自己变了」（焦点栏换标签、切栏等），这类变化不伴随 DOM 结构变动。
			   全局只留一个：apply() 每执行一次就会新建一条 interval，热更新/重载后旧的那条
			   没人清 —— 两条心跳各按各的 prefs 做「删样式 / 补样式」，页面就会来回闪。 */
			if (globalThis.__dsvMarksTimer !== void 0) {
				try {
					clearInterval(globalThis.__dsvMarksTimer);
				} catch {
					/* 忽略 */
				}
			}
			globalThis.__dsvMarksTimer = setInterval(tick, 700);
			/* 宿主每次重渲染会话列表都会把行换回原生形态（空白会话 = 置顶槽位）。
			   只靠 700ms 轮询补投影，中间那一拍用户能看到行在置顶之前闪一下。
			   订阅列表，让补投影和宿主的这次更新落在同一个任务里。 */
			if (globalThis.__dsvMarksUnsub !== void 0) {
				try {
					globalThis.__dsvMarksUnsub();
				} catch {
					/* 忽略 */
				}
			}
			globalThis.__dsvMarksUnsub = void 0;
			try {
				const sessions = resolveSessions();
				if (sessions?.list !== void 0 && typeof sessions.list.subscribe === "function") {
					globalThis.__dsvMarksUnsub = sessions.list.subscribe(() => {
						if (prefs.state.enabled !== true) return;
						try {
							syncPaneBlankRows(window.__dsvState ?? readState());
						} catch {
							/* 忽略 */
						}
					});
				}
			} catch {
				/* 拿不到列表订阅就退回轮询 */
			}
			/* 即时：宿主重渲染侧栏、行节点被重建时，新节点上没有标记 ——
			   在同一个微任务里补，用户看不到裸形态那一帧。
			   只观察 childList（节点增删）；**不观察 attributes**：
			   我们自己在 paintSidebarRows 里写 data-dsv-row，观察它会造成自触发。 */
			const attach = () => {
				const tree = document.querySelector('[data-slot="sidebar"]');
				if (tree === null || typeof MutationObserver !== "function") return false;
				const observer = new MutationObserver(() => {
					if (scheduled) return;
					scheduled = true;
					queueMicrotask(tick);
				});
				observer.observe(tree, { childList: true, subtree: true });
				return true;
			};
			if (!attach()) {
				/* 侧栏可能还没挂载，稍后重试几次。 */
				let tries = 0;
				const retry = setInterval(() => {
					if (attach() || ++tries > 40) clearInterval(retry);
				}, 500);
			}
		}

		/**
		 * 全局看门狗：不依赖 ctx 生命周期。
		 *
		 * 宿主在插件管理里禁用插件时，可能直接把客户端上下文 dispose 掉 —— ctx.effect 的
		 * 清理函数跑没跑、什么时候跑，都不由我们控制。这个定时器挂在 globalThis 上，
		 * 上下文被拆掉之后仍然活着；只要宿主半身答 enabled:false（或路由整个消失），
		 * 就调用 __dsvPurge 把页面痕迹清掉。清完自停，避免重复打扰。
		 */
		function startHostWatchdog() {
			try {
				if (globalThis.__dsvHostWatchdog !== void 0) {
					clearInterval(globalThis.__dsvHostWatchdog);
					globalThis.__dsvHostWatchdog = void 0;
				}
			} catch {
				/* 忽略 */
			}
			let everSeen = false;
			let misses = 0;
			/* armed：本轮"启用"还没处理过禁用信号。清完场就置 false，避免每 2.5s 重复清；
			   一旦宿主重新答 enabled:true，再重新上膛，下一轮禁用还能再清。 */
			let armed = true;
			const tick = () => {
				let request = null;
				try {
					request = fetch(`${SELF_STATUS_URL}?wd=${Date.now()}`, { cache: "no-store" });
				} catch {
					return;
				}
				if (request === null || typeof request.then !== "function") return;
				request
					.then((response) => (response.ok === true ? response.json() : null))
					.then((data) => {
						if (data !== null && typeof data === "object" && data.enabled === false) {
							if (armed === true) {
								armed = false;
								try {
									if (typeof globalThis.__dsvPurge === "function") globalThis.__dsvPurge();
								} catch {
									/* 忽略 */
								}
							}
							return;
						}
						if (data !== null && typeof data === "object" && typeof data.version === "string") {
							everSeen = true;
							misses = 0;
							armed = true;
							/* 宿主上下文被拆掉时，liveness probe 已经没了；看门狗还能看到
							   "重新启用了"，顺手调一次 revive，尽量原地把界面装回来。 */
							if (hostPurged === true) {
								try {
									if (typeof globalThis.__dsvRevive === "function") globalThis.__dsvRevive();
								} catch {
									/* 忽略 */
								}
							}
							return;
						}
						throw new Error("watchdog: no version");
					})
					.catch(() => {
						if (everSeen !== true) return;
						misses += 1;
						if (misses < 2) return;
						if (armed === false) return;
						armed = false;
						try {
							if (typeof globalThis.__dsvPurge === "function") globalThis.__dsvPurge();
						} catch {
							/* 忽略 */
						}
					});
			};
			globalThis.__dsvHostWatchdog = setInterval(tick, 2500);
			tick();
		}

		function useSidebarRowMarks(state, sessions, bumpStatus) {
			/* 运行中状态来自宿主 session 列表的 row.running。
			   ⚠️ 必须在 compute 里**每次现读 getSnapshot**，不能依赖 useSessionList 的订阅：
			   实测宿主的 list.update / list.set 都不触发 subscribe 回调（2026-11-07 验证），
			   靠订阅会漏掉 running 变化 → 绿点不出现。700ms 轮询读快照最稳。 */
			const runningIdsRef = react.useRef(new Set());
			react.useEffect(() => {
				const compute = () => {
					/* 已判定禁用：别再往宿主行上补任何标记。 */
					if (hostPurged === true) return;
					/* 先把「还开着的新会话」补进侧栏列表：焦点栏一换，宿主就会
					   把另一栏那个空白会话过滤掉，这一步在每次重算时都补回来。 */
					try {
						syncPaneBlankRows(state);
					} catch {
						/* 忽略 */
					}
					/* 本轮是否改动了 statusStore —— 改了就要通知 React 重渲染。 */
					let changed = false;
					const runningIds = (() => {
						const set = new Set();
						try {
							const snap = sessions?.list?.getSnapshot?.();
							for (const row of sessionRows(snap)) {
								if (row?.running === true && typeof row.id === "string") set.add(row.id);
							}
						} catch {
							/* 拿不到就当没有运行中的会话 */
						}
						runningIdsRef.current = set;
						return set;
					})();
					const focusPane = state.panes.find((pane) => pane.id === state.focusPaneId) ?? state.panes[0];
					const focusTab = focusPane === void 0 ? void 0 : focusPane.tabs.find((tab) => tab.id === focusPane.activeTabId) ?? focusPane.tabs[0];
					const focusSession = focusTab?.sessionId ?? null;
					/* 用户在看着这个会话 → 让宿主把它的「完成未读」绿点清掉。
					   不能伪造 mainView（会和宿主 blank 会话抢 mainSessionId，
					   导致侧栏"新会话"行忽有忽无），直接清那个 Set 最干净。 */
					if (typeof focusSession === "string") clearHostUnread(focusSession);
					const openSessions = new Set();
					const shownSessions = new Set();
					for (const pane of state.panes) {
						for (const tab of pane.tabs) {
							if (typeof tab.sessionId === "string") openSessions.add(tab.sessionId);
						}
						/* 「显示中」= 这一栏当前激活的标签；其余打开的标签算「打开但未显示」。 */
						const activeTab = pane.tabs.find((tab) => tab.id === pane.activeTabId) ?? pane.tabs[0];
						if (activeTab !== void 0 && typeof activeTab.sessionId === "string") shownSessions.add(activeTab.sessionId);
					}
					/* 记录本轮 running 集合，供标签页的状态点判断使用。 */
					prevRunning.ids = new Set(runningIds);
					/* 宿主状态点（done/warning/error/idle）可能随时变化 —— 它不在 React 数据流里，
					   每轮抓一次签名，变了就 bump 让标签页圆点跟着刷新。 */
					let hostSig = "";
					for (const node of document.querySelectorAll('[data-row-key^="session:"] [data-state]')) {
						const rowEl = node.closest('[data-row-key^="session:"]');
						if (rowEl === null) continue;
						hostSig += `${rowEl.getAttribute("data-row-key")}:${node.getAttribute("data-state")};`;
					}
					if (hostSig !== hostStateSig.value) {
						hostStateSig.value = hostSig;
						changed = true;
					}
					for (const row of document.querySelectorAll('[data-row-key^="session:"]')) {
						const id = (row.getAttribute("data-row-key") ?? "").slice("session:".length);
						/* 会话状态点交给宿主（StateDot：done/warning/error/idle），
						   插件只管"哪个会话在焦点 / 哪个已打开"。 */
						const mark =
							id === ""
								? ""
								: id === focusSession
									? "focus"
									: shownSessions.has(id)
										? "open"
										: openSessions.has(id)
											? "open-hidden"
											: "";
						if (mark === "") {
							if (row.getAttribute("data-dsv-row") !== null) row.removeAttribute("data-dsv-row");
						} else if (row.getAttribute("data-dsv-row") !== mark) {
							row.setAttribute("data-dsv-row", mark);
						}
						applyPulseAttr(row, mark, id);
						paintPaneBlankRow(row, id);
						/* 同时挂上宿主自己的 selected class —— 它本来就有
						   `.sessionRow.selected{background:var(--dsw-alias-interactive-bg-hover)}` 这条规则，
						   只是插件接管 selectPanel 后不再有人加这个 class。用宿主的规则更贴合原生观感。 */
						const hostSelected = row.className.split(/\s+/).some((c) => c.endsWith("_selected"));
						if (mark === "focus" && !hostSelected) {
							const base = row.className.split(/\s+/).find((c) => c.endsWith("_sessionRow"));
							if (base !== void 0) row.classList.add(base.replace(/_sessionRow$/, "_selected"));
						} else if (mark !== "focus" && hostSelected) {
							for (const cls of Array.from(row.classList)) {
								if (cls.endsWith("_selected")) row.classList.remove(cls);
							}
						}
					}
					/* 状态真的变了 → 让 React 重渲染一次，标签圆点才会跟着更新。 */
					if (changed === true && typeof bumpStatus === "function") bumpStatus();
				};
				compute();
				const timer = window.setInterval(compute, 700);
				let observer = null;
				const tree = document.querySelector('[data-slot="sidebar"]');
				if (tree !== null && typeof MutationObserver === "function") {
					observer = new MutationObserver(compute);
					observer.observe(tree, { childList: true, subtree: true });
				}
				return () => {
					window.clearInterval(timer);
					if (observer !== null) observer.disconnect();
					/* ⚠️ 不要在这里抹 data-dsv-row。
					   之前这一行是 for(...) row.removeAttribute("data-dsv-row")：
					   点侧栏「多栏视图」→ main 槽切设置页 → WorkspaceRoot 卸载 →
					   标记被全部抹掉 → 会话列表当场变回官方裸形态，等常驻循环
					   （startSidebarMarks）下一拍才补回来 —— 用户看到「先变官方、
					   再变回来」那一下闪。标记归属权归 apply 层常驻循环。 */
				};
			/* runningIds 现在在 compute 内部现读，不再是外部变量；
			   sessions 变了要重挂（拿到新的 list 引用）。 */
			}, [state, sessions]);
		}

		function usePrefs() {
			return react.useSyncExternalStore(prefs.subscribe, prefs.getSnapshot, prefs.getSnapshot);
		}
		//#endregion

		//#region styles
		const CSS = `
.dsv-root{display:flex;flex-direction:column;width:100%;height:100%;min-width:0;min-height:0;position:relative;overflow:hidden}
/* Every pane carries its own strip, so the strips line up with the columns below
   them while the whole row still sits on the host's 44px toolbar line. */
.dsv-paneheader{display:flex;align-items:center;gap:2px;flex:0 0 auto;height:44px;padding:0 8px;position:fixed;top:0;left:0;width:0;z-index:60;box-sizing:border-box;app-region:drag;-webkit-app-region:drag;/* 只有最右一栏需要给窗口按钮让位（见下面的 :last-child 规则）。以前这里给**每一栏**都扣掉 137px，导致窄栏的标签条只剩几十像素、标签被截断。 */;border-bottom:1px solid var(--dsh-border-color,rgba(128,128,128,.22));overflow:hidden;/* 浮到窗口最顶端那一行（与宿主顶部工具栏同高）：宿主容器会裁溢出，负 margin 抬不上去，fixed 不受祖先 overflow 影响。left/width 由 PaneHeader 里的 ResizeObserver 同步。 */}
/* max-width 给右侧留出固定的可拖窗口区（44px）：
   否则标签一多就把整条占满，那一栏的空白处没有 app-region:drag 的像素，
   用户拖窗口 / 双击最大化就完全失效（栏 0 曾 spacer 宽度为 0）。 */
/* 不横向滚动：滚动条意味着后面的标签被裁掉（圆角/蓝条被切断）。
   标签自己会收缩（min-width:0 + flex-shrink:1），保证全部可见。 */
/* flex:0 1 auto —— 宽度由内容（标签）决定，**不要 flex:1**，
   否则标签少时 strip 会撑满整条，把 + 按钮推到很远的右边。
   max-width 只防极端溢出；精确的可用宽度由 JS 算好写进标签的 width，
   两边各扣一次 44px 会导致「JS 以为能放 92px、CSS 只给 24px」而溢出。 */
.dsv-tabs{display:flex;align-items:center;gap:2px;flex:0 1 auto;min-width:0;overflow:hidden}
.dsv-tabs::-webkit-scrollbar{height:0}
.dsv-paneheader[data-drop="1"]{outline:var(--dsv-drop-w,2px) dashed var(--dsv-drop-a,rgba(167,170,175,.8));outline-offset:calc(-1 * var(--dsv-drop-w,2px))}
.dsv-panes{display:flex;flex-direction:row;flex:1 1 auto;min-width:0;min-height:0;overflow:hidden}
.dsv-pane{display:flex;flex-direction:column;min-width:0;min-height:0;position:relative;overflow:hidden;background:var(--dsh-surface-color,transparent);padding-top:calc(var(--dsv-head-h,45px) - var(--dsv-host-offset,0px))}
/* 拖文件时目标栏的高亮。宿主那个全屏「拖到此处添加」遮罩在多栏下会盖住其它栏、
   让人根本没法选目标栏，所以拖动期间不渲染宿主附件组件，改用这一圈边 + 淡淡底色。 */
.dsv-pane[data-drop-target="1"]{outline:2px solid var(--dsv-drop-a,rgba(167,170,175,.8));outline-offset:-2px}
.dsv-pane[data-drop-target="1"]::after{content:"";position:absolute;inset:0;z-index:4;pointer-events:none;background:var(--dsv-drop-bg,rgba(167,170,175,.06))}
.dsv-pane[data-drop="1"]{outline:var(--dsv-drop-w,2px) dashed var(--dsv-drop-a,rgba(167,170,175,.8));outline-offset:calc(-1 * var(--dsv-drop-w,2px))}
.dsv-pane[data-focus="1"] .dsv-tab[data-active="1"]{background:var(--dsh-surface-raised-color,rgba(128,128,128,.14))}
.dsv-pane[data-drop-side="left"]{box-shadow:inset var(--dsv-drop-w,2px) 0 0 var(--dsv-drop-a,rgba(167,170,175,.8))}
.dsv-pane[data-drop-side="right"]{box-shadow:inset calc(-1 * var(--dsv-drop-w,2px)) 0 0 var(--dsv-drop-a,rgba(167,170,175,.8))}
/* 拖动悬停预览：松手前就告诉用户会发生什么 */
.dsv-droppreview{position:absolute;top:0;bottom:0;z-index:6;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;width:50%;background:var(--dsv-drop-preview-bg,rgba(167,170,175,.12));outline:var(--dsv-drop-w,2px) dashed var(--dsv-drop-a,rgba(167,170,175,.8));outline-offset:calc(-1 * var(--dsv-drop-w,2px))}
.dsv-droppreview[data-side="left"]{left:0}
.dsv-droppreview[data-side="right"]{right:0}
.dsv-droppreview-mini{display:flex;align-items:center;gap:6px;padding:8px 10px;border-radius:8px;background:var(--dsh-surface-raised-color,rgba(20,20,24,.82));box-shadow:0 2px 10px rgba(0,0,0,.35)}
.dsv-droppreview-mini span{display:block;height:22px;border-radius:3px;opacity:.45;background:var(--dsh-border-strong-color,rgba(255,255,255,.5))}
.dsv-droppreview-mini span[data-new="1"]{opacity:1;background:var(--dsv-drop-c,#a7aaaf)}
.dsv-droppreview-label{font-size:11px;font-weight:600;padding:5px 10px;border-radius:999px;background:var(--dsh-surface-raised-color,rgba(18,18,22,.92));color:var(--dsh-text-strong-color,#e8eefc);box-shadow:0 2px 10px rgba(0,0,0,.4)}
.dsv-tab[data-ghost="1"]{pointer-events:none;opacity:.85;border:var(--dsv-drop-w,2px) dashed var(--dsv-drop-a,rgba(167,170,175,.8));background:var(--dsv-drop-ghost-bg,rgba(167,170,175,.16))}
.dsv-divider[data-preview="1"]::after{content:"松手：插到这一栏的位置";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);white-space:nowrap;padding:4px 8px;border-radius:6px;font-size:11px;font-weight:600;background:var(--dsh-surface-raised-color,rgba(20,20,24,.9));color:var(--dsh-text-strong-color,#e8eefc);box-shadow:0 2px 10px rgba(0,0,0,.4);pointer-events:none;z-index:7}
/* 视图切换条：宽窄由容器决定，窄了就靠 JS 收进「…」，这里只管排版。 */
.dsv-slotitem{display:inline-flex;align-items:center;min-width:0;flex:0 0 auto}
/* overflow 必须是 visible：宿主的「更多操作」菜单（@deepseek-ai/dsh-session-log-export）
   用的是**内联**弹层（Menu 未传 portal），绝对定位挂在按钮下方；原来的
   overflow:hidden 会把弹层整块裁掉，表现为「点了没反应 / 只剩一个更多操作」。
   按钮本身已经由 CollapsedActions 收进「…」保证不溢出，所以放开裁切不会串栏。
   z-index 抬到 30：宿主 composerSeat 在 active 阶段是 z-index:9，不抬会被它盖住。 */
.dsv-hostbar{flex:0 0 auto;display:flex;align-items:center;gap:8px;min-width:0;min-height:32px;padding:0 10px;position:relative;z-index:30;overflow:visible}
/* 不再强制占位：宿主 lineage 槽当前渲不出内容，写死 64px 就变成一片空白。 */
.dsv-hostbar-left{display:flex;align-items:center;gap:6px;min-width:0;overflow:hidden;flex:0 1 auto}
.dsv-hostbar-right{display:flex;align-items:center;gap:6px;margin-left:auto;flex:0 0 auto}
.dsv-hostbar .dsv-slotrow{display:flex;align-items:center;gap:6px;min-width:0}
/* 会话标题：宿主 lineage 槽渲染不出内容时的兜底（也是正常时期的唯一标题来源）。 */
.dsv-hostbar-title{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;max-width:260px;opacity:.95}
.dsv-hostbar [data-slot-place="corner"]{margin-left:2px}
/* 「更多操作」按钮（contextMenu.button 工厂画的）：对齐宿主自己的 headerMenuButton ——
   宿主那条规则是 width:28px / padding:0 / 15px 图标 / color:label-secondary。
   不写这段的话它会套用 .dsv-btn 的 20px 高、opacity:.6、font-size:14，看起来比
   宿主原版小一圈、也更灰。这里只覆盖尺寸与颜色，不动 .dsv-btn 的交互属性
   （app-region:no-drag 等仍需保留，否则窗口拖动区会把它吃掉）。 */
.dsv-hostbar .dsv-hostbar-menu{width:28px;height:28px;padding:0;opacity:1;font-size:15px;color:var(--dsw-alias-label-secondary,inherit);border-radius:6px}
.dsv-hostbar .dsv-hostbar-menu svg{width:15px;height:15px}
.dsv-hostbar .dsv-hostbar-menu:hover{background:var(--dsh-hover-bg,rgba(128,128,128,.16))}
/* ⚠️ 右栏开关常驻：**绝对定位到本栏右上角**，脱离 flex 流。
   原因（2026-11-08 实测）：右侧按钮组是 flex:0 0 auto，不会压缩；
   某个栏窄下来时它的内容宽度可以超过整条 hostbar（实测 pane 宽 407，
   右侧组要 428），最后那个「打开右侧边栏」被推到栏外，被
   .dsv-paneheader 的 overflow:hidden 裁掉 —— 用户看到的就是「右分栏的
   侧边栏按钮没有显示」。官方原版无论怎么缩这个按钮都在，次要按钮才折叠。
   绝对定位后它永远贴着本栏右边缘，不受右侧组总宽影响。 */
/* 右栏开关**回到正常流**，靠 order:99 排在最后。
   之前用 position:absolute;right:10px 是为了「窄栏时不被裁」，实测反而更糟：
   它的包含块被算成 287px 宽，按钮跑到「更多操作」左边、三个按钮叠在一起
   （用户实测 2026-11-08）。回到流内 + order 最后，位置永远在按钮组最右边，
   不会和其它按钮重叠；空间不够时由 .dsv-hostbar-right 自己裁内部内容，
   这一颗始终完整。 */
.dsv-hostbar [data-slot-place="corner"]{flex:0 0 auto;order:99;margin:0 0 0 8px;z-index:2}
/* 右侧按钮组：给角落那个常驻按钮让出位置，超出部分自己裁掉，
   不要溢出到相邻栏上（溢出会画到隔壁栏里，看起来像串栏）。 */
/* Corner 是绝对定位、包含块是 .dsv-hostbar，所以这里的 overflow 裁不到它。 */
/* 按钮组限宽：窄栏时不再无限往外长，超出的按钮裁掉，
   同时被收进「更多」菜单（见 CollapsedActions）—— 功能不丢。
   用户口径 2026-11-08：选方案 B「窄栏时次要按钮收进更多菜单」。 */
.dsv-hostbar-right{flex:0 0 auto;min-width:0;overflow:visible}
/* 视图切换条放进 hostbar 后：占中间剩余空间，一行放不下时整块换到第二行。
   min-width 是「最小间隔」的保障 —— 再窄也不让它和标题/按钮贴脸。 */
/* 视图切换条在宿主会话头这一行里：
   顺序是 标题区 → 切换条 → 按钮区，按钮区 flex:0 0 auto 永不被压；
   空间不够时先压切换条（放不下的标签自动收进「…」菜单，见 ViewBar 的 fitCount），
   再压标题区。这样「标准模式 / 子智能体 / 右栏按钮」永远在原位，
   不会像 flex-wrap 那样被挤到第二行去。 */
/* flex:1 1 auto = 吃掉「标题」和「按钮组」之间**全部剩余空间**。
   原来写 0 1 auto（只缩不长），结果它只拿到 min-width 那点宽度，
   左边一大片空白、标签全被挤进「⋯」（用户实测「根本没靠左排列，明明有空间」）。 */
/* 一行模式下切换条拿**完整宽度**、不压缩：能走到这里说明 inline 判据已经
   确认「标题 + 切换条完整 + 按钮组最小宽」都放得下，所以它不该再被挤。
   压缩它 = 明明有空间却提前折叠标签（用户反复指出的那个问题）。 */
.dsv-hostbar .dsv-viewbar{flex:0 0 auto;padding:0 4px;border:0;min-height:0;background:transparent}
.dsv-viewbar{flex:0 0 auto;display:flex;align-items:center;min-width:0;position:relative;padding:0 10px;background:transparent}
.dsv-viewbar[data-placement="top"]{border-bottom:.5px solid var(--dsw-alias-border-l3,transparent);min-height:32px}
.dsv-viewbar[data-placement="bottom"]{border-top:.5px solid var(--dsw-alias-border-l3,transparent);min-height:32px}
.dsv-viewtabs{display:flex;align-items:center;gap:14px;min-width:0;flex:1 1 auto;overflow:hidden;position:relative}
.dsv-vtab{flex:0 0 auto;background:0 0;border:none;cursor:pointer;color:var(--dsw-alias-label-tertiary,#9aa0a6);font-size:13px;font-weight:500;line-height:16px;padding:6px 0;position:relative;white-space:nowrap;font-family:inherit}
.dsv-vtab:hover{color:var(--dsw-alias-label-secondary,#c2c7cc)}
.dsv-vtab[data-active="1"]{color:var(--dsw-alias-state-business-primary,#4a8cf7)}
.dsv-vtab[data-active="1"]::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;border-radius:2px;background:var(--dsw-alias-state-business-primary,#4a8cf7)}
.dsv-vmore{flex:0 0 auto;width:26px;height:22px;display:flex;align-items:center;justify-content:center;background:0 0;border:none;border-radius:4px;cursor:pointer;color:var(--dsw-alias-label-secondary,#9aa0a6);font-size:14px;line-height:1;margin-left:14px}
.dsv-vmore:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.06))}
.dsv-vmore[data-active="1"]{color:var(--dsw-alias-state-business-primary,#4a8cf7)}
.dsv-vmenu{position:absolute;z-index:40;min-width:180px;max-width:280px;padding:6px;border-radius:8px;background:var(--dsw-alias-bg-elevated,#242528);border:1px solid var(--dsw-alias-border-l3,rgba(255,255,255,.1));box-shadow:0 8px 24px rgba(0,0,0,.4)}
.dsv-viewbar[data-placement="top"] .dsv-vmenu{top:100%;left:10px}
.dsv-viewbar[data-placement="bottom"] .dsv-vmenu{bottom:100%;left:10px}
.dsv-vmenu-head{font-size:11px;opacity:.55;padding:4px 8px 6px}
.dsv-vmenu-item{display:flex;align-items:center;gap:6px;width:100%;background:0 0;border:none;border-radius:6px;cursor:pointer;color:var(--dsw-alias-label-primary,#e8e8e8);font-size:13px;padding:7px 8px;text-align:left;font-family:inherit}
.dsv-vmenu-item:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.06))}
.dsv-vmenu-item[data-active="1"]{color:var(--dsw-alias-state-business-primary,#4a8cf7)}
.dsv-vmenu-check{width:12px;flex:0 0 auto;font-size:11px}
.dsv-vmenu-label{flex:1 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsv-viewempty{font-size:12px;opacity:.5}

.dsv-placement{min-width:56px;justify-content:center}
.dsv-viewlist{display:flex;flex-direction:column;gap:2px;margin-top:4px}
.dsv-viewlist-empty{font-size:12px;opacity:.5;padding:8px 2px}
.dsv-viewrow{display:flex;align-items:center;gap:10px;padding:7px 6px;border-radius:8px}
.dsv-viewrow:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.04))}
.dsv-viewrow[data-hidden="1"]{opacity:.5}
.dsv-viewcheck{flex:0 0 auto;width:16px;height:16px;border-radius:4px;border:1.5px solid var(--dsw-alias-label-tertiary,#8b8b90);background:0 0;cursor:pointer;position:relative;padding:0}
.dsv-viewcheck[data-on="1"]{border-color:var(--dsw-alias-state-business-primary,#4a8cf7);background:var(--dsw-alias-state-business-primary,#4a8cf7)}
.dsv-viewcheck[data-on="1"]::after{content:"";position:absolute;left:4px;top:1px;width:5px;height:9px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.dsv-viewname{flex:0 0 auto;font-size:13px;color:var(--dsw-alias-label-primary,#e8e8e8)}
.dsv-viewid{flex:1 1 auto;min-width:0;font-size:11px;opacity:.45;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,monospace}
.dsv-viewmove{flex:0 0 auto;display:flex;gap:2px}
.dsv-viewarrow{width:26px;height:26px;border-radius:7px;border:1px solid var(--dsw-alias-border-l3,rgba(255,255,255,.16));background:rgba(255,255,255,.02);color:var(--dsw-alias-label-secondary,#c2c7cc);cursor:pointer;font-size:13px;line-height:1;padding:0;transition:background-color .12s ease,border-color .12s ease}
.dsv-viewarrow:hover:enabled{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08))}
.dsv-viewarrow:disabled{opacity:.25;cursor:default}
.dsv-linkbtn{align-self:flex-start;background:0 0;border:none;color:var(--dsw-alias-state-business-primary,#4a8cf7);cursor:pointer;font-size:12px;padding:8px 2px;font-family:inherit}
.dsv-linkbtn:hover{text-decoration:underline}

.dsv-statusbar{display:flex;align-items:center;justify-content:center;gap:16px;flex:0 0 auto;height:30px;padding:0 12px;font-size:11px;line-height:1;border-top:1px solid var(--dsh-border-color,rgba(128,128,128,.18));white-space:nowrap;overflow:hidden}
.dsv-statusbar .dsv-stat{display:flex;align-items:center;gap:4px;flex:0 0 auto;position:relative;opacity:.7}
.dsv-statusbar .dsv-stat + .dsv-stat::before{content:"·";position:absolute;left:-10px;opacity:.45}
.dsv-statusbar .dsv-stat-label{opacity:.6}
/* 会话名靠最左；统计行整体居中（用户口径 2026-11-07） */
/* ⚠️ flex:0 0 auto —— 统计容器**不许收缩**。
   视图条放到底栏左侧后（prefs.viewBarPlacement = "bottom"），底栏是 space-between：
   左视图条、右统计。统计容器原来写 flex:0 1 auto（可收缩），于是它被压到几十像素，
   里面的宿主行跟着 ellipsis，最后只剩个尾数（用户实测 2026-11-08：底栏右边一小块还带省略号，
   中间 750px 空白）。不收缩 + 宿主行按内容宽（见 .dsv-dockhost > *）才显示得完整。 */
.dsv-statusbar .dsv-statgroup{display:flex;align-items:center;justify-content:center;gap:16px;min-width:0;flex:0 0 auto;max-width:100%}
/* 视图切换条在「底部」时：切换条占底栏左侧，统计信息整体靠右（space-between）。
   在「顶部」时保持原样：统计信息居中。 */
.dsv-statusbar[data-vb="bottom"]{justify-content:space-between}
.dsv-statusbar .dsv-vb-left{display:flex;align-items:center;min-width:0;flex:0 1 60%;max-width:60%;overflow:hidden;margin-right:12px}
/* flex:1 1 auto + width:100% 是必须的：.dsv-viewbar 自己会根据容器宽度决定
   放得下几个标签，如果它的宽度又由标签撑开，就形成循环依赖 → 永远收敛到 1 个。 */
.dsv-statusbar .dsv-vb-left .dsv-viewbar{min-height:0;height:100%;padding:0;border:0;background:transparent;flex:1 1 auto;width:100%;min-width:0}
/* 间隔用宿主默认的 14px：2px 时几个中文标签会连成一片（用户实测「间隔太小」）。 */
.dsv-statusbar .dsv-vb-left .dsv-viewtabs{gap:14px}
/* 标签高度必须让出底栏的 padding：原来 22px + padding:6px 会顶出 30px 的底栏，
   看起来就是「文字溢出了」。这里 padding 归零、line-height 吃掉整个底栏高度。 */
.dsv-statusbar .dsv-vb-left .dsv-vtab{height:30px;line-height:30px;padding:0}

/* 宿主原生统计行（可点击的费用明细 / 上下文占用等）整行搬进来，保留它的按钮与事件 */
.dsv-dockhost{display:flex;align-items:center;justify-content:center;gap:16px;min-width:0;overflow:hidden}
/* 宿主那一行按**内容宽**排版，且不许被 max-width:100% 收缩。
   宿主行自己是 flex + space-between（左统计、右上下文%），宽度一旦由父级 auto 宽度决定，
   max-width:100% 就形成循环，浏览器收到 min-content，于是每段各自 ellipsis。
   width:max-content + max-width:none 把这个循环打断。 */
.dsv-dockhost > *{flex:0 0 auto;min-width:0;max-width:none;width:max-content}
/* 宿主原生会话头（标题+模式/费用/子智能体 chips+对话·轨迹·上下文 标签页）逐栏渲染 */
.dsv-sessionhead{flex:0 0 auto;min-width:0;overflow:hidden}
/* 非焦点栏整体压暗一档：一眼能看出焦点在哪一栏，但仍然可读 */
.dsv-pane[data-focus="0"] .dsv-body{opacity:.62}
.dsv-pane[data-focus="0"] .dsv-paneheader{opacity:1}
.dsv-dot{width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.35;flex:0 0 auto}
/* 标签页状态点：**直接沿用宿主 StateDot 的四态配色**，与侧栏完全同色同义。
   done=已完成(绿) / warning=等待回答(橙) / error=出错(红) / idle=空闲(灰) */
.dsv-dot[data-run="done"]{background-color:#22c55e!important;background-image:none;opacity:1}
.dsv-dot[data-run="warning"]{background-color:#f59e0b!important;background-image:none;opacity:1;animation:dsv-pulse 1.2s ease-in-out infinite}
.dsv-dot[data-run="error"]{background-color:#ef4444!important;background-image:none;opacity:1}
.dsv-dot[data-run="idle"]{background-color:#8b8b90!important;background-image:none;opacity:.85}
/* flex-shrink:1 + min-width：标签多了就一起变窄（文字省略），**不要**让它们溢出被硬裁 ——
   硬裁会把标签右侧圆角和底部蓝条一起切掉，看起来就是「蓝条断了一截」。 */
.dsv-tab{display:flex;align-items:center;gap:3px;flex:0 0 auto;min-width:0;box-sizing:border-box;app-region:no-drag;-webkit-app-region:no-drag;padding:4px 5px 4px 8px;border-radius:6px;font-size:12.5px;line-height:1.4;cursor:pointer;color:inherit;opacity:.62;border:1px solid transparent;white-space:nowrap;overflow:hidden}
.dsv-caret{flex:0 0 auto;width:2px;align-self:stretch;margin:4px 1px;border-radius:1px;background:var(--dsv-misc-c,#a7aaaf);opacity:var(--dsv-misc-caret,.45);pointer-events:none}
.dsv-tab:hover{opacity:.9;background:var(--dsh-surface-raised-color,rgba(128,128,128,.1))}
/* 激活标签的底色/描边：每栏自己的"当前标签"都有，但**蓝条只给焦点栏**——
   否则分三栏就有三条蓝条同时亮，分不清哪个是真正的焦点。 */
.dsv-tab[data-active="1"]{opacity:1;background:var(--dsh-surface-raised-color,rgba(128,128,128,.14));border-color:var(--dsh-border-color,rgba(128,128,128,.28))}
/* 非焦点栏的标签压暗：**只压「文字 + 运行圆点」，不压整个标签**。
   opacity 会连带子元素 —— 压整条标签会把 × 按钮一起压暗（0.6 × 0.55 = 0.33），
   按钮看起来像被禁用，这是之前"体验差"的根因。
   现在：文字 0.60 / 0.36，按钮保持自己的 0.55 / 0.60。
   数值来源：Downloads/DSH标签外观数值-可改.xlsx（用户自定）。 */
/* 容器 opacity 归 1：全局 .dsv-tab 有 opacity:.62，若不归零会再乘一次
   （0.62 × 0.36 = 0.22，比目标暗一倍）。 */
.dsv-pane[data-focus="0"] .dsv-tab{opacity:1}
.dsv-pane[data-focus="0"] .dsv-tab > .dsv-tab-label{opacity:.30}
/* 状态圆点（running/unread）**不受非焦点压暗影响** —— 它是跨栏的提醒信号，
   压暗就看不见了（用户实测："未读圆怎么那么暗"）。 */
.dsv-pane[data-focus="0"] .dsv-tab > .dsv-dot[data-run]{opacity:1}
/* 非焦点栏的激活标签也带一条焦点线 —— 让「这一栏有活动标签」一眼可见；
   颜色按线色的 30% 绘制，不跟焦点栏抢注意力。焦点栏那条是 75%（2026-11-09 调暗，
   原来写死亮蓝 100%/40%）。 */
.dsv-pane[data-focus="0"] .dsv-tab[data-active="1"]{background:var(--dsh-surface-raised-color,rgba(128,128,128,.1));border-color:transparent;box-shadow:inset 0 calc(-1 * var(--dsv-tab-w,2px)) 0 var(--dsv-tab-idle,rgba(167,170,175,.3))}
.dsv-pane[data-focus="0"] .dsv-tab[data-active="1"] > .dsv-tab-label{opacity:.46}
.dsv-pane[data-focus="0"] .dsv-tab[data-active="1"] > .dsv-dot[data-run]{opacity:1}
/* ── 第三态：焦点所在但未激活（非焦点栏 + 鼠标悬停）───────────────
   与另两态都不同：文字比非焦点亮（.86）、蓝条半亮（72%）、
   再加一圈主色细描边，暗示「点这里焦点就过来」。 */
/* ⚠️ 悬停态用 CSS :hover，不要用 JS 的 pointerenter/pointerleave。
   React 的 enter/leave 是 pointerover/pointerout 合成的：光标下那个元素被宿主内容重渲染替换掉时，
   浏览器发 pointerout(relatedTarget=null)，React 当成「离开整栏」→ hovered=false → 重渲染 → 元素挂回
   → pointerover → hovered=true …… 结果是光标在会话正文里上下移动时整栏跟着闪（2026-11-09 实测）。
   :hover 由浏览器按最终命中的元素计算，元素怎么换都不影响，也不会引起重渲染。 */
.dsv-pane[data-focus="0"]:hover .dsv-tab[data-active="1"]{background:var(--dsv-tab-hover-bg,rgba(167,170,175,.08));border-color:var(--dsv-tab-hover-border,rgba(167,170,175,.22));box-shadow:inset 0 calc(-1 * var(--dsv-tab-w,2px)) 0 var(--dsv-tab-hover,rgba(167,170,175,.45))}
.dsv-pane[data-focus="0"]:hover .dsv-tab[data-active="1"] > .dsv-tab-label{opacity:.70}
.dsv-pane[data-focus="0"]:hover .dsv-tab[data-active="1"] > .dsv-dot[data-run]{opacity:1}
.dsv-pane[data-focus="0"]:hover .dsv-body{opacity:.72}
/* ── 侧栏会话行标记 ──────────────────────────────────────────────
   插件接管后宿主不再标记选中行（实测全 aria-selected=false），
   这里用自算的 data-dsv-row 恢复区分：
     focus = 焦点栏当前会话（主色左边条 + 主色淡底 + 文字全亮）
     open  = 其它栏已打开的会话（左侧细线 + 轻微底色 + 文字略淡） */
/* 焦点会话：线色左条 3px（75%）+ 15% 线色底 + 文字加粗（500）
   ⚠️ 用背景渐变画左条，不用 inset box-shadow：宿主这一行有 2.67px 的透明左边框，
   inset 阴影从 padding box 起画，会在最左边留一道 2.67px 的"底板缝"（2026-11-09 用户指出）。
   背景渐变默认按 border-box 绘制，能盖住边框区域，左条才是齐边的。 */
/* 兜底规则已删除：.dsv-root 不存在不等于被禁用（打开插件管理页/设置页时工作区本来就会卸载）。禁用后的清理由客户端存活探测负责。 */
[data-row-key^="session:"][data-dsv-row="focus"]{background-clip:border-box!important;background-origin:border-box!important;background-color:var(--dsv-row-focus-bg,rgba(167,170,175,.15))!important;background-image:none!important;background-image:linear-gradient(to right,var(--dsv-row-focus-a,rgba(167,170,175,.75)) 0,var(--dsv-row-focus-a,rgba(167,170,175,.75)) var(--dsv-row-w-focus,3px),transparent var(--dsv-row-w-focus,3px))!important;box-shadow:none!important;font-weight:var(--dsv-row-fw,400)}
[data-row-key^="session:"][data-dsv-row="focus"] *{color:inherit}
/* 已打开但未激活：与焦点行**同一条线色，只靠浓度区分**（2026-11-09 起颜色统一由外观设置驱动）：
   焦点 = 3px 75% 左条 + 15% 底；已打开 = 2px 52% 左条 + 6% 底；未打开 = 无色。
   浓度压得很低，不抢注意力。 */
[data-row-key^="session:"][data-dsv-row="open"]{background-clip:border-box!important;background-origin:border-box!important;background-color:var(--dsv-row-open-bg,rgba(167,170,175,.06))!important;background-image:none!important;background-image:linear-gradient(to right,var(--dsv-row-open-a,rgba(167,170,175,.52)) 0,var(--dsv-row-open-a,rgba(167,170,175,.52)) var(--dsv-row-w-open,2px),transparent var(--dsv-row-w-open,2px))!important;box-shadow:none!important;font-weight:400}
/* 已打开的会话行只换底色 + 左竖线，**不压文字透明度**：
   以前这里写 *{opacity:.70}，把行内的悬浮操作按钮也一起压暗了，按钮根本看不见。 */
/* 已打开但**没有显示**（在标签里、不是当前激活标签）：与「打开显示」同一套底色/文字，
   只是默认不画左竖线 —— 一眼能分出"这个开过但没在屏幕上"。 */
[data-row-key^="session:"][data-dsv-row="open-hidden"]{background-clip:border-box!important;background-origin:border-box!important;background-color:var(--dsv-row-open-bg,rgba(167,170,175,.06))!important;background-image:none!important;box-shadow:none!important;font-weight:400}
/* 新会话投影行：外观与原生「新会话」行一致 —— 不显示行尾时间 / 悬浮操作。 */
[data-row-key^="session:"][data-dsv-pane-blank="1"] [class*="_rowResting"],
[data-row-key^="session:"][data-dsv-pane-blank="1"] [class*="_rowActions"]{display:none!important}
/* 未打开的会话行（也就是绝大多数普通行）：**一点都不要动**。
   以前这里是 [data-row-key^="session:"]:not([data-dsv-row]) *{opacity:.50}，
   等于给所有普通行盖了一层蒙版 —— 置顶的行看不见、鼠标悬浮出来的操作按钮也看不见。
   现在只有 data-dsv-row="focus"/"open"/"open-hidden" 的行有特殊样式。 */
/* ── 运行中呼吸（2026-11-09 用户要求）──────────────────────────
   数据源：宿主 session.list 里的 row.running（官方状态，不猜）。
   呼吸的是**整行底色（底板）**；左竖线、文字、官方状态圆圈全部不动。
   目标范围与节奏都由设置页控制：默认只给「已打开但未激活」的会话呼吸。 */
@property --dsv-pv-c{syntax:'<color>';inherits:false;initial-value:rgba(0,0,0,0)}
@keyframes dsv-breathe-active{0%,100%{--dsv-pv-c:var(--dsv-pv-active-lo)}50%{--dsv-pv-c:var(--dsv-pv-active-hi)}}
@keyframes dsv-breathe-open{0%,100%{--dsv-pv-c:var(--dsv-pv-openShown-lo)}50%{--dsv-pv-c:var(--dsv-pv-openShown-hi)}}
@keyframes dsv-breathe-hidden{0%,100%{--dsv-pv-c:var(--dsv-pv-openHidden-lo)}50%{--dsv-pv-c:var(--dsv-pv-openHidden-hi)}}
@keyframes dsv-breathe-un{0%,100%{--dsv-pv-c:var(--dsv-pv-unopened-lo)}50%{--dsv-pv-c:var(--dsv-pv-unopened-hi)}}
/* 真实列表的呼吸（2026-11-23 重写）：直接动画行自己的 background-color（--dsv-pv-c 是注册过的 <color>），
   不再挂伪元素 —— 伪元素是"另一块形状"，圆角处必然露缝。只有被标成 pulse 的少数行在动，
   重绘范围可控；设置页的预览（.dsv-pv-row）用同一套变量。 */
[data-row-key^="session:"][data-dsv-pulse="1"]{position:relative;background-color:var(--dsv-pv-c,rgba(0,0,0,0))!important;animation:dsv-breathe-pulse var(--dsv-pv-dur,3s) ease-in-out infinite}
@keyframes dsv-breathe-pulse{0%,100%{--dsv-pv-c:var(--dsv-pv-lo,rgba(0,0,0,0))}50%{--dsv-pv-c:var(--dsv-pv-hi,rgba(0,0,0,0))}}
[data-row-key^="session:"][data-dsv-pulse="1"][data-dsv-row="focus"]{--dsv-pv-lo:var(--dsv-pv-active-lo);--dsv-pv-hi:var(--dsv-pv-active-hi);--dsv-pv-dur:var(--dsv-pv-active-dur,3s)}
[data-row-key^="session:"][data-dsv-pulse="1"][data-dsv-row="open"]{--dsv-pv-lo:var(--dsv-pv-openShown-lo);--dsv-pv-hi:var(--dsv-pv-openShown-hi);--dsv-pv-dur:var(--dsv-pv-openShown-dur,3s)}
[data-row-key^="session:"][data-dsv-pulse="1"][data-dsv-row="open-hidden"]{--dsv-pv-lo:var(--dsv-pv-openHidden-lo);--dsv-pv-hi:var(--dsv-pv-openHidden-hi);--dsv-pv-dur:var(--dsv-pv-openHidden-dur,3s)}
[data-row-key^="session:"][data-dsv-pulse="1"]:not([data-dsv-row]){--dsv-pv-lo:var(--dsv-pv-unopened-lo);--dsv-pv-hi:var(--dsv-pv-unopened-hi);--dsv-pv-dur:var(--dsv-pv-unopened-dur,3s)}
/* 底板与竖线现在是同一个盒子的两种绘制：竖线=行自己的 border-left-color（宿主本来就给每行留了 2.67px 左侧透明边框），底板=行自己的 background-color。
   上一版的伪元素方案已删除：伪元素是「另一块形状」，无论怎么对齐，圆角处都会露出一条缝。 */
.dsv-pv-row[data-pulse="1"][data-state="focus"]{background-color:var(--dsv-pv-c)!important;animation:dsv-breathe-active var(--dsv-pv-active-dur,3s) ease-in-out infinite}
.dsv-pv-row[data-pulse="1"][data-state="open"]{background-color:var(--dsv-pv-c)!important;animation:dsv-breathe-open var(--dsv-pv-openShown-dur,3s) ease-in-out infinite}
.dsv-pv-row[data-pulse="1"][data-state="open-hidden"]{background-color:var(--dsv-pv-c)!important;animation:dsv-breathe-hidden var(--dsv-pv-openHidden-dur,3s) ease-in-out infinite}
.dsv-pv-row[data-pulse="1"][data-state="none"]{background-color:var(--dsv-pv-c)!important;animation:dsv-breathe-un var(--dsv-pv-unopened-dur,3s) ease-in-out infinite}
/* 拖动滑杆时暂停预览里的呼吸：一直在闪就看不出正在调的那个值。
   停的时候回落到「常态底板色」（正是用户要看的浓度），松手自动恢复呼吸。 */
.dsv-preview[data-freeze="1"] .dsv-pv-row[data-state="focus"]{animation:none!important;background-color:var(--dsv-row-focus-bg,rgba(167,170,175,.15))!important}
.dsv-preview[data-freeze="1"] .dsv-pv-row[data-state="open"]{animation:none!important;background-color:var(--dsv-row-open-bg,rgba(167,170,175,.06))!important}
.dsv-preview[data-freeze="1"] .dsv-pv-row[data-state="open-hidden"]{animation:none!important;background-color:var(--dsv-row-open-bg,rgba(167,170,175,.06))!important}
.dsv-preview[data-freeze="1"] .dsv-pv-row[data-state="none"]{animation:none!important;background-color:transparent!important}
/* ── 侧栏入口的选中态：跟着「是否在设置页」走 ────────────────────
   宿主的 PanelRow 用 active = activePanelId === id 决定高亮（.panelActive）。
   本插件的 panel id 就是主面板 id，所以只要插件启用、activePanelId 恒等于它，
   侧栏入口就会**一直**是选中态 —— 在工作区里也亮着，看着像"有东西没关"。

   期望行为（用户 2026-11-07 定）：
     · 在设置页  → 选中（你确实点开了这个插件的设置）
     · 在工作区  → 不选中（工作区不是"独立面板"，只是个视图）
   做法：apply 时把 showSettings 同步到 <html data-dsv-settings>，这里只中和 0 分支。
   类名是打包哈希（wtg9ga_*），用 aria 属性选择器更稳。 */
/* 会话状态点：完全交给宿主（._dot_1i3xo_2 + data-state=done/warning/error/idle，
   由 sidebar.session.row.leading 插槽渲染，自带无障碍标签）。
   插件不再自己画侧栏圆点 —— 两套并存会位置打架。 */
/* 呼吸动画：0.9s 一轮（用户要求更快，原 1.6s 太慢） */
@keyframes dsv-pulse{0%,100%{opacity:1}50%{opacity:.4}}
.dsv-pane[data-focus="1"] .dsv-tab[data-active="1"]{box-shadow:inset 0 calc(-1 * var(--dsv-tab-w,2px)) 0 var(--dsv-tab-focus,rgba(167,170,175,.75))}
/* 不用 text-overflow:ellipsis —— 省略号本身要占 3 个字符宽，
   在窄标签里宁愿多显示几个真字。直接硬裁（clip）。 */
.dsv-tab-label{min-width:0;overflow:hidden;text-overflow:clip;white-space:nowrap}
.dsv-tab-lock{font-size:9px;line-height:1;opacity:.55;flex:0 0 auto}
.dsv-tab[data-locked="1"]{background:var(--dsv-misc-locked-bg,rgba(167,170,175,.12))}
/* 满栏提示：不可投放的说明标签，不用虚线（虚线表示"能放"） */
.dsv-tab.dsv-limit{pointer-events:none;opacity:.9;border:1px solid color-mix(in srgb,#e0a33e 55%,transparent);background:color-mix(in srgb,#e0a33e 14%,transparent);color:#f0c674;font-size:11.5px}
.dsv-limit-toast{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:8;pointer-events:none;padding:7px 14px;border-radius:8px;font-size:12px;font-weight:600;white-space:nowrap;background:color-mix(in srgb,#e0a33e 18%,var(--dsh-surface-raised-color,rgba(20,20,24,.92)));color:#f0c674;box-shadow:0 2px 10px rgba(0,0,0,.4)}
.dsv-tab-close{display:flex;align-items:center;justify-content:center;flex:0 0 auto;app-region:no-drag;-webkit-app-region:no-drag;width:15px;height:15px;margin-left:auto;border:0;border-radius:4px;background:transparent;color:inherit;font-size:13px;line-height:1;cursor:pointer;opacity:.55;padding:0}
.dsv-tab-close:hover{opacity:1;background:var(--dsh-border-color,rgba(128,128,128,.32))}
.dsv-btn{display:flex;align-items:center;justify-content:center;app-region:no-drag;-webkit-app-region:no-drag;flex:0 0 auto;height:20px;min-width:20px;border:1px solid transparent;border-radius:5px;background:transparent;color:inherit;font-size:14px;line-height:1;cursor:pointer;opacity:.6;padding:0 4px}
.dsv-btn:hover{opacity:1;background:var(--dsh-surface-raised-color,rgba(128,128,128,.12))}
/* 宿主图标 sprite 的尺寸：和官方 Button size="sm" 里的 icon 一致（16×16）。
   symbol 内部 path 自带 stroke/fill=currentColor，所以只设尺寸即可。 */
.dsv-icon{width:16px;height:16px;flex:0 0 auto;display:block;pointer-events:none}
/* 「进入会话」按钮：设置页顶部 / 底部各一个，点它直接回工作区退出设置。
   用宿主自己的表面色变量，深色浅色主题都不违和。 */
/* 「进入会话」主按钮（用户口径 2026-11-08：要大 宽 显眼 居中）。
   刻意用最朴素的属性组合，**不碰 color-mix / box-shadow / flex 居中** ——
   上一版用了那套，实测按钮布局框 620×44 全对，但截图里只有 36% 宽度被
   绘制成蓝底、文字一个像素都没画出来（640 宽条带里白像素 = 0）。
   改成 block + width:100% + line-height 垂直居中 + text-align 水平居中，
   纯色底、无阴影、无渐变，任何 Electron/Chromium 版本都不会翻车。
   ⚠️ flex:0 0 auto 不能删：父级是 flex column，删了之后按钮会被
   flex-shrink 压到 1.33px 高（实测，看起来像「按钮消失了」）。 */
/* 强制独立合成层：对照实验证明同样的盒子放到 body 下（fixed）就完全正常，

   而在设置页容器里只画 38% 宽度、文字不绘制 —— 这是布局正确但合成层"画不全"

   的典型症状，让元素自己成一个层可以绕开。 */

.dsv-enter{display:block;width:100%;flex:0 0 auto;box-sizing:border-box;height:44px;line-height:44px;padding:0;border:0;border-radius:10px;background-color:#4a8cf7;color:#ffffff;font-size:15px;font-weight:600;text-align:center;cursor:pointer}
.dsv-enter:hover{background:#3b7ce6;border-color:#3b7ce6}
.dsv-enter:active{background:#2f6cd0;border-color:#2f6cd0}
/* 文字单独成一个 span：纯文本子节点在部分合成场景下不绘制，包成元素盒后稳定可见。 */
.dsv-enter-label{display:inline-block;pointer-events:none}
.dsv-enter-bottom{margin:10px 0 6px}

/* min-width 保证「可拖窗口」的像素永远存在：这是该栏空白区唯一的 drag 区域。
   但**最后一栏**不要这个保底 —— 它的 padding-right(145px) 已经是窗口按钮让位区，
   本身就是空白可拖，再占 44px 会把标签挤到只剩 26px。 */
.dsv-spacer{flex:1 1 auto;align-self:stretch;min-width:44px}
.dsv-pane:last-child .dsv-spacer{min-width:0}
/* 标签条空白区：同一块像素「分时复用」，不是二选一。
   闲时整条是系统标题栏带（app-region:drag）→ 拖窗口、双击最大化都归系统；
   只要窗口里有一次拖拽在飞（root 上带 data-drop-armed="1"），整条立刻让给网页（no-drag），
   dragover/drop 才能落到页面 → 标签条可以接投放。
   切换在 dragstart/dragenter 当场发生（下一帧 Chromium 就把新区域推给窗口），
   而指针那时还没走到标签条；松手后两帧复位。拖拽期间没人需要拖窗口，所以对用户无感。 */
.dsv-root[data-drop-armed="1"] .dsv-paneheader{app-region:no-drag;-webkit-app-region:no-drag}
/* 顶部 3px 常驻感应带（y8..11，其上 y0..7 是窗口缩放手柄，系统一律判 HTTOP）：跨应用（资源管理器）拖文件进来时，指针第一次进入窗口就可能落在标题栏带上，
   那一次 dragenter 会被系统吞掉、永远等不到 arm。留一条极窄的网页区域接住这第一次 dragenter。 */
.acoR2W_session[hidden]{display:contents !important}
/* ⚠️ 这条带必须放在标题栏**下方**（top:44 = 标签条高度），不能放在标题栏里面。
   -webkit-app-region 是「绘制区域」属性：即使 pointer-events:none，Chromium 也会把这块像素
   从窗口可拖动区里扣掉 → 双击正好落在那 3px 上时系统不认成标题栏双击，最大化时灵时不灵
   （2026-11-09 实测：y8..11 被抠掉，占标题栏高度 44px 的 7%，与用户「很少情况下」吻合）。
   放 y44 起：那里本来就不是拖动区，不损失任何像素；pointer-events:none 说明它也从没接过事件，
   所以只是把「扣掉拖动区」这个副作用移出标题栏。 */
.dsv-dropband{position:fixed;top:44px;left:0;right:0;height:3px;z-index:61;background:transparent;pointer-events:none;app-region:no-drag;-webkit-app-region:no-drag}
.dsv-body{flex:1 1 auto;min-height:0;min-width:0;display:flex;flex-direction:column;overflow:hidden;position:relative}
.dsv-body>*{flex:1 1 auto;min-height:0;min-width:0;height:100%}
/* The host's content factory has an embedded variant: passing variant "embedded"
   gives the body the embeddedBody class plus data-content-phase, which is what
   makes the host's own rules apply (sticky composer seat in the active phase,
   centred hero in the hero phase). No overrides are needed — this rule only
   guards the case where a future host drops that variant. */
.dsv-body [data-conversation-content]:not([data-content-phase]) [data-composer-seat]{position:sticky;bottom:0;z-index:7}
/* ==== multipane fix 2026-11-11: 常驻标签页 + 栏内会话底部对齐（消除回复后下方空白） ==== */
/* 同一栏的每个标签各占一个常驻槽位，非活动标签用 display:none 隐藏；
   切换标签不再卸载/重挂宿主会话组件 → 不再闪「载入历史」中间页。 */
.dsv-pane .dsv-body .dsv-tab-slot{flex:1 1 auto;min-height:0;min-width:0;height:100%;display:flex;flex-direction:column;position:relative}
.dsv-pane .dsv-body .dsv-tab-slot>*{flex:1 1 auto;min-height:0;min-width:0}
.dsv-pane .dsv-body .dsv-tab-slot[data-active="0"]{display:none!important}
/* 活动阶段：让**聊天视图**贴着输入框底部对齐（内容不足一屏时空白落到上方，而不是堆在回复下方）。
   ⚠️ 槽位 [data-slot="conversation.session"] 在宿主里是 display:contents（见 renderer 的
   ANCHOR_STYLE），它不参与布局，写 margin-top:auto 是空操作 —— 真正的 flex item 是它的
   子元素 .an3WzG_viewArea，auto margin 必须写在这里才生效。
   ⚠️ 必须用 :has([data-chat-flow]) 限定在聊天视图：轨迹 / 上下文 / 编队 这些视图要靠
   viewArea 撑满高度、自己滚，一旦也被 flex:0 0 auto 压成内容高度，就会只剩底下几行字、
   上面一大片空白（2026-11-11 用户报「第二个上下文点开异常」）。data-chat-flow 是聊天流
   容器 .column 上的宿主属性，只有聊天视图里才有。 */
.dsv-pane .dsv-body [data-content-phase="active"] .an3WzG_viewArea:has([data-chat-flow]){flex:0 0 auto;margin-top:auto}
.dsv-pane .dsv-body [data-content-phase="active"] .an3WzG_scrollBody:has([data-chat-flow])>.an3WzG_composerSeat{margin-top:0}
/* 宿主聊天滚动管理器在「工具/明细折叠」后会在内容下方预留最多半个滚动区高度的空白，
   在窄栏里尤其明显；这里把它的预留位清零。 */
.dsv-pane .dsv-body [data-chat-turn-spacer]{height:0!important}

/* ==== 1.0.46：窗格里的「轮次导航条」不再忽隐忽现（会话右侧那列短横线）====
   宿主在会话宽度 ≤900px 时整条 display:none，分栏后每栏必然更窄，于是开着插件
   它就没了。1.0.45 把它放开，却又用 display:none 在窄窗格里收回：来回切 display
   会让宿主的虚拟滚动把可用高度量成 0 并留在状态里，宽度回来也没人重算 ——
   拉窄消失后拖回原宽度也回不来（单向棘轮）。现在显示恒为 block（布局与测量
   一直在），只有窄到放不下时才隐藏**可见性**，恢复宽度立刻可见。
   选择器用结构条件、不写宿主的哈希类名（如 SNx2jG_*），宿主升级换了哈希也不会失效。

   ⚠️ 1.0.50 修正：不能用 nav:has(button[data-index]) 当开关。宿主在容器宽度
   ≤900px 时把这条导航 display:none；一旦隐藏，它内部的虚拟滚动量不到高度，就一条
   短横线都不渲染 —— 于是 :has(button) 永远不成立，插件也就永远没法把它放出来，
   成了死锁。这也正是「分到 3 栏（每栏 ~567px）怎么补都不出现、拖宽到 900px 以上
   突然出现」的原因。现在只按结构定位这颗 nav，与里面有没有按钮无关。 */
.dsv-pane .dsv-body [data-conversation-scroll] nav{display:block!important}
/* 0.3.0 起宿主给导航条自己的滚动槽（SNx2jG_slot）也挂了 container-type:inline-size，
   槽宽 = (栏宽 - 正文宽) / 2，也就是正文两侧那条留白，常常只有 0~200px。
   插件自己的「窄栏隐藏阈值」是 @container 规则，会就近绑到这个槽上量槽宽 ——
   于是每栏都被判成「很窄」，导航条永远 visibility:hidden（0.2.x 时代最近容器是聊天框）。
   这里给宿主的聊天框（ChatView frame，宽度≈栏宽）起个容器名，阈值规则指名量它。
   选择器用结构条件（frame 是唯一直接包着 data-chat-aside 的 div），不写哈希类名。 */
.dsv-pane .dsv-body [data-conversation-scroll] div:has(> [data-chat-aside]){container-name:dsv-rail-pane;container-type:inline-size}
/* 窄到放不下时只隐藏可见性。阈值是设置项（默认 240px，0 = 永不隐藏），而容器查询
   只认固定数字、不认 CSS 变量，所以这条规则不写在这里：由 railThresholdCss() 生成到
   独立的 <style> 里，改设置即时重写。 */
/* 窗口最大化时外框有约 7px 溢出到屏幕外，标题栏最顶上那一截落在屏幕外；
   标签原来只有 ~26px 高、上下留 9px，光标贴屏幕最顶时落在标签上方的空白里，点不到标签。
   把标签命中区拉到标题栏整高（内容仍垂直居中）。只改标签自身横向范围，
   标题栏空白处的拖动窗口 / 双击最大化不受影响。 */
.dsv-paneheader .dsv-tabs{height:100%;align-items:stretch}
.dsv-paneheader .dsv-tab{height:100%;padding:0 5px 0 8px;align-items:center;box-sizing:border-box}
/* 标签条右边那颗「+ 新建标签」：原来沿用 .dsv-btn 的 20×20 小方块，比标签矮一截、
   也窄得难点。这里只在这条标签条里放宽命中区，高度交给标签条拉伸（与 .dsv-tab 同高）。
   .dsv-btn 还有设置页/更多菜单等其它用处，不能全局改。 */
.dsv-paneheader .dsv-btn{height:100%;min-width:26px;padding:0 7px;box-sizing:border-box;font-size:15px;border-radius:6px}
.dsv-divider{flex:0 0 7px;position:relative;cursor:col-resize;touch-action:none;background:transparent;app-region:no-drag;-webkit-app-region:no-drag}
.dsv-divider::after{content:"";position:absolute;top:0;bottom:0;left:2px;width:var(--dsv-div-w,2px);border-radius:calc(var(--dsv-div-w,2px) / 2);background:var(--dsv-div-soft,rgba(167,170,175,.85));transition:background .12s,width .12s}
.dsv-divider:hover::after,.dsv-divider[data-dragging="1"]::after{background:var(--dsv-div-c,#a7aaaf);width:var(--dsv-div-w,2px)}
.dsv-divider[data-drop="1"]::after{background:var(--dsv-div-c,#a7aaaf);width:calc(var(--dsv-div-w,2px) + 1px);left:2px}
.dsv-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;height:100%;font-size:13px;opacity:.55;padding:20px;text-align:center;line-height:1.6}
.dsv-empty kbd{font-family:inherit;border:1px solid var(--dsh-border-color,rgba(128,128,128,.35));border-radius:4px;padding:0 4px}
.dsv-panes[data-narrow="1"]{flex-direction:column}
/* 竖排（窗口很窄时）：标签条必须回到文档流，否则每个栏的 fixed header 都叠在 y=0 */
.dsv-panes[data-narrow="1"] .dsv-paneheader{position:static;width:100%!important;left:auto!important}
.dsv-panes[data-narrow="1"] .dsv-pane{padding-top:0}
.dsv-panes[data-narrow="1"] .dsv-pane{width:100%!important;flex:1 1 0!important;min-height:0}
.dsv-panes[data-narrow="1"] .dsv-divider{flex:0 0 1px;cursor:row-resize}
.dsv-panes[data-narrow="1"] .dsv-divider::after{top:0;bottom:auto;left:0;right:0;width:auto;height:1px;border-radius:0}
/* Desktop shell: keep the last strip clear of the window buttons painted by the
   title-bar overlay (they are not part of the page, so they win every click). */
.dsv-root[data-shell="desktop"] .dsv-pane:last-child .dsv-paneheader{padding-right:calc(8px + var(--dsv-caption-inset,0px))}
/* Plugin settings page (also shown when the workspace is switched off). */
/* ⚠️ 不要用 display:flex + justify-content:center 来居中内容。

   实测（2026-11-08，有对照实验）：这种组合下里面的按钮布局框是 620×44 全对，

   但**只绘制了左边 235px 宽、文字一个像素都没画**；同样的样式用 position:fixed

   放到 body 下就完全正常（98.3% 蓝底 + 1811 个白像素）。

   改成 block + 子元素 margin:0 auto 居中，行为就正常了。 */

.dsv-settings{flex:1 1 auto;min-height:0;overflow:auto;display:block;padding:0 24px 40px;scrollbar-width:thin}
/* 顶部的 36px 留白放到 inner 上：滚动容器的 padding 会跟着内容一起滚，
   吸顶预览就会露出一条 36px 的"内容窜过"缝（2026-11-09 实测）。 */
.dsv-settings-inner{width:100%;max-width:640px;margin:0 auto;padding-top:32px;display:flex;flex-direction:column;gap:14px}
/* ── 页头（2026-11-10 排版重做，只动样式）── */
.dsv-page-head{display:flex;flex-direction:column;gap:8px;padding:2px 2px 6px}
/* 版本 / 检查更新：一行文字 + 一个按钮，失败也不挡路 */
.dsv-update-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:0 2px 4px}
.dsv-update-text{font-size:11.5px;line-height:1.6;opacity:.62}
.dsv-update-text[data-phase="latest"]{opacity:1;color:#7bd88f}
.dsv-update-text[data-phase="done"]{opacity:1;color:#7bd88f}
.dsv-update-text[data-phase="available"],.dsv-update-text[data-phase="available-manual"]{opacity:1;color:#e8c07a}
.dsv-update-text[data-phase="error"]{opacity:.95;color:#e08888}
/* 更新弹窗：发现新版 → 弹窗里看版本、点更新、看进度、完成后刷新 */
.dsv-modal-mask{position:fixed;inset:0;background:rgba(0,0,0,.62);z-index:9999;display:flex;align-items:center;justify-content:center}
.dsv-modal{width:min(430px,90vw);border-radius:14px;border:1px solid var(--dsh-border-color,rgba(128,128,128,.32));background:var(--dsv-page-bg,#1b1b1d);box-shadow:0 24px 60px -20px rgba(0,0,0,.85);padding:18px 20px;display:flex;flex-direction:column;gap:12px}
.dsv-modal-title{font-size:15px;font-weight:600;line-height:1.4}
.dsv-modal-body{display:flex;flex-direction:column;gap:7px;font-size:12.5px;line-height:1.65;opacity:.88}
.dsv-modal-row{display:flex;justify-content:space-between;gap:12px}
.dsv-modal-row b{font-weight:600}
.dsv-modal-note{font-size:11.5px;line-height:1.65;color:#e8c07a;opacity:.95}
.dsv-modal-err{font-size:11.5px;line-height:1.65;color:#e08888}
.dsv-modal-bar{height:4px;border-radius:2px;background:rgba(255,255,255,.12);overflow:hidden}
.dsv-modal-bar > i{display:block;height:100%;border-radius:2px;background:var(--dsh-accent-color,#4a8cf7);transition:width .2s ease}
.dsv-modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:2px}
.dsv-modal-actions button{height:30px;border-radius:8px;font-size:12.5px;font-family:inherit;cursor:pointer;padding:0 14px;border:1px solid var(--dsh-border-color,rgba(128,128,128,.32));background:rgba(255,255,255,.03);color:inherit}
.dsv-modal-actions button:hover{background:rgba(255,255,255,.08)}
.dsv-modal-actions button[data-primary="1"]{background:var(--dsh-accent-color,#4a8cf7);border-color:transparent;color:#fff;font-weight:500}
.dsv-modal-actions button[data-primary="1"]:hover{filter:brightness(1.08)}
.dsv-modal-actions button:disabled{opacity:.55;cursor:default}
/* 嵌入式插件市场面板：走市场自己的 UI 完成安装/更新/回滚，我们只提供容器 */
.dsv-market-shell{position:fixed;inset:0;background:rgba(0,0,0,.66);z-index:10000;display:flex;align-items:center;justify-content:center}
.dsv-market-box{width:min(1180px,94vw);height:min(800px,88vh);display:flex;flex-direction:column;border-radius:14px;overflow:hidden;border:1px solid var(--dsh-border-color,rgba(128,128,128,.34));background:var(--dsv-page-bg,#1b1b1d);box-shadow:0 30px 80px -24px rgba(0,0,0,.9)}
.dsv-market-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-bottom:1px solid var(--dsh-border-color,rgba(128,128,128,.24))}
.dsv-market-title{font-size:13.5px;font-weight:600}
.dsv-market-body{flex:1 1 auto;min-height:0;overflow:auto}
.dsv-market-fallback{padding:16px;font-size:12.5px;line-height:1.8;opacity:.85}
.dsv-page-title-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.dsv-page-title{font-size:19px;font-weight:700;letter-spacing:.01em;margin:0}
.dsv-badge{display:inline-flex;align-items:center;gap:5px;height:20px;padding:0 8px;border-radius:999px;font-size:11px;font-weight:600;border:1px solid transparent}
.dsv-badge[data-on="1"]{color:#7dd989;border-color:rgba(125,217,137,.4);background:rgba(125,217,137,.1)}
.dsv-badge[data-on="0"]{color:rgba(255,255,255,.5);border-color:rgba(128,128,128,.35);background:rgba(128,128,128,.08)}
.dsv-badge-dot{width:6px;height:6px;border-radius:50%;background:currentColor}
.dsv-page-sub{margin:0;font-size:12.5px;line-height:1.7;opacity:.6}
/* ── 分区（把开关按用途分组，读者一眼知道这块管什么）── */
.dsv-section{display:flex;flex-direction:column;gap:10px;margin-top:10px}
.dsv-section-head{display:flex;align-items:center;gap:8px}
.dsv-section-bar{width:3px;height:13px;border-radius:2px;background:var(--dsh-accent-color,#4a8cf7);opacity:.85;flex:0 0 auto}
.dsv-section-name{font-size:12.5px;font-weight:700;letter-spacing:.02em}
.dsv-section-desc{font-size:11.5px;opacity:.45;margin-left:2px}
.dsv-cards{display:flex;flex-direction:column;gap:8px}
/* ── 提示块 ── */
.dsv-tips{border:1px dashed var(--dsh-border-color,rgba(128,128,128,.3));border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;gap:7px;margin-top:6px}
.dsv-tips-title{font-size:11.5px;font-weight:700;opacity:.6;letter-spacing:.03em}
.dsv-tip{display:flex;gap:8px;font-size:12px;line-height:1.65;opacity:.62}
.dsv-tip-dot{flex:0 0 auto;width:4px;height:4px;border-radius:50%;margin-top:8px;background:currentColor;opacity:.55}
/* 设置页分组小标题：把十几张卡分成「开关 / 视图条 / 分隔线外观」几组，
   否则平铺下来分不清哪几张是一组。纯排版，不带任何交互。 */
.dsv-settings h2{margin:0;font-size:17px;font-weight:600}
.dsv-settings p{margin:0;font-size:13px;line-height:1.65;opacity:.72}
.dsv-card{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:13px 16px;border:1px solid var(--dsh-border-color,rgba(128,128,128,.26));border-radius:10px;background:rgba(255,255,255,.012);transition:border-color .15s ease,background-color .15s ease}
/* 带滑杆的卡片：标题在上、控件占满整行（横向两列会把滑杆挤成一条缝）。 */
.dsv-card-col{flex-direction:column;align-items:stretch;gap:10px}
.dsv-card:hover{border-color:var(--dsh-border-color,rgba(128,128,128,.42));background:rgba(255,255,255,.028)}
.dsv-card-text{display:flex;flex-direction:column;gap:3px;min-width:0}
.dsv-card-title{font-size:13px;font-weight:600;letter-spacing:.01em}
.dsv-card-desc{font-size:12px;line-height:1.6;opacity:.58}
.dsv-card-col{flex-direction:column;align-items:stretch;gap:10px}
.dsv-swatches{display:flex;flex-wrap:wrap;gap:8px}
.dsv-swatch{display:flex;align-items:center;gap:6px;padding:5px 9px 5px 6px;border-radius:8px;border:1px solid var(--dsh-border-color,rgba(128,128,128,.26));background:transparent;color:inherit;font-size:12px;font-family:inherit;cursor:pointer;opacity:.7;transition:opacity .12s,border-color .12s}
.dsv-swatch:hover{opacity:1}
.dsv-swatch[data-on="1"]{opacity:1;border-color:var(--swatch);box-shadow:0 0 0 1px var(--swatch) inset}
.dsv-swatch-dot{width:14px;height:14px;border-radius:50%;background:var(--swatch);flex:0 0 auto}
.dsv-swatch-name{white-space:nowrap}
.dsv-width{padding-left:9px}
.dsv-width-bar{width:22px;border-radius:2px;background:var(--dsv-line,#a7aaaf);flex:0 0 auto}
/* 不透明度档位：用不同浓度的色条直观展示"这个档位有多浓" */
.dsv-opacity-bar{width:22px;height:3px;border-radius:1.5px;flex:0 0 auto}
.dsv-switch{position:relative;flex:0 0 auto;width:40px;height:22px;border-radius:11px;border:1px solid var(--dsh-border-color,rgba(128,128,128,.4));background:transparent;cursor:pointer;padding:0;transition:background .14s,border-color .14s}
.dsv-switch::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:currentColor;opacity:.55;transition:transform .14s,opacity .14s}
.dsv-switch[data-on="1"]{background:var(--dsh-accent-color,#4a8cf7);border-color:var(--dsh-accent-color,#4a8cf7)}
.dsv-switch[data-on="1"]::after{transform:translateX(18px);background:#fff;opacity:1}
/* 依赖未满足的卡片整块变灰、开关不可点（第二个 Ctrl+W 开关用）。 */
.dsv-card[data-muted="1"]{opacity:.45}
.dsv-switch:disabled{cursor:not-allowed;opacity:.5}
.dsv-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dsv-primary{height:28px;padding:0 12px;border-radius:7px;border:1px solid var(--dsh-accent-color,#4a8cf7);background:var(--dsh-accent-color,#4a8cf7);color:#fff;font-size:12px;font-family:inherit;cursor:pointer}
.dsv-ghost{height:28px;padding:0 12px;border-radius:7px;border:1px solid var(--dsh-border-color,rgba(128,128,128,.35));background:transparent;color:inherit;font-size:12px;font-family:inherit;cursor:pointer}
.dsv-ghost:hover{background:var(--dsh-surface-raised-color,rgba(128,128,128,.12))}
.dsv-hint{font-size:11px;line-height:1.6;opacity:.5}
/* ── 外观设置：实时预览 + 分组卡片 + 控件（2026-11-09）──────────────
   预览里的元素和真实界面读同一批 CSS 变量（--dsv-row-* / --dsv-tab-* …），
   所以调滑杆时预览与真实界面同步变化；这里只复制选择器，不复制数值。 */
.dsv-preview{position:relative;display:flex;gap:10px;padding:10px;border-radius:10px;border:1px solid var(--dsh-border-color,rgba(128,128,128,.26));background:rgba(0,0,0,.18)}
/* 预览固定在设置区顶部：展开很多组滚动时也一直看得见（2026-11-09 用户要求）。
   背景取 body 的实际底色（applyLineVars 写进来的 --dsv-page-bg），
   否则滚动内容会从半透明预览后面透出来。 */
.dsv-preview-sticky{position:sticky;top:0;z-index:6;padding:4px 0 10px;background:var(--dsv-page-bg,#151517);box-shadow:0 12px 18px -18px rgba(0,0,0,.9)}
.dsv-preview-sticky .dsv-preview{margin:0}
.dsv-preview-tag{position:absolute;right:8px;top:5px;font-size:10px;opacity:.4;pointer-events:none}
.dsv-pv-side{width:104px;flex:0 0 auto;display:flex;flex-direction:column;gap:2px}
.dsv-pv-row{position:relative;height:25px;line-height:25px;padding:0 7px;border-radius:5px;font-size:11.5px;white-space:nowrap;overflow:hidden;color:var(--dsh-text-strong-color,#e8eefc)}
.dsv-pv-row[data-state="focus"]{background-color:var(--dsv-row-focus-bg,rgba(167,170,175,.15));background-image:linear-gradient(to right,var(--dsv-row-focus-a,rgba(167,170,175,.75)) 0,var(--dsv-row-focus-a,rgba(167,170,175,.75)) var(--dsv-row-w-focus,3px),transparent var(--dsv-row-w-focus,3px));font-weight:var(--dsv-row-fw,400)}
/* 预览的文字亮度必须跟真实侧栏一致：真实侧栏是 [data-dsv-row] * { opacity }（只压子元素、不压底色），
   所以预览也只能压文字颜色，绝不能在行容器上写 opacity —— 否则呼吸底色被一并乘小，看着比别的状态暗。 */
.dsv-pv-row[data-state="open"]{background-color:var(--dsv-row-open-bg,rgba(167,170,175,.06));background-image:linear-gradient(to right,var(--dsv-row-open-a,rgba(167,170,175,.52)) 0,var(--dsv-row-open-a,rgba(167,170,175,.52)) var(--dsv-row-w-open,2px),transparent var(--dsv-row-w-open,2px))}
.dsv-pv-row[data-state="open-hidden"]{background-color:var(--dsv-row-open-bg,rgba(167,170,175,.06));background-image:var(--dsv-row-hidden-bar,none)}
/* 普通行（未打开）在预览里也不要压暗：真实侧栏已经不再压暗，两边必须一致。 */
.dsv-pv-main{flex:1 1 auto;min-width:0;display:flex;align-items:stretch;border-radius:6px;overflow:hidden;background:rgba(255,255,255,.02)}
.dsv-pv-pane{flex:1 1 0;min-width:0;display:flex;flex-direction:column;position:relative}
.dsv-pv-tabs{display:flex;align-items:center;gap:2px;padding:4px 4px 0;min-height:26px}
.dsv-pv-tab{display:flex;align-items:center;padding:3px 7px 5px;border-radius:5px;font-size:11px;white-space:nowrap;opacity:.62;border:1px solid transparent}
.dsv-pv-tab[data-active="1"]{opacity:1;background:var(--dsh-surface-raised-color,rgba(128,128,128,.14));box-shadow:inset 0 calc(-1 * var(--dsv-tab-w,2px)) 0 var(--dsv-tab-focus,rgba(167,170,175,.75))}
.dsv-pv-tab[data-active="1"][data-idle="1"]{opacity:.82;box-shadow:inset 0 calc(-1 * var(--dsv-tab-w,2px)) 0 var(--dsv-tab-idle,rgba(167,170,175,.3))}
.dsv-pv-tab[data-locked="1"]{background:var(--dsv-misc-locked-bg,rgba(167,170,175,.12))}
/* 第三个标签固定画「鼠标悬停在非焦点栏上」那一态：否则调「悬停时浓度」时预览毫无变化。 */
.dsv-pv-tab[data-hover="1"]{opacity:.86;background:var(--dsv-tab-hover-bg,rgba(167,170,175,.08));border-color:var(--dsv-tab-hover-border,rgba(167,170,175,.22));box-shadow:inset 0 calc(-1 * var(--dsv-tab-w,2px)) 0 var(--dsv-tab-hover,rgba(167,170,175,.45))}
.dsv-pv-tabs{overflow:hidden}
.dsv-pv-caret{flex:0 0 auto;width:2px;align-self:stretch;margin:4px 1px;border-radius:1px;background:var(--dsv-misc-c,#a7aaaf);opacity:0}
/* 只在鼠标进入「重排插入线浓度」那一行时出现，并在预览里框出来 */
.dsv-preview[data-hl="caret"] .dsv-pv-caret{opacity:var(--dsv-misc-caret,.45);outline:1px dashed rgba(255,255,255,.55);outline-offset:2px}
/* 「悬停时浓度」同理：调它时把预览里的「悬停」标签框出来，否则变化太细看不出来 */
.dsv-preview[data-hl="hovertab"] .dsv-pv-tab[data-hover="1"]{outline:1px dashed rgba(255,255,255,.55);outline-offset:2px}
.dsv-pv-divider{flex:0 0 7px;position:relative}
.dsv-pv-divider::after{content:"";position:absolute;top:5px;bottom:5px;left:2px;width:var(--dsv-div-w,2px);border-radius:calc(var(--dsv-div-w,2px) / 2);background:var(--dsv-div-soft,rgba(167,170,175,.85))}
.dsv-pv-body{flex:1 1 auto;min-height:46px;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:8px 10px;position:relative}
.dsv-pv-body::before{content:"";display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.06)}
.dsv-pv-body::after{content:"";display:block;height:5px;width:62%;border-radius:3px;background:rgba(255,255,255,.05)}
.dsv-pv-drop{position:absolute;left:8px;right:8px;top:8px;bottom:8px;display:flex;align-items:center;justify-content:center;border:var(--dsv-drop-w,2px) dashed var(--dsv-drop-a,rgba(167,170,175,.8));background:var(--dsv-drop-bg,rgba(167,170,175,.06));border-radius:5px;font-size:10.5px;color:var(--dsh-text-strong-color,#e8eefc);z-index:1}
.dsv-preview[data-hl="divider"] [data-part="divider"],
.dsv-preview[data-hl="tabline"] [data-part="tabline"],
.dsv-preview[data-hl="siderow"] .dsv-pv-row,
.dsv-preview[data-hl="drop"] [data-part="drop"],
.dsv-preview[data-hl="misc"] [data-part="misc"],
.dsv-preview[data-hl="global"] [data-part]{outline:1px dashed rgba(255,255,255,.55);outline-offset:2px}

.dsv-group-card{border:1px solid var(--dsh-border-color,rgba(128,128,128,.26));border-radius:11px;padding:11px 13px;display:flex;flex-direction:column;gap:8px;background:rgba(255,255,255,.012);transition:border-color .15s ease,background-color .15s ease}
.dsv-group-card:hover{border-color:var(--dsh-border-color,rgba(128,128,128,.42));background:rgba(255,255,255,.026)}
.dsv-group-card[data-open="1"]{background:rgba(255,255,255,.024)}
.dsv-pulse-block{border:1px solid var(--dsh-border-color,rgba(128,128,128,.18));border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:6px}
.dsv-pulse-title{font-size:12px;font-weight:600;opacity:.92}
.dsv-group-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.dsv-group-text{display:flex;flex-direction:column;min-width:0}
.dsv-group-name{font-size:13px;font-weight:600}
.dsv-group-desc{font-size:12px;line-height:1.6;opacity:.6;margin-top:2px;padding-right:10px}
.dsv-group-body{display:flex;flex-direction:column;gap:12px;border-top:1px dashed var(--dsh-border-color,rgba(128,128,128,.22));padding-top:10px}
.dsv-group-more{display:flex;flex-direction:column;gap:10px}
.dsv-group-adv{display:flex;flex-direction:column;gap:12px;padding-left:10px;border-left:2px solid var(--dsh-border-color,rgba(128,128,128,.18))}
.dsv-group-foot{display:flex;justify-content:flex-end}
.dsv-ctl{display:flex;flex-direction:column;gap:7px}
.dsv-ctl-head{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:18px}
.dsv-ctl-label{font-size:12.5px;line-height:1.2}
.dsv-ctl-value{font-size:12px;line-height:1.2;opacity:.72;font-variant-numeric:tabular-nums}
.dsv-ctl-hint{font-size:11px;opacity:.5;line-height:1.5}
.dsv-ctl-inline{flex-direction:row;align-items:center;justify-content:space-between;gap:12px}
.dsv-ctl-text{display:flex;flex-direction:column;gap:3px;min-width:0;padding-right:10px}
.dsv-range{width:100%;height:18px;accent-color:var(--dsh-accent-color,#4a8cf7)}
/* 滑轨上的“当前底板亮度”标记（2026-11-09）：一条 2px 竖线，位置=底板透明度 */
.dsv-range-wrap{position:relative;display:flex;align-items:center}
.dsv-range-wrap .dsv-range{flex:1 1 auto;margin:0}
.dsv-range-mark{position:absolute;top:50%;width:3px;height:14px;transform:translate(-1.5px,-50%);background:rgba(255,255,255,.9);border-radius:1.5px;pointer-events:none;box-shadow:0 0 0 1px rgba(0,0,0,.55);z-index:3}
/* 双端点滑杆（最暗↔最亮同一根轨道） */
.dsv-dual{position:relative;height:22px;display:flex;align-items:center}
.dsv-dual-rail{position:absolute;left:6px;right:6px;top:50%;height:4px;margin-top:-2px;border-radius:2px;background:rgba(255,255,255,.16)}
.dsv-dual-fill{position:absolute;top:50%;height:4px;margin-top:-2px;border-radius:2px;background:color-mix(in srgb,var(--dsh-accent-color,#4a8cf7) 70%,transparent)}
.dsv-dual-input{position:absolute;left:0;top:0;width:100%;height:22px;margin:0;padding:0;background:none;-webkit-appearance:none;appearance:none;pointer-events:none}
.dsv-dual-input::-webkit-slider-runnable-track{height:22px;background:transparent;border:none}
/* thumb 必须 border-box：默认 content-box 时宽度会带上边框，而轨道两端按 6px/12px 补偿。
   margin-top 必须显式给：track 高 22px 时 Chromium 会把 12px 的 thumb 顶在 track 顶部
   （不自动居中），实测圈心比轨道中心高 5px，肉眼就是「圈都不在滑轨上」。
   5px = (22 - 12) / 2，与 .dsv-dual 的固定高度绑定，改高度要同步改这里。 */
.dsv-dual-input::-webkit-slider-thumb{-webkit-appearance:none;pointer-events:auto;box-sizing:border-box;width:12px;height:12px;padding:0;margin-top:5px;border-radius:50%;background:var(--dsh-accent-color,#4a8cf7);border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.5);cursor:pointer}
.dsv-dual-input:focus{outline:none}
.dsv-width-row{display:flex;gap:6px;flex-wrap:wrap}
.dsv-width-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:7px;border:1px solid var(--dsh-border-color,rgba(128,128,128,.26));background:transparent;color:inherit;font-size:11.5px;font-family:inherit;cursor:pointer;opacity:.7}
.dsv-width-chip[data-on="1"]{opacity:1;border-color:var(--dsh-accent-color,#4a8cf7);background:color-mix(in srgb,var(--dsh-accent-color,#4a8cf7) 14%,transparent)}
.dsv-width-dot{display:block;width:14px;border-radius:1px;background:currentColor;opacity:.85}
.dsv-color-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dsv-mini-btn{display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 10px;border-radius:8px;border:1px solid var(--dsh-border-color,rgba(128,128,128,.3));background:rgba(255,255,255,.02);color:inherit;font-size:11.5px;font-family:inherit;font-weight:500;cursor:pointer;opacity:.8;transition:background-color .13s ease,border-color .13s ease,opacity .13s ease;white-space:nowrap}
.dsv-mini-btn:hover{opacity:1;border-color:var(--dsh-border-color,rgba(128,128,128,.55));background:rgba(255,255,255,.06)}
.dsv-mini-btn[data-on="1"]{opacity:1;border-color:var(--dsh-accent-color,#4a8cf7);color:var(--dsh-accent-color,#4a8cf7);background:color-mix(in srgb,var(--dsh-accent-color,#4a8cf7) 12%,transparent)}
.dsv-color-input{width:34px;height:24px;padding:0;border:1px solid var(--dsh-border-color,rgba(128,128,128,.3));border-radius:6px;background:transparent;cursor:pointer}
.dsv-backup-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dsv-backup-row .dsv-primary,.dsv-backup-row .dsv-ghost{height:30px;border-radius:8px;font-size:12.5px;font-family:inherit;cursor:pointer;padding:0 14px}
.dsv-file-input{display:none}
.dsv-backup-note{font-size:11.5px;line-height:1.6;opacity:.62}
.dsv-backup-err{font-size:11.5px;line-height:1.6;color:#e08888}

/* 0.3.0 兜底：宿主右栏轨道已收起（列宽≈0）却还有会话的面板挂着 open 时，把这种面板整个收掉 */
html[data-dsv-rb-clamp="1"] [data-sidebar-right-panel]{display:none!important}

`;

		/* 模块一加载就把样式表装上。以前只在 apply() 里装，而宿主画设置页那一帧
		   可能比 apply() 早 —— 于是先闪一帧「没有样式的白板页」，再跳到正常样式。 */
		installStyles();

		function railThresholdCss(below) {
			/* 容器查询只认固定数字、不认 CSS 变量，所以阈值只能拼进规则文本。
			   0 = 永不隐藏：返回空串，表里一个字都不留。
			   指名量聊天框容器 dsv-rail-pane（见 CSS 里 div:has(> [data-chat-aside]) 那条）：
			   0.3.0 宿主的导航条槽自己也挂了 container-type，不指名的话会就近量到那条槽的宽度。 */
			const px = clampRailHide(below);
			if (!(px > 0)) return "";
			return `@container dsv-rail-pane (width<=${px}px){.dsv-pane .dsv-body [data-conversation-scroll] nav{visibility:hidden;pointer-events:none}}`;
		}

		function applyRailThreshold() {
			try {
				const el = document.getElementById(RAIL_STYLE_ID);
				if (el === null) return;
				const next = railThresholdCss(prefs.state.railHideBelow);
				if (el.textContent !== next) el.textContent = next;
			} catch {
				/* ignore */
			}
		}

		/**
		 * Install the stylesheet once per document.
		 */
		let STYLES_RETRY = false;
		function installStyles() {
			/* 已被宿主判定为禁用：任何调用方（心跳、prefs 订阅、设置页）都不许再把样式装回来。 */
			if (hostPurged === true) return;
			try {
				if (document.getElementById(STYLE_ID) === null) {
					const style = document.createElement("style");
					style.id = STYLE_ID;
					style.textContent = CSS;
					document.head.appendChild(style);
				}
				if (document.getElementById(RAIL_STYLE_ID) === null) {
					const railStyle = document.createElement("style");
					railStyle.id = RAIL_STYLE_ID;
					document.head.appendChild(railStyle);
				}
				applyRailThreshold();
			} catch (error) {
				console.warn("[split-view] styles unavailable:", error);
				/* 模块加载期就有人调用（prefs.write 的订阅者会立刻跑），此时 CSS 还在 TDZ。
				   补一次延迟重试：等模块体跑完再装，界面就不会裸奔。只重试一次，防死循环。 */
				if (STYLES_RETRY !== true && typeof queueMicrotask === "function") {
					STYLES_RETRY = true;
					queueMicrotask(() => {
						STYLES_RETRY = false;
						installStyles();
					});
				}
			}
		}
		//#endregion

		//#region state model
		let idCounter = 0;
		function newId(prefix) {
			idCounter += 1;
			return `${prefix}${Date.now().toString(36)}${idCounter.toString(36)}`;
		}

		function makeTab(sessionId, workspaceId) {
			return {
				id: newId("t"),
				sessionId: typeof sessionId === "string" ? sessionId : null,
				/* 已知归属时记一份：新会话刚创建的那几拍，工作区快照还没把它收进
				   sessionIds，光靠 sessionId 反查会判不出来，连续点「+」就会多开标签。 */
				...(typeof workspaceId === "string" && workspaceId !== "" ? { workspaceId } : {})
			};
		}

		function makePane(sessionId, workspaceId) {
			const tab = makeTab(sessionId, workspaceId);
			return { id: newId("p"), tabs: [tab], activeTabId: tab.id, weight: 1 };
		}

		function defaultState() {
			const pane = makePane(null);
			return { panes: [pane], focusPaneId: pane.id };
		}

		/**
		 * Normalise whatever came out of localStorage into a usable workspace.
		 *
		 * @param raw - parsed JSON, possibly garbage.
		 * @returns a workspace state that always has at least one pane.
		 */
		function sanitize(raw) {
			if (raw === null || typeof raw !== "object" || !Array.isArray(raw.panes)) return defaultState();
			const panes = [];
			for (const candidate of raw.panes.slice(0, MAX_PANES)) {
				if (candidate === null || typeof candidate !== "object" || !Array.isArray(candidate.tabs)) continue;
				const tabs = [];
				for (const tabCandidate of candidate.tabs) {
					if (tabCandidate === null || typeof tabCandidate !== "object") continue;
					tabs.push({
						id: typeof tabCandidate.id === "string" ? tabCandidate.id : newId("t"),
						sessionId: typeof tabCandidate.sessionId === "string" ? tabCandidate.sessionId : null,
						locked: tabCandidate.locked === true,
						...(typeof tabCandidate.workspaceId === "string" && tabCandidate.workspaceId !== "" ? { workspaceId: tabCandidate.workspaceId } : {})
					});
				}
				if (tabs.length === 0) tabs.push(makeTab(null));
				const activeTabId = tabs.some((tab) => tab.id === candidate.activeTabId) ? candidate.activeTabId : tabs[0].id;
				const weight = typeof candidate.weight === "number" && Number.isFinite(candidate.weight) && candidate.weight > 0 ? candidate.weight : 1;
				panes.push({ id: typeof candidate.id === "string" ? candidate.id : newId("p"), tabs, activeTabId, weight });
			}
			if (panes.length === 0) return defaultState();
			const focusPaneId = panes.some((pane) => pane.id === raw.focusPaneId) ? raw.focusPaneId : panes[0].id;
			return { panes, focusPaneId };
		}

		function readState() {
			try {
				const raw = window.localStorage.getItem(STORAGE_KEY);
				if (raw === null) return defaultState();
				return sanitize(JSON.parse(raw));
			} catch {
				return defaultState();
			}
		}

		function writeState(state) {
			try {
				window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
			} catch {
				/* storage unavailable — the workspace still works for this session */
			}
		}

		/** 切换某个标签的锁定状态。锁定后 closeTab 会直接拒绝。 */
		function toggleLockTab(state, paneId, tabId) {
			return {
				...state,
				panes: state.panes.map((pane) =>
					pane.id === paneId
						? { ...pane, tabs: pane.tabs.map((tab) => (tab.id === tabId ? { ...tab, locked: tab.locked !== true } : tab)) }
						: pane
				)
			};
		}

		/**
		 * Re-normalise weights so they sum to one, keeping relative sizes.
		 *
		 * @param panes - panes carrying raw weights.
		 * @returns panes with weights summing to one.
		 */
		function normaliseWeights(panes) {
			const total = panes.reduce((sum, pane) => sum + (pane.weight > 0 ? pane.weight : 1), 0);
			return panes.map((pane) => ({ ...pane, weight: (pane.weight > 0 ? pane.weight : 1) / total }));
		}

		/**
		 * 删掉一栏时，把它占的宽度**交给相邻那一栏**（左邻居优先）。
		 *
		 * 不能直接 filter 掉再 normaliseWeights——那会把剩下的栏按比例放大：
		 * 三栏 0.5/0.25/0.25 去掉最右，直接归一化变成 0.667/0.333，左栏莫名其妙变宽。
		 * 正确结果是 0.5/0.5。
		 */
		function removePaneGivingWeight(panes, removeId) {
			const index = panes.findIndex((pane) => pane.id === removeId);
			if (index < 0) return panes;
			const gone = panes[index];
			const rest = panes.filter((pane) => pane.id !== removeId);
			if (rest.length === 0) return panes;
			const goneWeight = gone.weight > 0 ? gone.weight : 1;
			const heir = index > 0 ? rest[index - 1] : rest[0];
			const withHeir = rest.map((pane) =>
				pane.id === heir.id ? { ...pane, weight: (pane.weight > 0 ? pane.weight : 1) + goneWeight } : pane
			);
			return normaliseWeights(withHeir);
		}

		/**
		 * 在 `at` 位置插入一个只放 `tab` 的新栏，宽度从相邻那栏分一半过来。
		 * 分栏与「拖到分隔条」共用同一条算宽度规则。
		 */
		function insertPaneWithTab(panes, at, tab, splitPaneId) {
			const index = Math.max(0, Math.min(at, panes.length));
			const neighbour = splitTargetOf(panes, index, splitPaneId);
			const neighbourWeight = neighbour !== void 0 && neighbour.weight > 0 ? neighbour.weight : 1;
			const half = neighbourWeight / 2;
			const pane = { id: newId("p"), tabs: [tab], activeTabId: tab.id, weight: half };
			const adjusted = panes.map((item) =>
				neighbour !== void 0 && item.id === neighbour.id ? { ...item, weight: half } : item
			);
			return {
				panes: normaliseWeights([...adjusted.slice(0, index), pane, ...adjusted.slice(index)]).slice(0, MAX_PANES),
				pane
			};
		}

		/**
		 * Which pane currently holds the session, if any.
		 *
		 * @param state - workspace state.
		 * @param sessionId - session to look for.
		 * @returns `{ pane, tab }` when already displayed.
		 */
		function findSession(state, sessionId) {
			for (const pane of state.panes) {
				const tab = pane.tabs.find((candidate) => candidate.sessionId === sessionId);
				if (tab !== void 0) return { pane, tab };
			}
			return void 0;
		}

		/**
		 * The rule the workspace follows when a session is opened:
		 * already displayed → focus it, never duplicate; otherwise write it into
		 * the target pane (replace the active tab, or append a new one).
		 *
		 * @param state - workspace state.
		 * @param sessionId - session to open.
		 * @param mode - "replace" (click) or "tab" (drop).
		 * @param paneId - target pane; defaults to the focused one.
		 * @returns next state.
		 */
		function openSession(state, sessionId, mode, paneId, workspaceId) {
			if (typeof sessionId !== "string" || sessionId === "") return state;
			const existing = findSession(state, sessionId);
			if (existing !== void 0) {
				return {
					...state,
					focusPaneId: existing.pane.id,
					panes: state.panes.map((pane) =>
						pane.id === existing.pane.id ? { ...pane, activeTabId: existing.tab.id } : pane
					)
				};
			}
			const targetId = paneId ?? state.focusPaneId;
			const target = state.panes.find((pane) => pane.id === targetId) ?? state.panes[0];
			if (target === void 0) {
				const pane = makePane(sessionId, workspaceId);
				return { panes: [pane], focusPaneId: pane.id };
			}
			const active = target.tabs.find((tab) => tab.id === target.activeTabId) ?? target.tabs[0];
			const panes = state.panes.map((pane) => {
				if (pane.id !== target.id) return pane;
				if (mode === "tab" || active === void 0) {
					const tab = makeTab(sessionId, workspaceId);
					return { ...pane, tabs: [...pane.tabs, tab], activeTabId: tab.id };
				}
				const tabs = pane.tabs.map((tab) => (tab.id === active.id ? { ...tab, sessionId } : tab));
				return { ...pane, tabs, activeTabId: active.id };
			});
			return { ...state, focusPaneId: target.id, panes };
		}

		/**
		 * Close one tab, moving focus to its neighbour.
		 *
		 * @param state - workspace state.
		 * @param paneId - owning pane.
		 * @param tabId - tab to close.
		 * @returns next state.
		 */
		function closeTab(state, paneId, tabId) {
			const owner = state.panes.find((pane) => pane.id === paneId);
			if (owner === void 0) return state;
			const index = owner.tabs.findIndex((tab) => tab.id === tabId);
			if (index < 0) return state;
			/* 锁定的标签不可关闭 —— 双击、中键、× 三条路最后都走这里，所以只需拦一处。 */
			if (owner.tabs[index].locked === true) return state;
			const tabs = owner.tabs.filter((tab) => tab.id !== tabId);
			if (tabs.length === 0) {
				/* The pane's last tab closed = that pane goes away (there is no ⊟ button
				   any more); the workspace always keeps at least one pane. */
				if (state.panes.length > 1) return closePane(state, paneId);
				return {
					...state,
					panes: state.panes.map((pane) =>
						pane.id === paneId ? { ...pane, tabs: [makeTab(null)], activeTabId: null } : pane
					)
				};
			}
			const nextActive = owner.activeTabId === tabId ? tabs[Math.min(index, tabs.length - 1)].id : owner.activeTabId;
			return {
				...state,
				panes: state.panes.map((pane) => (pane.id === paneId ? { ...pane, tabs, activeTabId: nextActive } : pane))
			};
		}

		/**
		 * Add an empty tab to a pane and focus it.
		 */
		function addBlankTab(state, paneId) {
			const panes = state.panes.map((pane) => {
				if (pane.id !== paneId) return pane;
				const tab = makeTab(null);
				return { ...pane, tabs: [...pane.tabs, tab], activeTabId: tab.id };
			});
			return { ...state, panes, focusPaneId: paneId };
		}

		/**
		 * Close a whole pane. The workspace always keeps at least one pane.
		 */
		function closePane(state, paneId) {
			if (state.panes.length <= 1) return state;
			/* 关掉一栏时把它的宽度交给邻居；直接 filter + 归一化会让剩下的栏一起变宽。 */
			const panes = removePaneGivingWeight(state.panes, paneId);
			const focusPaneId = panes.some((pane) => pane.id === state.focusPaneId) ? state.focusPaneId : panes[0].id;
			return { panes, focusPaneId };
		}

		/**
		 * 挑出「这次分栏要拆哪一栏」——也就是权重从谁身上劈一半。
		 *
		 * ⚠️ 不能简单用 `panes[at - 1]`：那个是**插入位的左邻居**，
		 * 只在「插到目标栏右侧」时恰好等于目标栏。
		 * 在目标栏**左侧**分栏时（at = 目标栏下标），`at - 1` 是目标栏的
		 * **左邻居**，会把左边那一栏拆开 —— 2026-11-07 用户实测：
		 * 两栏各 50%，拖到右栏左半边松手得到 25/25/50（左栏被拆了），
		 * 正确应是 50/25/25。
		 *
		 * @param panes - 分栏前的栏数组。
		 * @param at - 新栏的插入下标。
		 * @param splitPaneId - 要拆的那一栏的 id（分栏场景必传；重建/兜底场景可省略）。
		 * @returns 被拆的栏，或 undefined。
		 */
		function splitTargetOf(panes, at, splitPaneId) {
			if (typeof splitPaneId === "string" && splitPaneId !== "") {
				const explicit = panes.find((pane) => pane.id === splitPaneId);
				if (explicit !== void 0) return explicit;
			}
			return panes[at - 1] ?? panes[at] ?? void 0;
		}

		/**
		 * Insert a pane at `index` that shows `sessionId`.
		 */
		function insertPane(state, index, sessionId, splitPaneId) {
			if (state.panes.length >= MAX_PANES) return state;
			const pane = makePane(sessionId);
			/* 新栏从**相邻那一栏**手里分一半过来（不是取全局平均值）：
			   否则单栏分成两栏时会变成 0.667 / 0.333，左右宽度明显不一样。 */
			const neighbour = splitTargetOf(state.panes, index, splitPaneId);
			const neighbourWeight = neighbour !== void 0 && neighbour.weight > 0 ? neighbour.weight : 1;
			const half = neighbourWeight / 2;
			pane.weight = half;
			const adjusted = state.panes.map((item) => (neighbour !== void 0 && item.id === neighbour.id ? { ...item, weight: half } : item));
			const panes = normaliseWeights([...adjusted.slice(0, index), pane, ...adjusted.slice(index)]);
			return { panes, focusPaneId: pane.id };
		}

		/**
		 * Move a tab between panes (or into a brand new one).
		 */
		function moveTab(state, fromPaneId, tabId, toPaneId) {
			if (fromPaneId === toPaneId) return state;
			const from = state.panes.find((pane) => pane.id === fromPaneId);
			const tab = from?.tabs.find((candidate) => candidate.id === tabId);
			if (tab === void 0) return state;
			const panes = state.panes.map((pane) => {
				if (pane.id === fromPaneId) {
					const tabs = pane.tabs.filter((candidate) => candidate.id !== tabId);
					if (tabs.length === 0) return { ...pane, tabs: [makeTab(null)], activeTabId: null };
					const activeTabId = pane.activeTabId === tabId ? tabs[0].id : pane.activeTabId;
					return { ...pane, tabs, activeTabId };
				}
				if (pane.id === toPaneId) return { ...pane, tabs: [...pane.tabs, tab], activeTabId: tab.id };
				return pane;
			});
			return { ...state, panes, focusPaneId: toPaneId };
		}

		/**
		 * Take a tab out of its pane. Unlike closeTab/moveTab the emptied pane is
		 * dropped instead of being left behind with a blank tab — that is what makes
		 * "drag the last tab out of a pane" behave like Hermes: the pane goes away.
		 * The one exception is the last remaining pane, which always survives.
		 */
		function detachTab(state, paneId, tabId) {
			const source = state.panes.find((pane) => pane.id === paneId);
			const moved = source?.tabs.find((candidate) => candidate.id === tabId);
			if (moved === void 0) return null;
			const rest = source.tabs.filter((candidate) => candidate.id !== tabId);
			const without = state.panes
				.map((pane) => {
					if (pane.id !== paneId) return pane;
					if (rest.length === 0) return null;
					return {
						...pane,
						tabs: rest,
						activeTabId: pane.activeTabId === tabId ? rest[0].id : pane.activeTabId
					};
				})
				.filter((pane) => pane !== null);
			if (without.length === 0) {
				return { moved, panes: [{ ...source, tabs: [makeTab(null)], activeTabId: null }] };
			}
			/* 源栏被拖空了 → 它的宽度交给邻居，而不是让剩下的栏按比例放大。 */
			if (rest.length === 0) return { moved, panes: removePaneGivingWeight(state.panes, paneId), removed: true };
			return { moved, panes: normaliseWeights(without), removed: false };
		}

		/**
		 * Drop a tab somewhere. `side` "left"/"right" means the pointer was on an
		 * outer quarter, so the tab gets its own pane on that side. Without a side
		 * the tab simply joins the pane it was dropped on.
		 */
		function dropTab(state, fromPaneId, tabId, toPaneId, side) {
			const edge = side === "left" || side === "right";
			/* 单栏单标签拖到自己的边缘：以前当空操作（觉得「分出去等于没变化」）。
			   但 detachTab 会把原栏补一个空白新会话占位、拖走的标签进新栏 —— 这正是用户要的
			   「把一个标签分出去、旁边留个新会话页」，所以不再拦截，照常走下面的分栏。 */
			/* 拖到自己栏、又不是放到边缘 = 什么都不用做。
			   少了这句会先把标签 detach 掉、再把空栏回收，看起来像“凭空多了一栏”。 */
			if (!edge && fromPaneId === toPaneId) return state;
			const detached = detachTab(state, fromPaneId, tabId);
			if (detached === null) return state;
			if (edge && detached.panes.length < MAX_PANES) {
				const index = detached.panes.findIndex((pane) => pane.id === toPaneId);
				if (index >= 0) {
					/* 分栏 = 把**被拖到的那一栏**一分为二，两半等宽。
					   旧实现给新栏 weight=总权重/(n+1)、原栏保持原权重，归一化后变成
					   0.667/0.333 —— 左边明显比右边宽。 */
					const at = side === "left" ? index : index + 1;
					/* 拆**目标栏自己**（toPaneId）：左侧分栏时 at=index，
					   若按 at-1 取邻居会拆到左邻居身上。 */
					const split = insertPaneWithTab(detached.panes, at, detached.moved, toPaneId);
					return { panes: split.panes, focusPaneId: split.pane.id };
				}
			}
			// Plain move, or no room for another pane: join the target as a tab.
			const joined = detached.panes.map((pane) =>
				pane.id === toPaneId ? { ...pane, tabs: [...pane.tabs, detached.moved], activeTabId: detached.moved.id } : pane
			);
			if (joined.some((pane) => pane.id === toPaneId)) return { ...state, panes: joined, focusPaneId: toPaneId };
			/* 目标栏已经被 detach 掉了（拖自己栏唯一的标签到自己的边缘就是这种）：
			   必须在原位置给它重建一栏，**不能**像旧代码那样直接返回——那会把标签丢掉。 */
			const fromIndex = state.panes.findIndex((pane) => pane.id === fromPaneId);
			const fallbackAt = fromIndex < 0 ? detached.panes.length : Math.min(fromIndex, detached.panes.length);
			const rebuilt = insertPaneWithTab(detached.panes, fallbackAt, detached.moved);
			return { panes: rebuilt.panes, focusPaneId: rebuilt.pane.id };
		}

		/**
		 * 同一栏内把标签从 fromIndex 挪到 toIndex（toIndex 是插入位，按**移动前**的
		 * 顺序算，即 0..tabs.length）。移除自身后下标要减 1，否则往后拖会差一格。
		 */
		function reorderTab(state, paneId, tabId, toIndex) {
			return {
				...state,
				panes: state.panes.map((pane) => {
					if (pane.id !== paneId) return pane;
					const from = pane.tabs.findIndex((candidate) => candidate.id === tabId);
					if (from < 0) return pane;
					const tabs = pane.tabs.slice();
					const [moved] = tabs.splice(from, 1);
					const at = Math.max(0, Math.min(tabs.length, toIndex > from ? toIndex - 1 : toIndex));
					tabs.splice(at, 0, moved);
					return { ...pane, tabs };
				})
			};
		}
		//#endregion

		//#region services / hooks
		function rowLabel(row) {
			const candidate = row.displayTitle ?? row.title ?? row.name ?? row.cwd ?? row.id;
			const text = typeof candidate === "string" && candidate.trim() !== "" ? candidate.trim() : row.id;
			return typeof text === "string" ? text : "";
		}

		function sessionRows(snapshot) {
			const ids = Array.isArray(snapshot?.ids) ? snapshot.ids : [];
			const byId = snapshot?.byId ?? {};
			const rows = [];
			for (const id of ids) {
				const row = byId[id];
				if (row !== void 0 && row !== null) rows.push(row);
			}
			return rows;
		}

		function useSessionList(sessions) {
			const subscribe = react.useCallback(
				(listener) => {
					if (sessions === void 0) return () => {};
					try {
						return sessions.list.subscribe(listener);
					} catch {
						return () => {};
					}
				},
				[sessions]
			);
			const getSnapshot = react.useCallback(() => {
				if (sessions === void 0) return EMPTY_LIST;
				try {
					return sessions.list.getSnapshot() ?? EMPTY_LIST;
				} catch {
					return EMPTY_LIST;
				}
			}, [sessions]);
			return react.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
		}

		/**
		 * The workspace only needs a handful of fields per row: title, running flag
		 * and blank flag. Subscribing to the raw list would re-render every pane on
		 * every streamed token (the host rewrites projections constantly), which is
		 * what made the UI feel frozen while a session was running. This keeps the
		 * rows in a ref and only re-renders when the derived signature changes.
		 *
		 * @param sessions - the sessions service, possibly undefined.
		 * @returns a Map from session id to row.
		 */
		function useRowMap(sessions) {
			const [, force] = react.useReducer((n) => n + 1, 0);
			const mapRef = react.useRef(new Map());
			const signatureRef = react.useRef("");

			react.useEffect(() => {
				if (sessions === void 0) return;
				let list;
				try {
					list = sessions.list;
				} catch {
					return;
				}
				if (list === void 0) return;
				const read = () => {
					let snapshot;
					try {
						snapshot = list.getSnapshot();
					} catch {
						return;
					}
					const map = new Map();
					let signature = "";
					for (const row of sessionRows(snapshot)) {
						map.set(row.id, row);
						signature += `${row.id}|${rowLabel(row)}|${row.running === true ? 1 : 0}|${row.blank === true ? 1 : 0};`;
					}
					mapRef.current = map;
					if (signature !== signatureRef.current) {
						signatureRef.current = signature;
						force();
					}
				};
				read();
				let unsubscribe = () => {};
				try {
					unsubscribe = list.subscribe(read);
				} catch {
					/* a list without subscribe still renders once */
				}
				return () => {
					try {
						unsubscribe();
					} catch {
						/* ignore */
					}
				};
			}, [sessions]);

			return mapRef.current;
		}


		function makeReference(sessions, sessionId) {
			if (typeof sessionId !== "string" || sessionId === "") return void 0;
			/* ✅ 2026-11-23 定案（对照实验）：这里**不能**交回宿主的真 retain 句柄。
			   真句柄会被宿主当成「有挂载面在用」，工作区一卸载（进插件管理页）就可能
			   替我们把它释放掉 —— 那个会话随即从侧栏列表里消失（实测只剩一行）。
			   假壳子宿主不认识，反而安全；正文能不能显示取决于两件事，与引用形状无关：
			   ① retain 时必须带 facets.conversation（见 retainSession）；
			   ② SessionProvider 收到的是这个壳子 + 上面那份 facet。
			   1.0.55 就是这么工作的，实测两行都在、两栏都有正文。 */
			const USE_REAL_REFERENCE = false;
			if (USE_REAL_REFERENCE === true) {
				const entry = retainGuard.get(retainKey(sessionId, RETAIN_SOURCE));
				if (entry !== void 0 && entry.handle !== null && entry.handle !== void 0) return entry.handle;
			}
			let binding;
			try {
				binding = typeof sessions.binding === "function" ? sessions.binding(sessionId) : void 0;
			} catch {
				binding = void 0;
			}
			if (binding === void 0) return void 0;
			return { sessionId, binding };
		}

		/**
		 * Retain a session so the controller materialises a scope (and therefore a
		 * binding token). The reference is re-derived on every render from the live
		 * controller, so a dropped or re-materialised scope can never leave a stale
		 * owner token behind (which would throw inside the scope provider).
		 *
		 * Moving a tab between panes unmounts the old subtree before the new one
		 * mounts, so releasing straight to zero makes the host drop the binding and
		 * the incoming composer reports `conversation.input … resolved no binding`.
		 * A short grace window (and a refcount) keeps the binding alive across the
		 * gesture.
		 */
		const RELEASE_GRACE_MS = 500;
		const retainGuard = new Map();

		/* 引用计数的 key 带上 source：同一个会话可能同时被
		   "splitView"（普通标签）和 "mainView"（焦点栏激活标签）各保留一次，
		   两者必须各自独立计数、独立释放，否则释放其中一个会连带另一个。 */
		function retainKey(sessionId, source) {
			return `${source}::${sessionId}`;
		}

		function retainSession(sessions, sessionId, source) {
			const src = typeof source === "string" && source !== "" ? source : RETAIN_SOURCE;
			const key = retainKey(sessionId, src);
			let entry = retainGuard.get(key);
			if (entry === void 0) {
				entry = { count: 0, timer: null, handle: null, sessionId, source: src };
				retainGuard.set(key, entry);
			}
			if (entry.timer !== null) {
				clearTimeout(entry.timer);
				entry.timer = null;
			}
			entry.count += 1;
			if (entry.handle === null) {
				try {
					/* ⚠️ 0.2.3 关键：宿主自己给「独立会话视图」retain 时带了
					   `facets: { conversation: true }`（见 ui-sidebar-right 的 SidebarSessionView）。
					   不带这个 facet，控制器不会为这个会话物化「对话」这一面 →
					   我们栏里的正文拿不到会话内容，回退成宿主当前会话，于是
					   「只有焦点栏有正文、别的栏全空」。这是 1.0.60 只换 reference 形状
					   没解决的那一半原因。 */
					entry.handle = sessions.retain(sessionId, { source: src, facets: { conversation: true } });
				} catch (error) {
					entry.count -= 1;
					if (entry.count <= 0) retainGuard.delete(key);
					throw error;
				}
			}
		}

		function releaseSession(sessionId, source) {
			const src = typeof source === "string" && source !== "" ? source : RETAIN_SOURCE;
			const key = retainKey(sessionId, src);
			const entry = retainGuard.get(key);
			if (entry === void 0) return;
			entry.count -= 1;
			if (entry.count > 0) return;
			if (entry.timer !== null) clearTimeout(entry.timer);
			entry.timer = setTimeout(() => {
				const current = retainGuard.get(key);
				if (current === void 0 || current.count > 0) return;
				retainGuard.delete(key);
				try {
					current.handle?.release?.();
				} catch {
					/* already released */
				}
			}, RELEASE_GRACE_MS);
		}

		function useSessionReference(sessions, sessionId) {
			const [, bump] = react.useReducer((n) => n + 1, 0);

			react.useEffect(() => {
				if (sessions === void 0 || typeof sessionId !== "string" || sessionId === "") return;
				let held = false;
				let unsubscribe;
				let disposed = false;
				let attempts = 0;
				let timer = null;

				// Right after a reload the controller may not know the session yet, so a
				// single attempt would leave the tab permanently empty. Retry briefly.
				const acquire = () => {
					if (disposed) return;
					try {
						retainSession(sessions, sessionId);
						held = true;
					} catch (error) {
						attempts += 1;
						if (attempts > 40) {
							console.warn("[split-view] retain failed:", error);
							return;
						}
						timer = setTimeout(acquire, 250);
						return;
					}
					try {
						unsubscribe = sessions.retainInfo(sessionId).subscribe(() => bump());
					} catch {
						unsubscribe = void 0;
					}
					bump();
				};

				acquire();

				return () => {
					disposed = true;
					if (timer !== null) clearTimeout(timer);
					if (typeof unsubscribe === "function") {
						try {
							unsubscribe();
						} catch {
							/* already gone */
						}
					}
					if (held) releaseSession(sessionId);
				};
			}, [sessions, sessionId]);

			const reference = makeReference(sessions, sessionId);
			/* [diag] 0.2.3 绑定问题的现场取证：每栏每个会话只打一次。 */
			try {
				if (typeof window !== "undefined") {
					const kind = reference === void 0 ? "none" : typeof reference.release === "function" || typeof reference.ready !== "undefined" || reference.handle !== void 0 ? "retain" : "shell";
					const key = String(sessionId) + "|" + kind;
					window.__dsvDiag = window.__dsvDiag ?? new Set();
					if (!window.__dsvDiag.has(key)) {
						window.__dsvDiag.add(key);
						if (window.__dsvDiagOn === true) console.warn("[split-view:diag] reference", { sessionId, kind, hasBinding: reference !== void 0 && reference.binding !== void 0, keys: reference === void 0 ? [] : Object.keys(reference) });
					}
				}
			} catch {
				/* 忽略 */
			}
			return { reference, status: reference === void 0 ? "pending" : "ready" };
		}
		//#endregion

		//#region components
		/**
		 * Keeps one pane's failure inside that pane instead of blanking the shell.
		 */
		class PaneBoundary extends react.Component {
			constructor(props) {
				super(props);
				this.state = { error: null };
			}
			static getDerivedStateFromError(error) {
				return { error };
			}
			componentDidCatch(error) {
				try {
					console.warn("[split-view] pane crashed:", error);
				} catch {
					/* ignore */
				}
			}
			render() {
				if (this.state.error !== null) {
					const message = this.state.error?.message ?? String(this.state.error);
					return h("div", { className: "dsv-empty" }, t("该标签页渲染失败：{0}", [message]));
				}
				return this.props.children;
			}
		}

		/**
		 * Last-resort guard around the whole workspace: if it cannot render at all,
		 * hand the main view back to the host's own conversation panel so the user is
		 * never left staring at an empty screen.
		 */
		class WorkspaceBoundary extends react.Component {
			constructor(props) {
				super(props);
				this.state = { error: null };
			}
			static getDerivedStateFromError(error) {
				return { error };
			}
			componentDidCatch(error) {
				try {
					console.warn("[split-view] workspace crashed:", error);
				} catch {
					/* ignore */
				}
			}
			render() {
				if (this.state.error === null) return this.props.children;
				const message = this.state.error?.message ?? String(this.state.error);
				return h(
					"div",
					{ className: "dsv-empty" },
					h("div", null, t("多栏视图渲染失败：{0}", [message])),
					h(
						"button",
						{
							type: "button",
							className: "dsv-btn",
							style: { marginTop: "10px", padding: "4px 10px", border: "1px solid currentColor", borderRadius: "6px" },
							onClick: () => {
								try {
									service("layout")?.selectPanel?.(NATIVE_PANEL);
								} catch {
									/* nothing else to try */
								}
							}
						},
						t("回到单栏视图")
					)
				);
			}
		}

		/**
		 * The conversation body of one tab: the host's own content factory, bound to
		 * the tab's session through the scope provider.
		 */
		/* ── 1.0.49 诊断工具：把一个窗格里「轮次导航条」的现状拍成快照 ───────────────
		   只读 DOM 与计算样式，不改任何东西。写进 localStorage 的 `dsv-rail-diag`，
		   由台式机读 Electron 的 leveldb 取证（用户不用做任何操作）。 */
		const RAIL_DIAG_KEY = "dsv-rail-diag";
		const roundPx = (value) => (typeof value === "number" && Number.isFinite(value) ? Math.round(value) : null);
		const rectOf = (element) => {
			if (element === null || element === void 0) return null;
			const rect = element.getBoundingClientRect();
			return { w: roundPx(rect.width), h: roundPx(rect.height), x: roundPx(rect.left), y: roundPx(rect.top) };
		};
		/* 从 DOM 节点摸到 React fiber，沿 return 链找 useChatReading 的 state
		   （形状固定为 { initialized, followingTail, activeTurn }）。这是唯一能在
		   initialized 为假时区分「没渲染」和「渲染了被藏起来」的办法。 */
		function readingStateOf(node) {
			if (node === null || node === void 0) return null;
			try {
				const key = Object.keys(node).find((name) => name.startsWith("__reactFiber$"));
				if (key === void 0) return null;
				let fiber = node[key];
				for (let depth = 0; fiber !== null && fiber !== void 0 && depth < 80; depth += 1, fiber = fiber.return) {
					let hook = fiber.memoizedState;
					for (let slot = 0; hook !== null && hook !== void 0 && typeof hook === "object" && slot < 40; slot += 1, hook = hook.next) {
						const state = hook.memoizedState;
						if (state !== null && typeof state === "object" && typeof state.initialized === "boolean" && typeof state.followingTail === "boolean") {
							return {
								initialized: state.initialized,
								followingTail: state.followingTail,
								activeTurn: state.activeTurn ?? null
							};
						}
					}
				}
			} catch {
				/* 宿主内部结构变了就放弃这一项，不影响其它诊断 */
			}
			return null;
		}
		function railDiagOf(paneEl) {
			const slot = paneEl.querySelector('.dsv-tab-slot[data-active="1"]');
			const scroller = slot === null ? null : slot.querySelector("[data-conversation-scroll]");
			const flow = slot === null ? null : slot.querySelector("[data-chat-flow]");
			const nav = slot === null ? null : slot.querySelector("nav");
			const root = flow === null ? null : flow.parentElement === null ? null : flow.parentElement.parentElement;
			const navStyle = nav === null ? null : getComputedStyle(nav);
			const scrollerStyle = scroller === null ? null : getComputedStyle(scroller);
			return {
				slot: rectOf(slot),
				scroller:
					scroller === null
						? null
						: {
								rect: rectOf(scroller),
								clientH: scroller.clientHeight,
								scrollH: scroller.scrollHeight,
								scrollTop: roundPx(scroller.scrollTop),
								viewportVar: scrollerStyle.getPropertyValue("--dsh-conversation-viewport-height").trim(),
								composerVar: scrollerStyle.getPropertyValue("--dsh-composer-height").trim()
							},
				flow: rectOf(flow),
				followingTailAttr: root === null ? null : root.hasAttribute("data-chat-following-tail"),
				nav:
					nav === null
						? null
						: {
								rect: rectOf(nav),
								buttons: nav.querySelectorAll("button[data-index]").length,
								display: navStyle.display,
								visibility: navStyle.visibility,
								maxHeight: navStyle.maxHeight,
								height: navStyle.height,
								top: navStyle.top,
								band: navStyle.getPropertyValue("--turn-rail-band").trim()
							},
				reading: readingStateOf(flow)
			};
		}
		function writeRailDiag(entry) {
			try {
				const storage = window.localStorage;
				if (storage === null || storage === void 0) return;
				let list = [];
				const raw = storage.getItem(RAIL_DIAG_KEY);
				if (typeof raw === "string" && raw !== "") {
					try {
						const parsed = JSON.parse(raw);
						if (Array.isArray(parsed)) list = parsed;
					} catch {
						/* 旧值坏了就覆盖 */
					}
				}
				list.push(entry);
				while (list.length > 12) list.shift();
				storage.setItem(RAIL_DIAG_KEY, JSON.stringify(list));
			} catch {
				/* localStorage 不可用就算了，不影响功能 */
			}
		}

		/* 宿主那两个 CSS 变量是它在 composer seat 的 ResizeObserver 里写的：
		   `--dsh-conversation-viewport-height` = scroller.clientHeight、
		   `--dsh-composer-height` = seat.offsetHeight。标签槽被 `display:none` 时它量到 0px
		   并写了下去，之后就没人再量（1.0.49 的取证里两栏都读到 `0px` / `0px`），
		   `--turn-rail-band` 于是变成 `calc(0px - 0px)`，导航条的 max-height 也被压成 0。
		   这里按宿主同样的口径补写一次，只在不一致时写，幂等，不改别的样式。 */
		function syncPaneRailVars(paneEl) {
			const slot = paneEl.querySelector('.dsv-tab-slot[data-active="1"]');
			if (slot === null) return;
			const scroller = slot.querySelector("[data-conversation-scroll]");
			if (scroller === null) return;
			const viewport = scroller.clientHeight;
			if (viewport <= 0) return;
			const seat = scroller.querySelector("[data-composer-seat]");
			const composer = seat === null ? 0 : seat.offsetHeight;
			const computed = getComputedStyle(scroller);
			const read = (name) => {
				const value = parseFloat(computed.getPropertyValue(name));
				return Number.isFinite(value) ? value : null;
			};
			if (read("--dsh-conversation-viewport-height") !== viewport) {
				scroller.style.setProperty("--dsh-conversation-viewport-height", `${viewport}px`);
			}
			if (read("--dsh-composer-height") !== composer) {
				scroller.style.setProperty("--dsh-composer-height", `${composer}px`);
			}
		}

		function TabContent(props) {
			const { sessionId, hero, sessions, renderFactorySlot, SessionProvider, renderSlot, viewBarOn, active } = props;
			const { reference, status } = useSessionReference(sessions, sessionId);
			const phase = hero ? "hero" : "active";
			/* The host's own conversation panel is a slot entry in `main.conversation`
			   (client-ui-conversation). That entry is what declares `conversation.header`
			   — i.e. the title, the 标准模式/费用明细/子智能体 chips and the
			   对话/轨迹/上下文/编队 strip — and it receives the same prop bag this entry
			   gets. Rendering it per pane gives a COMPLETE session (header + body +
			   composer) in every pane, which is what the split view is supposed to be,
			   instead of the bare content factory that silently dropped the header.
			   The lookup must stay ABOVE every early return: a hook after a conditional
			   return changes the hook count and React throws #310. */
			const hostPanel = react.useMemo(() => {
				try {
					const slots = service("slots");
					const list = slots?.entriesOfSlot?.("main.conversation") ?? [];
					for (const entry of list) {
						if (typeof entry?.component === "function") return entry.component;
					}
				} catch (error) {
					if (typeof window !== "undefined") {
						window.__dsvHeadDebug = window.__dsvHeadDebug ?? [];
						window.__dsvHeadDebug.push({ panel: String(error?.message ?? error) });
					}
				}
				return null;
			}, []);

			/* The `conversation` panel entry in `main` is just
			   `({ renderSlot }) => renderSlot("main.conversation", {})`. That entry OWNS
			   the `main.conversation` child slot, so calling it from inside our own
			   SessionProvider lets the host do its normal session-scope prop injection:
			   we do not have to forge useSession/useProjection any more. */
			const hostConversation = react.useMemo(() => {
				try {
					const slots = service("slots");
					for (const entry of slots?.entriesOfSlot?.("main") ?? []) {
						const key = entry?.options?.key ?? entry?.key;
						if (key === "conversation" && typeof entry?.component === "function") return entry.component;
					}
				} catch {}
				return null;
			}, []);

			const paneId = react.useContext(PaneIdCtx);

			/* ── 1.0.49：轮次导航条在窗格里不出现的取证 + 修正刺激 ──────────────────
			   宿主源码（app.asar → dsh-client-ui-chat/lib/client.js）里，那条短横线要同时满足：
			     1) `scroll.initialized === true` 才渲染 TurnNavigator（第 3622 行）；
			     2) `items.length >= 2`，只有一轮会话时组件自己 `return null`（第 434 行）；
			     3) `.frame` 在容器宽度 ≤900px 时被宿主 `@container` 设为 display:none。

			   而滚动的所有权是这样的：`ChatViewport.attach()` 把 scroll/scrollend 监听器挂在
			   `list.closest("[data-conversation-scroll]")` 上，`onScroll` 第一行就
			   `if (event.target !== this.elements.scroller) return`。1.0.47 的补敲打在
			   `[data-chat-flow].parentElement` 上 —— 那是 `div.scroll`（列表壳，不滚动），
			   既不是监听器所在的元素，改它的 scrollTop 也不产生任何滚动事件：
			   synthetic scroll 与「8px 真滚动」双双落空，所以怎么补都没用。

			   1.0.49 对准真正的滚动容器 `[data-conversation-scroll]`，并逐级升级刺激强度：
			   scroll 事件 → scrollend 事件 → 1px 真滚动（下一帧还原）。每一步都把
			   「有没有出现短横线、React 侧 reading 状态」写进 localStorage 的
			   `dsv-rail-diag`，这样修不修得好都有据可查，不靠猜。 */
			react.useEffect(() => {
				/* 只对「本栏当前显示的那个标签」做一次：隐藏的 slot 是 display:none，
				   量出来的高度全是 0，去戳它也没有意义，只会刷出错误结论。 */
				if (active !== true || sessionId === null) return;
				const paneEl = paneId === null || paneId === void 0 ? null : document.querySelector(`.dsv-pane[data-pane-id="${paneId}"]`);
				if (paneEl === null) return;
				const slotOf = () => paneEl.querySelector('.dsv-tab-slot[data-active="1"]');
				const scrollerOf = () => {
					const slot = slotOf();
					return slot === null ? null : slot.querySelector("[data-conversation-scroll]");
				};
				/* 先修变量：band 是 0 的时候，哪怕 display 放开了，导航条的高度上限仍然是 0。 */
				syncPaneRailVars(paneEl);
				let variablesObserver = null;
				const scrollerForVars = scrollerOf();
				if (scrollerForVars !== null && typeof ResizeObserver === "function") {
					const seatForVars = scrollerForVars.querySelector("[data-composer-seat]");
					variablesObserver = new ResizeObserver(() => syncPaneRailVars(paneEl));
					variablesObserver.observe(scrollerForVars);
					if (seatForVars !== null) variablesObserver.observe(seatForVars);
				}
				const railCount = () => {
					const slot = slotOf();
					return slot === null ? 0 : slot.querySelectorAll("nav button[data-index]").length;
				};
				const entry = {
					at: new Date().toISOString(),
					version: PLUGIN_VERSION,
					paneId,
					sessionId,
					before: railDiagOf(paneEl),
					steps: []
				};
				let stopped = false;
				let timer = 0;
				const finish = (result) => {
					if (stopped) return;
					stopped = true;
					window.clearTimeout(timer);
					entry.result = result;
					entry.after = railDiagOf(paneEl);
					writeRailDiag(entry);
				};
				if (railCount() > 0) {
					finish("already");
					return () => {
						stopped = true;
					};
				}
				const step = (index) => {
					if (stopped) return;
					if (index >= 18) {
						finish("timeout");
						return;
					}
					/* 变量在标签切换 / 拖动分隔条后可能又被打回 0px，每轮补一次。 */
					syncPaneRailVars(paneEl);
					const kind = ["scroll", "scrollend", "real"][index % 3];
					const slot = slotOf();
					const scroller = scrollerOf();
					if (scroller !== null) {
						if (kind === "scroll") scroller.dispatchEvent(new Event("scroll"));
						else if (kind === "scrollend") scroller.dispatchEvent(new Event("scrollend"));
						else {
							const before = scroller.scrollTop;
							const target = before > 8 ? before - 6 : before + 6;
							scroller.scrollTop = target;
							window.requestAnimationFrame(() => {
								scroller.scrollTop = before;
							});
						}
					}
					timer = window.setTimeout(() => {
						if (stopped) return;
						const rail = railCount();
						entry.steps.push({
							kind,
							rail,
							reachedScroller: scroller !== null,
							reading: readingStateOf(slot === null ? null : slot.querySelector("[data-chat-flow]"))
						});
						if (rail > 0) {
							finish(kind);
							return;
						}
						step(index + 1);
					}, 320);
				};
				timer = window.setTimeout(() => step(0), 420);
				return () => {
					stopped = true;
					window.clearTimeout(timer);
					if (variablesObserver !== null) variablesObserver.disconnect();
				};
			}, [
				active,
				sessionId,
				paneId
			]);

if (typeof renderFactorySlot !== "function") return h("div", { className: "dsv-empty" }, t("这个版本没有提供会话内容区域"));

			// A blank tab is the host's own "new session" page: the content factory
			// rendered with no session in scope, which is exactly what the native
			// panel shows before the first message.
			if (sessionId === null) {
				return h(
					PaneBoundary,
					null,
					renderFactorySlot(CONTENT_FACTORY, { variant: "embedded", phase: "hero", hero: true })
				);
			}
			if (sessions === void 0) return h("div", { className: "dsv-empty" }, t("sessions 服务不可用"));
			if (reference === void 0) {
				return h("div", { className: "dsv-empty" }, status === "pending" ? t("正在打开会话…") : t("该会话暂时没有可用的绑定"));
			}
			if (typeof SessionProvider !== "function") return h("div", { className: "dsv-empty" }, t("这个版本没有提供会话上下文"));

			/* Why the host's own header is not rendered here (2026-11-07 调查结论):
			   宿主的会话头是 `conversation.header`，它由 `main.conversation` 那个面板条目
			   （ConversationRoot）声明并渲染；而 renderSlot 只允许渲染“本条目自己声明的子槽”，
			   直接调 renderSlot('conversation.header') 会抛
			   `slot 'conversation.header' is not declared by this entry's children`。
			   把该槽声明成自己的子槽更糟：槽名只能由属主声明一次，重复声明会让
			   web boot 整体失败（14 entries did not activate）。
			   直接渲染 ConversationRoot/ConversationHeader 组件则会抛
			   `useSession is not a function`——宿主的 prop 解析器会按条目契约注入
			   useSession/useProjection 这类钩子，而本插件的条目契约里没有它们，
			   我们也无法从外部伪造。所以每个栏里保留的是 conversation.content 工厂
			   （消息、输入框、上下文统计、费用明细都在里面），只缺最上面那一条
			   标题/模式/子智能体导航条。 */
			/* Route 3 (2026-11-07) 也失败了，记在这里免得再走一遍：
			   把 `main` 里 key=conversation 的那个面板组件（它自己就是
			   `({ renderSlot }) => renderSlot("main.conversation", {})`）拿到我们树里渲染，
			   想着让宿主替我们做会话作用域注入——不行。renderSlot 的授权是**按条目**绑定的：
			   我们拿到的是自己条目的 renderSlot，它只允许渲染本条目声明的子槽，于是抛
			   `slot 'main.conversation' is not declared by this entry's children`。
			   换句话说，宿主的面板条目自带的那个 renderSlot 只存在于它自己被渲染的那一次，
			   外部拿不到；而 `main.conversation` 的属主只能是 `conversation` 条目。
			   结论：在现有宿主契约下，插件无法把原生会话头挂进自己的栏里，
			   除非宿主把 `main` 改成会话作用域（或提供一个能在 SessionProvider 里
			   渲染 `conversation.header` 的入口）。 */
			return h(
				PaneBoundary,
				null,
				h(
					SessionProvider,
					{ session: reference },
					/* 视图条开启时用我们自己的 views 实现替换宿主默认的，
					   这样用户在本栏切换的视图才会真的生效；关掉时完全走宿主原路。 */
					viewBarOn === true
						? renderFactorySlot(CONTENT_FACTORY, { variant: "embedded", phase, hero }, { slots: { views: PaneViews } })
						: renderFactorySlot(CONTENT_FACTORY, { variant: "embedded", phase, hero })
				)
			);
		}

		/**
		 * The host's own session header — title, the 标准模式/费用明细/子智能体 chips and
		 * the 对话·轨迹·上下文·编队 tab strip. Rendering `conversation.session.header`
		 * inside the pane's session scope is what keeps those other plugins working
		 * in every pane and every tab; without it a pane loses them entirely.
		 *
		 * ⚠️ 目前**没有调用点**。2026-12-02 实测（0.2.2-rc.1）：即使把它挂进
		 * `SessionProvider` 子树，组件也只渲染出一个空 div（height 0、零个视图标签）。
		 * 原因：`conversation.session.header` 条目的 owner props（useConversationViews /
		 * useStore / selectView / setPinned …）是宿主按**条目契约**注入的，不在
		 * HOST_SLOT_PROPS 里，外部拿不到；详见 ISSUE-session-scope.md 的 route 3。
		 * 也就是说 Issue #2 的「缺少会话头」不是漏挂，而是宿主契约不允许，
		 * 需要在宿主侧给非 Conversation 面板一个会话作用域入口才能根治。
		 */
		function SessionHead(props) {
			const { sessionId } = props;
			/* `renderSlot` is only allowed to render slots that the calling entry
			   declares as children, so the host's header slot is off limits (it
			   throws "slot 'conversation.header' is not declared by this entry's
			   children", and declaring it ourselves breaks the whole boot). The
			   registry entry, however, keeps the component itself — rendering that
			   component inside the pane's session scope gives every pane the real
			   title, the 标准模式/费用明细/子智能体 chips and the
			   对话/轨迹/上下文/编队 strip, i.e. whatever the other plugins do. */
			const host = react.useMemo(() => {
				try {
					const slots = service("slots");
					for (const name of ["conversation.header", "conversation.session.header"]) {
						const list = slots?.entriesOfSlot?.(name) ?? [];
						for (const entry of list) {
							if (typeof entry?.component === "function") return { name, component: entry.component };
						}
					}
				} catch (error) {
					if (typeof window !== "undefined") {
						window.__dsvHeadDebug = window.__dsvHeadDebug ?? [];
						window.__dsvHeadDebug.push({ error: String(error?.message ?? error) });
					}
				}
				return null;
			}, []);
			if (host === null) return null;
			/* The header component is a normal slot entry, so it expects the hook props
			   the host injects into every entry (useSessionStatus, useWorkspaces, …).
			   Pass ours through; anything it needs that we do not have will show up as
			   a HeadBoundary warning instead of taking the pane down. */
			const passed = HOST_SLOT_PROPS === null ? { sessionId } : { ...HOST_SLOT_PROPS, sessionId };
			return h("div", { className: "dsv-sessionhead" }, h(HeadBoundary, null, h(host.component, passed)));
		}

		/** A failed host header must never take the pane down with it. */
		class HeadBoundary extends react.Component {
			constructor(props) {
				super(props);
				this.state = { failed: false };
			}
			static getDerivedStateFromError() {
				return { failed: true };
			}
			componentDidCatch(error) {
				if (typeof console !== "undefined") console.warn("[split-view] 会话头渲染失败:", error);
			}
			render() {
				return this.state.failed === true ? null : this.props.children;
			}
		}

		/**
		 * The conversation subtree is the expensive part; memo keeps a tab's body
		 * from re-rendering when only the tab strip or the focus changed.
		 */
		const TabContentMemo = react.memo(TabContent);

		/**
		 * Which outer sliver of the CONVERSATION BODY the pointer sits in. Dropping
		 * there means "put a pane on that side" (the Hermes gesture); anywhere else —
		 * the whole tab strip, the middle of the body — means "open a tab here".
		 * The sliver is deliberately narrow: 25% of a half-width pane is a big target,
		 * so panes used to multiply whenever the pointer was merely near an edge.
		 * 2026-11-07 用户定的边界：外侧 20%（0.2 / 0.8）。
		 */
		function dropSideIn(node, clientX) {
			if (node === null || node === void 0) return null;
			try {
				const rect = node.getBoundingClientRect();
				if (!(rect.width > 0)) return null;
				const ratio = (clientX - rect.left) / rect.width;
				if (ratio < 0.2) return "left";
				if (ratio > 0.8) return "right";
				return null;
			} catch {
				return null;
			}
		}

		/**
		 * Paints the edge the drop would split on. The attribute lives on the pane
		 * element, so hovering the strip and hovering the body look the same.
		 */
		function markDropSide(event) {
			const origin = event.currentTarget;
			const pane = origin instanceof Element ? (origin.closest(".dsv-pane") ?? origin) : null;
			if (!(pane instanceof Element)) return null;
			/* Measure the conversation body, not the whole pane: the pane's rect includes
			   the 45 px tab strip, which would otherwise turn the strip's outer ends into
			   split targets again. */
			const area = pane.querySelector(".dsv-body") ?? pane;
			const side = dropSideIn(area, event.clientX);
			pane.dataset.drop = "1";
			if (side === null) delete pane.dataset.dropSide;
			else pane.dataset.dropSide = side;
			return side;
		}

		/**
		 * 指针是否正落在某个标签上。
		 *
		 * 为什么必须单独判：栏窄的时候（比如三栏时的 25%），标签群几乎贴着栏的左缘，
		 * 拖到**标签上**也会被 markDropSide 算成「左侧 20% 边缘」→ 误判成分栏。
		 * 标签是有明确边界的可交互元素，落在它上面就应该是「加进这一栏」。
		 */
		function tabAtPoint(headerEl, clientX, clientY) {
			if (headerEl === null || headerEl === void 0) return false;
			const strip = headerEl.querySelector(".dsv-tabs");
			if (strip === null) return false;
			for (const node of strip.querySelectorAll(".dsv-tab")) {
				if (node.getAttribute("data-ghost") === "1") continue;
				const rect = node.getBoundingClientRect();
				if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) return true;
			}
			return false;
		}

		/** 标签群实际占用的水平范围（第一个标签左缘 .. 最后一个标签右缘）。 */
		function tabSpanAt(headerEl) {
			if (headerEl === null || headerEl === void 0) return null;
			const strip = headerEl.querySelector(".dsv-tabs");
			if (strip === null) return null;
			const tabs = [...strip.querySelectorAll(".dsv-tab")].filter((node) => node.getAttribute("data-ghost") !== "1");
			if (tabs.length === 0) return null;
			const first = tabs[0].getBoundingClientRect();
			const last = tabs[tabs.length - 1].getBoundingClientRect();
			return { left: first.left, right: last.right };
		}

		/**
		 * 标签条上指针是否已经「拖出标签群」。群内（留 SLACK 容差）一律算排序——
		 * 否则想把标签排到第一个就没法拖了；只有拖出去才谈得上分栏。
		 * 2026-11-07 用户要求：同栏 a、b，把 b 拖远一些要能触发分栏。
		 */
		const TAB_SPAN_SLACK = 24;

		function outsideTabSpan(headerEl, clientX) {
			const span = tabSpanAt(headerEl);
			if (span === null) return false;
			return clientX < span.left - TAB_SPAN_SLACK || clientX > span.right + TAB_SPAN_SLACK;
		}

		/**
		 * 标签条上的插入位（0..标签数），按**移动前**的顺序算：取指针左侧最近的
		 * 那个标签的右半边作为分界。返回下标表示「插到第 index 个前面」。
		 */
		function insertIndexAt(headerEl, clientX) {
			if (headerEl === null || headerEl === void 0) return 0;
			const strip = headerEl.querySelector(".dsv-tabs");
			if (strip === null) return 0;
			const tabs = [...strip.querySelectorAll(".dsv-tab")].filter((node) => node.getAttribute("data-ghost") !== "1");
			for (let index = 0; index < tabs.length; index++) {
				const rect = tabs[index].getBoundingClientRect();
				if (clientX < rect.left + rect.width / 2) return index;
			}
			return tabs.length;
		}

		/**
		 * 清掉所有栏上的投放高亮标记（data-drop / data-dropSide）。
		 * 拖拽结束时统一扫一遍：只在 onDragLeave 里清不够——指针被拖到窗口外松手、
		 * 或落在没有处理器的元素上时，onDragLeave 不一定会来，蓝色虚线就永久留下了。
		 */
		function clearAllDropMarks() {
			for (const node of document.querySelectorAll(".dsv-pane[data-drop]")) {
				delete node.dataset.drop;
			}
			for (const node of document.querySelectorAll(".dsv-pane[data-drop-side]")) {
				delete node.dataset.dropSide;
			}
		}

		function clearDropSide(event) {
			const origin = event.currentTarget;
			const pane = origin instanceof Element ? (origin.closest(".dsv-pane") ?? origin) : null;
			if (!(pane instanceof Element)) return;
			delete pane.dataset.dropSide;
			delete pane.dataset.drop;
		}

		/**
		 * 侧栏折叠时，标签条左侧必须让出的宿主控件宽度。
		 *
		 * 窗口最顶那一行（y=0~40）左侧是宿主自己画的 caption 控件：「收起/展开侧边栏」按钮、
		 * 折叠时才出现的「新建会话」，以及 Desktop preload 注入的应用菜单
		 * （`[data-windows-menu]`，shadow DOM，`left: var(--dsh-windows-menu-start)`，
		 * 展开 48px / 折叠 84px）。标签条是 `position:fixed` + `z-index:60` 贴在最顶端那一行，
		 * 侧栏一折叠，栏就贴到窗口左缘（left=0），整条铺过去会把它们压在底下——看不见也点不到。
		 *
		 * 让出的宽度按宿主元素实时量，不写常数（宿主换布局、改菜单起点时自动跟随）。
		 * 竖排模式（`.dsv-panes[data-narrow="1"]`）下 header 回到 static、不再覆盖那一行，返回 0。
		 *
		 * @param paneEl - 当前栏的根元素
		 * @returns 需要右移并收窄的像素数；侧栏展开或竖排时返回 0
		 */
		function paneLeftGuard(paneEl) {
			const panes = document.querySelector(".dsv-panes");
			if (panes !== null && panes.getAttribute("data-narrow") === "1") return 0;
			const rect = paneEl === null || paneEl === void 0 ? null : paneEl.getBoundingClientRect();
			if (rect === null || !(rect.left <= 8)) return 0;
			const menu = document.querySelector("[data-windows-menu]");
			if (menu === null) return 0;
			return Math.max(0, Math.round(menu.getBoundingClientRect().right) + 8 - rect.left);
		}

		/* ===== 拖放定向：只让「指针所在那一栏」的 composer 接住掉进来的文件 =====
		 *
		 * 宿主的 ComposerAttachments 每渲染一个实例就往 document 上装一套 dragenter/drop
		 * 监听器，而它的 canAcceptDrop 只看会话自身状态
		 * （!uploadDenied && (subagent===null||continuable) && !locked && !machineBusy && addFiles!==undefined），
		 * 完全不看这一栏是不是用户要放的那一栏。多栏并排时一次 drop 会被 N 个 composer
		 * 全部接住 → 每个栏的草稿里都出现同一个文件。
		 *
		 * 这里注册宿主的 `conversation.input.attachments` 槽位（kind:single，可被插件覆盖），
		 * 拖动期间只让落点所在栏渲染宿主原组件，其余栏返回 null —— 它们连监听器都不会装。
		 * 拿不到宿主原组件时（宿主升级改了槽位形状）不注册，行为退回宿主默认，不会更差。 */

		/** 拖动期间落点所在栏的 id；null = 当前没有拖动。 */
		let DROP_PANE_ID = null;
		/** 是否正在拖文件（决定「宿主附件组件要不要卸载」和「栏高亮」）。 */
		let DRAG_ACTIVE = false;
		/** 落点变化的订阅者（槽位组件用它触发重渲染）。 */
		const DROP_SUBSCRIBERS = new Set();
		/** paneId → 该栏 composer 的 onAddFiles（宿主组件卸载前记下来，drop 时直接调）。 */
		const PANE_INTAKE = new Map();
		/** 宿主原来的附件组件（覆盖槽位前从注册表里取出来的引用）。 */
		let HOST_ATTACHMENTS = null;
		/** 宿主那份注册的注入值（`readFileDrag` 等）—— 直接调用宿主组件的 inject，免得到处找服务。 */
		let HOST_ATTACH_INJECT = {};

		/** 当前组件树属于哪一栏（Pane 渲染内容时用 Provider 注入）。 */
		const PaneIdCtx = react.createContext(null);

		/** 通知所有订阅者（槽位组件重渲染）。 */
		function notifyDropSubscribers() {
			for (const fn of [...DROP_SUBSCRIBERS]) {
				try {
					fn();
				} catch {
					/* 单个订阅者出错不影响别的 */
				}
			}
		}

		/**
		 * 开关「正在拖文件」。
		 *
		 * 它和「落点在哪一栏」必须分开：拖到侧栏 / 底栏时落点是 none，但仍然要算「正在拖」，
		 * 否则宿主附件组件会被重新渲染回来、重新装上 document 监听器，文件又会被接受。
		 */
		function setDragActiveFlag(active) {
			if (DRAG_ACTIVE === active) return;
			DRAG_ACTIVE = active;
			if (active !== true) setDropPaneTarget(null);
			else notifyDropSubscribers();
		}

		/** 设置落点栏并打高亮标记（null = 不在任何栏内，清掉全部高亮）。 */
		function setDropPaneTarget(paneId) {
			if (DROP_PANE_ID === paneId) return;
			DROP_PANE_ID = paneId;
			for (const pane of document.querySelectorAll(".dsv-pane")) {
				if (paneId !== null && pane.getAttribute("data-pane-id") === paneId) pane.setAttribute("data-drop-target", "1");
				else pane.removeAttribute("data-drop-target");
			}
			notifyDropSubscribers();
		}

		/** 指针坐标落在哪个 .dsv-pane 上；不在任何栏上返回 null。 */
		function paneIdAt(x, y) {
			const el = document.elementFromPoint(x, y);
			if (el === null || el === void 0 || typeof el.closest !== "function") return null;
			const pane = el.closest(".dsv-pane");
			return pane === null ? null : pane.getAttribute("data-pane-id");
		}

		/** 焦点栏的 id（drop 落在栏外时兜底用它）。 */
		function focusedPaneId() {
			const pane = document.querySelector('.dsv-pane[data-focus="1"]');
			return pane === null ? null : pane.getAttribute("data-pane-id");
		}

		/** 事件是不是「外部拖进来的文件」。 */
		function isFileDrag(event) {
			const dt = event.dataTransfer;
			if (dt === null || dt === void 0 || dt.types === void 0) return false;
			return dt.types.includes("Files") || dt.types.includes("application/x-dsh-file");
		}

		/**
		 * 在 document 捕获阶段接管整条文件拖放链。
		 *
		 * 为什么必须在捕获阶段、且自己派发：宿主的附件组件是「每个 composer 一套 document
		 * 监听器，canAcceptDrop 只看会话自身状态、不看焦点」，多栏下一次 drop 会被 N 栏全接住。
		 * 拖动一开始就把宿主组件全部卸载（见 SplitAttachmentsSlot），这里负责
		 * ① 跟踪落点并高亮目标栏 ② drop 时只把文件交给落点那一栏的 composer。
		 */
		function installDropPaneTracking() {
			const onEnter = (event) => {
				if (!isFileDrag(event)) return;
				/* 只要带文件进窗口就算「正在拖」—— 先卸载宿主附件组件（连带它的全屏遮罩），
				   再看落点在哪一栏。 */
				setDragActiveFlag(true);
				setDropPaneTarget(paneIdAt(event.clientX, event.clientY));
			};
			const onOver = (event) => {
				if (!isFileDrag(event)) return;
				const paneId = paneIdAt(event.clientX, event.clientY);
				if (paneId === null) {
					/* 侧栏 / 底栏 / 顶部标题栏这些地方**不接受投放**：
					   不 preventDefault → 浏览器判定这里不是合法投放区（光标显示禁止），
					   drop 根本不会发生。但仍然保持 DRAG_ACTIVE，别让宿主组件回魂。 */
					if (event.dataTransfer !== null && event.dataTransfer !== void 0) event.dataTransfer.dropEffect = "none";
					setDropPaneTarget(null);
					return;
				}
				event.preventDefault();
				if (event.dataTransfer !== null && event.dataTransfer !== void 0) event.dataTransfer.dropEffect = "copy";
				setDragActiveFlag(true);
				setDropPaneTarget(paneId);
			};
			const onLeave = (event) => {
				const out =
					event.clientX <= 0 ||
					event.clientY <= 0 ||
					event.clientX >= window.innerWidth ||
					event.clientY >= window.innerHeight;
				if (out) setDragActiveFlag(false);
			};
			const onEnd = () => setDragActiveFlag(false);
			const onDrop = (event) => {
				if (!isFileDrag(event)) return;
				const paneId = paneIdAt(event.clientX, event.clientY);
				const files = [...(event.dataTransfer?.files ?? [])];
				setDragActiveFlag(false);
				/* 只接受落在栏内的投放。落在侧栏 / 底栏（正常不会有 drop 事件）一律丢弃，
				   不做「兜底给焦点栏」—— 用户要的是「只能拖到显示区」。 */
				if (paneId === null || files.length === 0) return;
				const intake = PANE_INTAKE.get(paneId);
				/* 没有可用的接收者（比如这一栏的输入框还没挂上）就**让宿主自己处理**，
				   绝不 preventDefault/stopPropagation 之后什么都不做 —— 那等于把文件吞掉。 */
				if (typeof intake !== "function") return;
				event.preventDefault();
				event.stopPropagation();
				try {
					intake(files);
				} catch (error) {
					console.warn("[split-view] 投放文件到目标栏失败:", error);
				}
			};
			document.addEventListener("dragenter", onEnter, true);
			document.addEventListener("dragover", onOver, true);
			document.addEventListener("dragleave", onLeave, true);
			document.addEventListener("drop", onDrop, true);
			window.addEventListener("dragend", onEnd, true);
			return () => {
				document.removeEventListener("dragenter", onEnter, true);
				document.removeEventListener("dragover", onOver, true);
				document.removeEventListener("dragleave", onLeave, true);
				document.removeEventListener("drop", onDrop, true);
				window.removeEventListener("dragend", onEnd, true);
				setDragActiveFlag(false);
			};
		}

		/* ===== 粘贴定向：落在输入框之外的截图粘贴，交给**当前栏** =====
		 *
		 * 宿主的 document 层粘贴路由（`createComposerFileIntake`，0.2.2-rc.5 与
		 * 0.2.3-alpha.2 是同一份实现）只认两种人：① 最近持有过焦点的那个 composer；
		 * ② `occurrence === 'main'` 的那一个。多栏把宿主的 `main` 槽整条换成自己的面板，
		 * 每栏的输入框都是按 `variant: "embedded"` 渲染的 → 全页没有 `main`。于是：
		 *   · 光标不在输入框里、但别的栏点过输入框 → 图跑进**那个栏**（错栏，实测复现）；
		 *   · 从没点过输入框 → 谁都不认，路由直接放弃，连提示都没有。
		 * 而光标落在输入框里时走的是编辑器自己的粘贴命令，一切正常 ——
		 * 所以这个毛病看起来「时好时坏」，且关掉插件就消失（宿主原生面板是 `main`）。
		 *
		 * 修法：在 window **捕获**阶段抢在宿主（document 冒泡）之前，只做一件事 ——
		 * 把当前栏激活标签的输入框 focus() 一下。focus 会同步触发 focusin，
		 * 宿主路由的 `focused` 当场更新，紧接着它自己的监听就把这次粘贴投给正确的栏。
		 * 不 preventDefault、不 stopPropagation、不读文件内容；任何一步对不上就整个让路。
		 *
		 * @returns 卸载函数（只拆这一个监听）
		 */
		function installPastePaneRouting() {
			const EDITABLE = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
			const focusOwner = (node) => (node !== null && node !== void 0 && typeof node.closest === "function" ? node.closest(EDITABLE) : null);
			const onPaste = (event) => {
				try {
					const dt = event.clipboardData;
					if (dt === null || dt === void 0 || dt.files === void 0 || dt.files.length === 0) return;
					/* 落点本身在可编辑元素里 → 编辑器自己会处理（含文本优先的规则），别插手。 */
					const path = typeof event.composedPath === "function" ? event.composedPath() : [];
					const origin = path.length > 0 ? path[0] : event.target;
					if (focusOwner(origin) !== null) return;
					const active = document.activeElement;
					/* 焦点已经在某个输入框里 → 宿主认的就是它，不改判。 */
					if (focusOwner(active) !== null) return;
					/* 前台有模态框/菜单时抢焦点会打架，让路。 */
					if (active !== null && active !== void 0 && typeof active.closest === "function"
						&& active.closest('[role="dialog"], dialog[open], [aria-modal="true"]') !== null) return;
					const pane = currentPaneEl();
					if (pane === null || pane === void 0) return;
					/* 注意：这里不能因为「焦点已经在本栏」就提前收手 —— 焦点可能停在本栏的
					   某个按钮上而不是输入框里，此时宿主仍然会把粘贴投给**上次**持有焦点的
					   composer（可能在别的栏）。只有「焦点已经在某个可编辑元素里」才让路
					   （上面已判），其余情况一律把当前栏的输入框扶正。 */
					const editor = pane.querySelector('.dsv-tab-slot[data-active="1"] [contenteditable="true"]')
						?? pane.querySelector('[contenteditable="true"]');
					if (editor === null || editor === void 0 || typeof editor.focus !== "function") return;
					editor.focus({ preventScroll: true });
				} catch {
					/* 任何异常都只是「让路」：绝不吞掉这次粘贴，最坏退回宿主原行为。 */
				}
			};
			window.addEventListener("paste", onPaste, true);
			return () => {
				window.removeEventListener("paste", onPaste, true);
			};
		}

		/* Ctrl+Tab 跨栏跳过去之后**不抢键盘焦点**（插入符留在原栏的输入框里，回头再按一次
		   就能接着打字）。但「当前栏」原本是按 document.activeElement 判的 —— 不记一笔，
		   连按 Ctrl+Tab 会每次都从旧栏重新算，在两栏之间打乒乓；Ctrl+W 也会关掉旧栏的标签。
		   所以这里记一个「刚刚把焦点栏挪到哪」：只要键盘焦点还停在来源栏、
		   而状态里的焦点栏仍是目标栏，就以目标栏为准。用户一按鼠标（pointerdown 会把
		   focusPaneId 改成落点栏）、或在别处换掉焦点栏，条件不成立 → 自动作废。 */
		let cycleHint = null;

		const paneElById = (paneId) => (typeof paneId === "string" && paneId !== "" ? document.querySelector('.dsv-pane[data-pane-id="' + paneId + '"]') : null);

		/**
		 * 「当前栏」的唯一判定口径，Ctrl+Tab 与 Ctrl+W 共用，避免两个快捷键各算一套。
		 * 顺序：键盘焦点所在栏 → cycleHint 记住的目标栏 → 状态里的焦点栏 → data-focus。
		 */
		function currentPaneEl() {
			const active = document.activeElement;
			const domPane =
				active !== null && active !== void 0 && typeof active.closest === "function" ? active.closest(".dsv-pane") : null;
			const domId = domPane === null ? null : domPane.getAttribute("data-pane-id");
			const state = LIVE_STATE;
			const stateId = state === null || state === void 0 ? null : state.focusPaneId ?? null;
			if (cycleHint !== null && domId === cycleHint.fromPaneId && stateId === cycleHint.paneId) {
				const hinted = paneElById(cycleHint.paneId);
				if (hinted !== null) return hinted;
			}
			cycleHint = null;
			if (domPane !== null) return domPane;
			return paneElById(stateId) ?? document.querySelector('.dsv-pane[data-focus="1"]');
		}

		/**
		 * 标签切换：Ctrl+Tab 切到下一个、Ctrl+Shift+Tab 切到上一个。
		 *
		 * 1.0.48 起**跨栏**：把所有栏的标签按「栏的左右顺序 + 栏内标签顺序」拉成一条环，
		 * 走到本栏最后一个标签就进下一栏的第一个，最后一栏的末尾绕回第一栏开头，反向同理。
		 * 焦点栏跟着目标标签一起走（focusPaneId）—— 否则高亮、底栏数字都留在旧栏。
		 * 键盘焦点本身不挪（见上面 cycleHint），连按的方向因此不会打乒乓。
		 * 整条环只有 1 个标签时不做任何事（保持「没有第二个标签就不响应」的老手感）。
		 *
		 * 宿主的 Ctrl+Tab 是空闲的：主进程 `globalShortcut.register` 0 处，5 个
		 * `before-input-event` 只处理 F12 / 快捷键转发 / iframe 遮罩，都不碰 Tab。
		 *
		 * 「当前栏」优先看焦点元素 —— 焦点在输入框里时 `.dsv-pane[data-focus="1"]` 未必跟着变。
		 * 设置页里没有 `.dsv-pane`，自然不生效。
		 */
		function installTabCycling() {
			const onKey = (event) => {
				if (event.key !== "Tab" || event.ctrlKey !== true || event.altKey === true || event.metaKey === true) return;
				const state = LIVE_STATE;
				if (state === null || state === void 0 || typeof LIVE_APPLY !== "function") return;
				const active = document.activeElement;
				const domPaneEl =
					active !== null && active !== void 0 && typeof active.closest === "function" ? active.closest(".dsv-pane") : null;
				const domPaneId = domPaneEl === null ? null : domPaneEl.getAttribute("data-pane-id");
				const paneEl = currentPaneEl();
				if (paneEl === null) return;
				const paneId = paneEl.getAttribute("data-pane-id");
				const panes = state.panes ?? [];
				/* 拉平成一条环：空栏不占位，栏序就是屏幕上的排列顺序。 */
				const ring = [];
				for (const pane of panes) {
					for (const tab of pane.tabs ?? []) ring.push({ paneId: pane.id, tabId: tab.id });
				}
				if (ring.length < 2) return;
				const origin = panes.find((item) => item.id === paneId);
				if (origin === void 0) return;
				let index = ring.findIndex((entry) => entry.paneId === paneId && entry.tabId === origin.activeTabId);
				/* 空白标签/尚无激活标签的栏：从本栏第一个标签算起，保证按键总有去处。 */
				if (index < 0) index = ring.findIndex((entry) => entry.paneId === paneId);
				if (index < 0) return;
				const step = event.shiftKey === true ? -1 : 1;
				const target = ring[(index + step + ring.length) % ring.length];
				event.preventDefault();
				event.stopPropagation();
				cycleHint = { fromPaneId: domPaneId, paneId: target.paneId };
				LIVE_APPLY((prev) => ({
					...prev,
					focusPaneId: target.paneId,
					panes: prev.panes.map((item) =>
						item.id === target.paneId ? { ...item, activeTabId: target.tabId } : item
					)
				}));
			};
			window.addEventListener("keydown", onKey, true);
			return () => window.removeEventListener("keydown", onKey, true);
		}

		/**
		 * Ctrl+W 关当前栏的当前标签（用户 2026-11-10 要求）。
		 *
		 * 宿主默认把 Ctrl+W 当成「关窗口」，用户要的是关标签。做法与 installTabCycling 一致：
		 * 捕获阶段拦下来 preventDefault + stopPropagation，然后**点那颗真实的关闭按钮**
		 * （不是自己调 reducer）—— 「关最后一个标签要换成新会话」那套逻辑只存在于按钮的 onClick 里，
		 * 自己 apply 会把空白标签留下来。
		 *
		 * 设置页 / 插件停用时页面上没有 .dsv-pane，直接放行给宿主。
		 */
		/**
		 * 让宿主把 Ctrl+W（命令 `page.close`）的绑定交出来。
		 *
		 * 为什么必须这么做：Windows/macOS Desktop 的快捷键服务在**局部处理器之前**由可信
		 * preload 拦截已接受的完整组合 —— 插件在渲染层 addEventListener 根本收不到 Ctrl+W
		 * （合成事件能收到是假象，真实按键进不到 DOM）。宿主把「关闭页面」注册成 `page.close`
		 * （code:KeyW + modifiers:[primary]），只有把它的绑定清掉，按键才会落到 DOM 被我们接管。
		 *
		 * 那份偏好是**每台设备本地一份**（Electron userData 的 keybindings.json），
		 * 所以不能靠手工放文件，也不能靠换机器时同步 —— 插件自己写。
		 * 走宿主的 `ctx.shortcuts.edit()`，由宿主负责序列化与校验，格式变了也是宿主自己的事。
		 * 官方语义：`binding: null` = 清除该命令的绑定；`reset` = 恢复默认（把 Ctrl+W 还回去）。
		 *
		 * 只在「插件已启用 且 Ctrl+W 关标签开关打开」时清空；关掉开关或停用插件就还回去。
		 * 宿主没有这个服务 / 命令改名 / 版本不兼容时，全部静默降级（回到「Ctrl+W 关窗口」），
		 * 不会让插件崩掉，也不会吞掉用户其它快捷键。
		 */
		function syncHostCtrlWBinding() {
			const shortcuts = service("shortcuts");
			if (shortcuts === void 0 || typeof shortcuts.edit !== "function") return;
			if (typeof shortcuts.config?.getSnapshot !== "function") return;
			let snapshot = null;
			try {
				snapshot = shortcuts.config.getSnapshot();
			} catch {
				return;
			}
			if (snapshot === null || snapshot === void 0 || snapshot.status !== "ready") return;
			const profile = `${shortcuts.runtime ?? "desktop"}:${shortcuts.platform ?? "windows"}`;
			const overrides = snapshot.document?.profiles?.[profile] ?? {};
			const has = Object.prototype.hasOwnProperty.call(overrides, "page.close");
			const isCleared = has && overrides["page.close"] === null;
			const wantCleared = prefs.state.enabled === true && prefs.state.ctrlWCloseTab !== false;
			if (isCleared === wantCleared) return;
			const action = wantCleared
				? { type: "set", id: "page.close", binding: null }
				: { type: "reset", id: "page.close" };
			try {
				const result = shortcuts.edit(action, snapshot.revision);
				if (result !== null && typeof result === "object" && typeof result.then === "function") {
					result.then(
						(outcome) => {
							if (outcome !== null && outcome !== void 0 && outcome.status !== "saved") {
								console.warn("[split-view] page.close 绑定同步未完成:", outcome.status);
							}
						},
						(error) => console.warn("[split-view] page.close 绑定同步失败:", error)
					);
				}
			} catch (error) {
				console.warn("[split-view] page.close 绑定同步异常:", error);
			}
		}

		function installCloseTabShortcut() {
			const totalTabs = () => {
				const state = LIVE_STATE;
				if (state === null || state === void 0) return 0;
				let count = 0;
				for (const pane of state.panes ?? []) count += (pane.tabs ?? []).length;
				return count;
			};
			/* 关整个窗口。宿主把 Ctrl+W 交给插件之后，最后一个标签时必须由我们自己收尾：
			   优先走宿主的 desktop 键盘桥（它才带得上 revision）；
			   桥不可用时退回 Electron 的 window.close()。 */
			/* 关整个窗口。
			   实测（2026-11-11）：宿主的 shortcuts.closeWindow() 会 resolve 但窗口并不关
			   （它只是把请求转给原生键盘桥，桥那边没有主动关窗的动作），
			   所以这里直接用 Electron 的 window.close() —— 实测进程归零、窗口真的关掉。 */
			const closeWindow = () => {
				try {
					window.close();
				} catch (error) {
					console.warn("[split-view] window.close 失败:", error);
				}
			};
			const onKey = (event) => {
				if (event.key !== "w" && event.key !== "W") return;
				if (event.ctrlKey !== true || event.shiftKey === true || event.altKey === true || event.metaKey === true) return;
				if (prefs.state.enabled !== true) return;
				/* 开关一（Ctrl+W 关标签）关着 → 交还宿主默认行为。
				   注意：宿主的 page.close 绑定已被我们清空（不清空的话原生层会先吃掉按键、
				   插件根本收不到），所以「默认行为」只能由这里代为执行 —— 直接关窗口。 */
				if (prefs.state.ctrlWCloseTab === false) {
					event.preventDefault();
					event.stopPropagation();
					closeWindow();
					return;
				}
				const paneEl = currentPaneEl();
				if (paneEl === null || paneEl === void 0) return;
				event.preventDefault();
				event.stopPropagation();
				/* 只剩最后一个标签：关窗口（用户 2026-11-11 要求）。
				   不能再去点关闭按钮 —— 那条路径是「关掉最后一个标签就开个新会话」，
				   看起来像「按了没反应」。 */
				if (totalTabs() <= 1) {
					/* 开关二（最后一个标签关窗口）关着 → 什么都不做，标签留着。 */
					if (prefs.state.ctrlWCloseWindowOnLast === false) return;
					closeWindow();
					return;
				}
				const closeBtn = paneEl.querySelector('.dsv-tab[data-active="1"] .dsv-tab-close');
				if (closeBtn === null || closeBtn === void 0) return;
				closeBtn.click();
			};
			window.addEventListener("keydown", onKey, true);
			return () => window.removeEventListener("keydown", onKey, true);
		}

		/**
		 * 宿主 `conversation.input.attachments` 槽位的替代实现。
		 *
		 * · 平时：原样渲染宿主组件（附件栏、缩略图、上传进度都不变）。
		 * · 拖文件期间：整栏返回 null —— 宿主的全屏遮罩就是它自己画的，留着会盖住其它栏、
		 *   让人根本没法选目标栏；这时改用栏级高亮（data-drop-target）。
		 * · 无论渲染与否，都把本栏的 onAddFiles 记进 PANE_INTAKE，drop 落到本栏时才有一份可调用的入口。
		 */
		function SplitAttachmentsSlot(props) {
			const paneId = react.useContext(PaneIdCtx);
			const [dragState, setLocalDragState] = react.useState({ active: DRAG_ACTIVE, pane: DROP_PANE_ID });
			react.useEffect(() => {
				const fn = () => setLocalDragState({ active: DRAG_ACTIVE, pane: DROP_PANE_ID });
				DROP_SUBSCRIBERS.add(fn);
				fn();
				return () => {
					DROP_SUBSCRIBERS.delete(fn);
				};
			}, []);
			react.useEffect(() => {
				if (paneId === null || paneId === void 0) return;
				const intake = props.onAddFiles;
				PANE_INTAKE.set(paneId, intake);
				return () => {
					if (PANE_INTAKE.get(paneId) === intake) PANE_INTAKE.delete(paneId);
				};
			}, [paneId, props.onAddFiles]);
			const Host = HOST_ATTACHMENTS;
			if (Host === null || Host === void 0) return null;
			if (dragState.active === true) return null;
			return h(Host, { ...HOST_ATTACH_INJECT, ...props });
		}

		/**
		 * One tab in the shared strip. Middle-click and double-click both close it,
		 * which is what the Hermes-style workflow expects.
		 */
		function TabItem(props) {
			const { paneId, tabId, sessionId, label, runState, active, actions, locked, dblclickClose, paneHovered, width, showLabel, statusTick } = props;
			/* width 由 Chromium 算法给出（px）。不给就让 CSS 自己算（首帧/窄栏兜底）。 */
			const style = typeof width === "number" && width > 0 ? { flex: `0 0 ${width}px`, width: `${width}px` } : void 0;
			/* 锁定 = 关不掉。双击、中键、× 三条路全部拦住，只能右键解锁后再关。 */
			const requestClose = () => {
				if (locked) return;
				actions.closeTab(paneId, tabId);
			};
			const hint = locked
				? t("{0} — 已锁定（右键解锁后才能关闭）", [label])
				: t("{0} — {1}（右键可锁定）", [label, dblclickClose ? t("双击或中键关闭") : t("中键关闭")]);
			return h(
				"div",
				{
					className: "dsv-tab",
					"data-active": active ? "1" : "0",
					"data-locked": locked ? "1" : "0",
					/* 非焦点栏里、鼠标正悬停在该栏 → 激活标签是「焦点所在未激活」 */
					"data-hover-pending": paneHovered === true && active ? "1" : "0",
					style,
					draggable: true,
					title: hint,
					onClick: () => actions.activateTab(paneId, tabId),
					onContextMenu: (event) => {
						event.preventDefault();
						event.stopPropagation();
						/* 右键标签 = 打开**宿主自己的**会话右键菜单：锁定/重命名/分叉/置顶/归档/复制会话 ID…
						   与侧栏会话行右键完全同一份（菜单项由宿主注册表提供，官方以后新增项会自动出现）。
						   「锁定标签」是我们注册进去的一项贡献（见 apply() 里的 contextMenus.register）。 */
						const menus = MENUS;
												if (typeof sessionId === "string" && menus !== null && typeof menus.open === "function") {
							try {
								menus.open({ kind: "session", value: { sessionId, displayTitle: label } }, { x: event.clientX, y: event.clientY });
								return;
							} catch (error) {
								console.warn("[split-view] 打开会话菜单失败:", error);
							}
						}
						/* 空白标签（还没有会话）或老宿主拿不到 contextMenus：退回「直接切锁定」。 */
						actions.toggleLock(paneId, tabId);
					},
					onAuxClick: (event) => {
						if (event.button !== 1) return;
						event.preventDefault();
						event.stopPropagation();
						requestClose();
					},
					/* 滚轮关闭（照搬 Hermes 的手势）。锁定标签 requestClose 会自己拒绝。
					   只在标签条不滚动的前提下安全（否则滚轮本该滚动标签条）。 */
					onWheel: (event) => {
						if (event.deltaY === 0) return;
						event.preventDefault();
						event.stopPropagation();
						requestClose();
					},
					onDoubleClick: (event) => {
						event.preventDefault();
						if (!dblclickClose) return;
						requestClose();
					},
					onDragStart: (event) => {
						actions.tabDragStart(paneId, tabId);
						try {
							event.dataTransfer.effectAllowed = "move";
							event.dataTransfer.setData("text/plain", tabId);
						} catch {
							/* some browsers refuse synthetic payloads */
						}
					},
					onDragEnd: () => {
						actions.tabDragEnd();
					}
				},
				runState === "" || runState === void 0 ? null : h("span", { className: "dsv-dot", "data-run": runState }),
				locked ? h("span", { className: "dsv-tab-lock", "aria-hidden": "true" }, "🔒") : null,
				showLabel === false ? null : h("span", { className: "dsv-tab-label" }, label),
				locked
					? null
					: h(
					"button",
					{
						type: "button",
						className: "dsv-tab-close",
						title: t("关闭标签"),
						"aria-label": t("关闭 {0}", [label]),
						onClick: (event) => {
							event.stopPropagation();
							event.preventDefault();
							requestClose();
						},
						onDoubleClick: (event) => {
							event.stopPropagation();
							event.preventDefault();
						},
						onAuxClick: (event) => {
							event.stopPropagation();
							event.preventDefault();
						}
					},
					"×"
				)
			);
		}

		const TabItemMemo = react.memo(TabItem);

		/**
		 * One pane's own tab strip. Every pane carries its strip so the tabs sit
		 * directly above the conversation they belong to, and the row of strips
		 * together lands on the app's 44px toolbar line. The workspace-wide buttons
		 * live at the end of the last strip, where the toolbar's own controls are.
		 */
		function PaneHeader(props) {
			const { pane, focused, isLast, paneCount, rowMap, actions, dragging, hover, narrow, paneHovered, statusTick } = props;
			/* 双击是否关闭标签由设置决定；prefs 变化要立刻生效。 */
			const prefsForTabs = usePrefs();
			/* 本栏正在同栏排序时，hover 里带插入位 index；其余情况为 null。 */
			const reorder = hover !== null && hover.kind === "reorder" && hover.paneId === pane.id ? hover : null;
			/* 标签宽度：按 Chromium 算法算好，逐个写死宽度。
			   ⚠️ 必须量 **header 的宽度**来推算可用宽度，**不能量 .dsv-tabs 自己**：
			   strip 的宽度又由标签宽度决定（flex 容器），量它会形成循环依赖 ——
			   标签变窄 → strip 变窄 → 算出的标签更窄 → 永远收敛到最小值，
			   结果就是「明明有地方却一个标题都不显示」。 */
			const [headW, setHeadW] = react.useState(0);
			react.useLayoutEffect(() => {
				/* ⚠️ 量 **所属栏 .dsv-pane** 的宽度，不能量 header：
				   header 是 position:fixed;width:0（宽度由 JS 反写），clientWidth 恒为 0，
				   会导致 headW=0 → 标签被压到 12px（标题和状态点都不渲染）。
				   .dsv-pane 的宽度由 flex 布局决定，与标签宽度无关，没有循环依赖。 */
				const paneEl = document.querySelector(`.dsv-pane[data-pane-id="${pane.id}"]`);
				const node = paneEl ?? headRef.current;
				if (node === null || node === void 0) return;
				let retries = 0;
				let retryTimer = 0;
				const read = () => {
					const cs = getComputedStyle(node);
					const inner = node.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
					/* pane 本身没有 padding（padding 在 header 上），所以这里不额外扣。
					   header 的左右 padding 与 + 按钮宽度统一在下面 stripW 里扣。
					   侧栏折叠时标签条要整体右移让出宿主左上控件，可用宽度同步扣掉那一份；
					   用 paneEl 而不是 node 量，避免拿已经右移过的 header 反复叠算。 */
					const next = Math.max(0, Math.round(inner) - (paneEl === null ? 0 : paneLeftGuard(paneEl)));
					setHeadW(next);
					/* 读到 0 = 这一帧还没布局好（刚挂载 / 刚从最小化恢复 / 面板刚建）。
					   ResizeObserver 只在尺寸「变化」时回调，读到 0 之后尺寸若不再变
					   就永远不重测，标签会一直停在极窄形态 —— 这就是「偶发」的来源。 */
					if (next <= 0 && retries < 8) {
						retries += 1;
						window.clearTimeout(retryTimer);
						retryTimer = window.setTimeout(read, 120);
					}
				};
				read();
				const observer = typeof ResizeObserver === "function" ? new ResizeObserver(read) : null;
				if (observer !== null) observer.observe(node);
				window.addEventListener("resize", read);
				const onVisible = () => {
					if (document.visibilityState === "visible") {
						retries = 0;
						read();
					}
				};
				document.addEventListener("visibilitychange", onVisible);
				return () => {
					window.clearTimeout(retryTimer);
					if (observer !== null) observer.disconnect();
					window.removeEventListener("resize", read);
					document.removeEventListener("visibilitychange", onVisible);
				};
			}, [pane.id]);
			/* 扣掉「+ 按钮」占宽。可拖窗口区（44px）只在**非最后一栏**要额外扣：
			   最后一栏的 padding-right 已经是窗口按钮的让位区，本身就是空白，
			   再扣 44 会把标签挤到只剩 24px。 */
			/* 可用宽度 = 栏宽 − header 左右 padding(16) − + 按钮(26) − 拖拽区。
			   「+」的宽度必须与 CSS `.dsv-paneheader .dsv-btn` 的 min-width 一致（1.0.48 起 26px，
			   以前是 20px），否则标签宽度会多算出几像素、最后一个标签被 overflow:hidden 切掉一截。
			   最后一栏：header 的 padding-right 是 145（窗口按钮让位），它已经从
			   pane 宽度里被 header 的 padding 吃掉，所以再扣 145；不再扣 44 拖拽区
			   （那块让位区本身就是可拖窗口区）。 */
			const CHROME_W = 16 + 26;
			const stripW = Math.max(0, headW - CHROME_W - (isLast ? 145 : 44));
			/* 每个标签的标题：渲染进标签和「算宽度」共用同一份结果（否则两处逻辑会漂） */
			const tabLabels = pane.tabs.map((tab) => {
				const row = tab.sessionId === null ? void 0 : rowMap.get(tab.sessionId);
				return tab.sessionId === null || isPaneBlankRow(row, tab.sessionId)
					? t("新会话")
					: row === void 0
						? t("已失效会话")
						: rowLabel(row) || t("未命名会话");
			});
			/* 这一标签会不会画状态点，判据必须与下面 runState 完全一致（同一个函数算两次会漂）：
			   焦点栏的激活标签不画点；其余看宿主给的状态。 */
			const tabDotFlags = pane.tabs.map((tab) => {
				const sid = tab.sessionId;
				if (typeof sid !== "string" || sid === "") return false;
				if (focused === true && pane.activeTabId === tab.id) return false;
				return hostStateOf(sid) !== "";
			});
			const tabWidths = layoutTabWidths(
				stripW,
				pane.tabs.length,
				tabLabels.map((label, index) => tabIdealWidth(label, tabDotFlags[index]))
			);
			/* 标签条浮在窗口顶端那一行：fixed 不受宿主容器 overflow 裁剪；left/width 跟着
			   所属栏的实时几何走（分隔条拖动、侧边栏折叠、加减栏都靠 ResizeObserver 同步）。 */
			const headRef = react.useRef(null);
			react.useLayoutEffect(() => {
				const head = headRef.current;
				if (head === null) return;
				const paneEl = head.closest(".dsv-pane");
				if (paneEl === null) return;
				const sync = () => {
					const rect = paneEl.getBoundingClientRect();
					/* 侧栏折叠时栏贴到窗口左缘（left=0），但窗口最顶那一行左边还有宿主的控件：
					   收起/展开侧边栏、折叠时的「新建会话」、应用/编辑菜单（[data-windows-menu]）。
					   标签条是 fixed + z-index:60，从 0 铺过去会把它们整个盖住（看不见也点不到）。
					   这里整体右移并等比收窄，把那一小块还给宿主；侧栏展开/竖排时 guard=0，行为不变。 */
					const guard = paneLeftGuard(paneEl);
					const left = `${Math.round(rect.left + guard)}px`;
					const width = `${Math.max(0, Math.round(rect.width) - guard)}px`;
					if (head.style.left !== left) head.style.left = left;
					if (head.style.width !== width) head.style.width = width;
				};
				/* 栏宽/位置变了要立刻跟：ResizeObserver 回调要等一帧，而拖拽事件可能在
				   同一帧里就派发过来，那时 head 还是旧宽度 → 边缘判定用错 rect。 */
				sync();
				/* 低频兜底：栏顺序变化、侧栏折叠动画这类「位置变了但容器尺寸没变」的情况
				   ResizeObserver 不触发。500ms 一次开销可忽略；
				   以前这里是 requestAnimationFrame **每帧**同步 —— 每帧 getBoundingClientRect 强制布局，
				   而且 left/width 一变就改 style，会反复触发 Chromium 重算窗口的 draggable regions。
				   重算期间系统可能短暂不把标签条当标题栏，表现就是「双击最大化时灵时不灵」。 */
				const syncTimer = window.setInterval(sync, 500);
				const observer = typeof ResizeObserver === "function" ? new ResizeObserver(sync) : null;
				if (observer !== null) {
					observer.observe(paneEl);
					if (paneEl.parentElement !== null) observer.observe(paneEl.parentElement);
				}
				window.addEventListener("resize", sync);
				return () => {
					if (observer !== null) observer.disconnect();
					window.clearInterval(syncTimer);
					window.removeEventListener("resize", sync);
				};
			}, []);
			return h(
				"div",
				{
					ref: headRef,
					className: "dsv-paneheader",
					"data-focus": focused ? "1" : "0",
					onDragOver: (event) => {
						if (drag.sessionId === null && drag.tab === null) { if (window.__dsvDiagOn === true) console.warn("[split-view:diag] drop 放行：没识别出拖拽来源"); return; }
						if (window.__dsvDiagOn === true) console.warn("[split-view:diag] drop", { sessionId: drag.sessionId, tab: drag.tab === null ? null : drag.tab.tabId });
						event.preventDefault();
						event.stopPropagation();
						/* 不显式设 dropEffect：与拖拽源设置的 effectAllowed 不一致时浏览器会显示禁止图标 */
						/* ① 拖的是**本栏自己的标签**：两种动作按「有没有拖出标签群」区分——
						   群内 = 排序（画插入竖线）；拖出群且落进左右边缘 20% = 分栏（画半屏预览）。
						   都拖出去很远了还不给分栏，用户会以为分栏坏了。 */
						if (drag.tab !== null && drag.tab.paneId === pane.id) {
							/* 单栏单标签也允许拖到边缘分栏：原栏留一个空白新会话占位。 */
							const far = !narrow && outsideTabSpan(event.currentTarget, event.clientX);
							if (far) {
								const side = narrow ? null : markDropSide(event);
								if (side !== null) {
									actions.setHover({ paneId: pane.id, side, kind: "split" });
									return;
								}
							}
							clearDropSide(event);
							const index = insertIndexAt(event.currentTarget, event.clientX);
							actions.setHover({ paneId: pane.id, side: null, kind: "reorder", index });
							return;
						}
						/* ② 会话已经在本栏（从侧栏拖过来）或标签来自别的栏 → 按原规则算左右边缘。 */
						const side = narrow ? null : markDropSide(event);
						if (narrow) clearDropSide(event);
						const sameSession =
							drag.sessionId !== null && pane.tabs.some((candidate) => candidate.sessionId === drag.sessionId);
						/* 已经在这一栏的会话再拖回来 = 什么也不会发生，别显示「加到这一栏」。
						   markDropSide 已经给 pane 打了 data-drop=1（蓝色虚线），必须在这里清掉，
						   否则虚线会一直挂在那儿。 */
						/* 已在本栏的会话：中间、边缘都做不了任何事（dropOnPane 会因 findSession 命中而
						   直接 return），所以两种位置都不给预览，别画一个骗人的半屏。 */
						if (sameSession) {
							clearDropSide(event);
							actions.setHover(null);
							return;
						}
						/* 已经到 MAX_PANES：边缘分不出新栏，给「最多 N 栏」提示而不是半屏预览。 */
						if (side !== null && paneCount >= MAX_PANES) {
							clearDropSide(event);
							actions.setHover({ paneId: pane.id, side: null, kind: "limit" });
							return;
						}
						actions.setHover({ paneId: pane.id, side, kind: side === null ? "tab" : "split" });
					},
					onDragLeave: (event) => {
						const node = event.currentTarget;
						if (event.relatedTarget instanceof Node && node.contains(event.relatedTarget)) return;
						clearDropSide(event);
						actions.setHover(null);
					},
					onDrop: (event) => {
						/* 外部文件拖拽（我们自己的标签/会话都不在拖）：**原样放行**。
						   宿主的 @deepseek-ai/dsh-client-ui-attachment 在 document 上挂了
						   dragenter/drop 监听，靠 dragDepth 计数器控制「拖到此处添加」遮罩；
						   drop 是外部拖拽唯一能把它归零的时刻（window 的 dragend 只对页面内
						   发起的拖拽触发）。这里一旦 stopPropagation，宿主收不到 drop →
						   计数器永久卡住 → 遮罩常驻且界面没有任何退出入口。
						   标签/会话的正常拖拽照旧走下面的 preventDefault + stopPropagation。 */
						if (drag.sessionId === null && drag.tab === null) { if (window.__dsvDiagOn === true) console.warn("[split-view:diag] drop 放行：没识别出拖拽来源"); return; }
						if (window.__dsvDiagOn === true) console.warn("[split-view:diag] drop", { sessionId: drag.sessionId, tab: drag.tab === null ? null : drag.tab.tabId });
						event.preventDefault();
						event.stopPropagation();
						if (drag.tab !== null && drag.tab.paneId === pane.id) {
							/* 拖出标签群并落进边缘 20% → 在本栏这一侧分出新栏；否则就是排序。 */
							/* 单栏单标签也允许拖到边缘分栏：原栏留一个空白新会话占位。 */
							const far = !narrow && outsideTabSpan(event.currentTarget, event.clientX);
							if (far) {
								const sideNow = narrow ? null : markDropSide(event);
								if (sideNow !== null) {
									clearDropSide(event);
									actions.setHover(null);
									actions.dropOnPane(pane.id, sideNow);
									return;
								}
							}
							const index = insertIndexAt(event.currentTarget, event.clientX);
							clearDropSide(event);
							actions.reorderTab(pane.id, drag.tab.tabId, index);
							return;
						}
						/* 落在标签上 = 加进这一栏，不判左右边缘（窄栏时标签贴着边缘，否则会误判分栏）。 */
						const onTab = tabAtPoint(event.currentTarget, event.clientX, event.clientY);
						const side = onTab || narrow ? null : markDropSide(event);
						clearDropSide(event);
						const sameSession =
							drag.sessionId !== null && pane.tabs.some((candidate) => candidate.sessionId === drag.sessionId);
						actions.setHover(null);
						// 已经在这一栏的会话：拖回来不做事，只清状态。
						if (sameSession) {
							actions.tabDragEnd();
							return;
						}
						// 边缘 = 分栏，中间 = 加标签（与正文一致）
						actions.dropOnPane(pane.id, side);
					}
				},
				// Only the tabs scroll; the strip's own buttons stay put at the right
				// edge, so they never slide out of reach when a pane has many tabs.
				h(
					"div",
					{ className: "dsv-tabs" },
					pane.tabs.flatMap((tab, tabIndex) => {
						const row = tab.sessionId === null ? void 0 : rowMap.get(tab.sessionId);
						/* 刚建出来的会话，宿主给它的标题是工作区名（如 default-workspace），
						   看着不像“新会话”。blank 会话一律显示「新会话」，与侧栏新建一致；
						   等用户发了第一句话、宿主生成标题后再显示真标题。 */
						const label = tabLabels[tabIndex];
						const width = tabWidths[tabIndex];
						/* 宽度分级显示（同 Chromium 的 TabController）：
						   < TAB_MIN+18 → 只留图标位，标题完全隐藏
						   < TAB_CROSSOVER → 标题显示但会被省略号截断
						   ≥ TAB_CROSSOVER → 完整标题 */
						/* 阈值别设太高：Chromium 是「放不下才隐藏」。只要不是极限压缩就给标题，
						   窄了靠省略号，用户至少知道是哪个。 */
						const showLabel = width === void 0 || width >= 30;
						const node = h(TabItemMemo, {
							key: tab.id,
							paneId: pane.id,
							tabId: tab.id,
							sessionId: tab.sessionId,
							label,
							width,
							showLabel,
							/* 用户 2026-11-07 设计：
							   标签页上的状态点只在「需要提醒你」时出现 ——
							   · 该标签是本栏激活标签且本栏是焦点栏 → 你正在看它，不显示点
							   · 进行中 → 绿点（呼吸）
							   · 曾跑完但你还没看过 → 橙点（未读）
							   焦点判断放在 TabItem 里做不了（它不知道栏是否焦点），
							   所以这里直接算好，传 runState。 */
							/* 标签页状态点：**与侧栏同源** —— 直接读宿主给该会话渲染的
							   StateDot 的 data-state（done / warning / error / idle），
							   不再自己推 running/unread。这样两处语义永远一致。 */
							runState: (() => {
								const sid = tab.sessionId;
								if (typeof sid !== "string" || sid === "") return "";
								/* 正在看它（焦点栏的激活标签）→ 不显示点，避免重复提醒。 */
								if (focused === true && pane.activeTabId === tab.id) return "";
								return hostStateOf(sid);
							})(),
							active: pane.activeTabId === tab.id,
							locked: tab.locked === true,
							dblclickClose: prefsForTabs.dblclickClose !== false,
							paneHovered: paneHovered === true,
							statusTick,
							actions
						});
						/* 同栏排序时，在插入位画一条竖线（插到第 tabIndex 个前面）。 */
						const caretHere = reorder !== null && reorder.index === tabIndex;
						return caretHere
							? [h("span", { className: "dsv-caret", key: `caret-${tab.id}`, "aria-hidden": "true" }), node]
							: [node];
					}),
					// 插到最末尾：竖线放在最后一个标签之后。
					reorder !== null && reorder.index === pane.tabs.length
						? h("span", { className: "dsv-caret", key: "caret-end", "aria-hidden": "true" })
						: null,
					// 松手预览：这一栏会多出一个标签（不会新开栏）。
					hover !== null && hover.kind === "tab"
						? h("span", { className: "dsv-tab", "data-ghost": "1", key: "ghost-tab" }, t("松手：加到这一栏"))
						: hover !== null && hover.kind === "limit"
							? h("span", { className: "dsv-tab dsv-limit", key: "limit-tab" }, t("最多 {0} 栏", [MAX_PANES]))
							: null
				),
				h(
					"button",
					{
						type: "button",
						className: "dsv-btn",
						title: t("新建标签"),
						"aria-label": t("新建标签"),
						onClick: () => actions.newTab(pane.id)
					},
					"+"
				),
				h("span", { className: "dsv-spacer" })
			);
		}

		/**
		 * One pane: its own tab strip on top of the active tab's conversation.
		 */
		function Pane(props) {
			const { pane, focused, isLast, paneCount, rowMap, sessions, renderFactorySlot, SessionProvider, renderSlot, actions, dragging, hover, narrow, statusTick, viewBar } = props;
			/* 「光标在这一栏上」的视觉（非焦点栏的激活标签高亮 / 正文提亮）完全交给 CSS :hover 做，
			   这里不再维护 JS 状态 —— 原因见上面 .dsv-pane[data-focus="0"]:hover 那段注释。 */
			const active = pane.tabs.find((tab) => tab.id === pane.activeTabId) ?? pane.tabs[0];
			const sessionId = active?.sessionId ?? null;
			const row = sessionId === null ? void 0 : rowMap.get(sessionId);
			const hero = row === void 0 || isPaneBlankRow(row, sessionId);
			/* 常驻槽位里「哪一个可见」：优先 activeTabId，找不到就退回第一个标签；
			   空栏（无标签）时用哨兵 "__blank" 对应下面渲染的空白槽，避免整栏被隐藏。 */
			const slotActiveId = active?.id ?? "__blank";

			const wantInline = viewBar.enabled === true && viewBar.placement === "top" && sessionId !== null;
			const [vbInline, setVbInline] = react.useState(true);
			const [rightAvail, setRightAvail] = react.useState(0);
			/* 「一行站得下吗」必须用**真实需求宽**判，不能用常数估（见 check() 里的注释）。 */
			const [vbNeedAll, setVbNeedAll] = react.useState(0);
			const [rightNeed, setRightNeed] = react.useState(0);
			const reportVbNeed = react.useCallback((width) => {
				setVbNeedAll((prev) => (Math.abs(prev - width) < 1 ? prev : width));
			}, []);
			const reportRightNeed = react.useCallback((width) => {
				setRightNeed((prev) => (Math.abs(prev - width) < 1 ? prev : width));
			}, []);
			react.useEffect(() => {
				const PAD = 36; /* hostbar 左右 padding(10+10) + 两个 8px 间隔 */
				const CORNER = 42; /* 右栏开关：按钮宽 34 + 左间隔 8 */
				const MORE = 26; /* 按钮组溢出时的「⋯」：宿主的「更多操作」永远被收进我们这颗，所以它常驻，判一行时要给它留位 */
				const SAFETY = 8; /* 亚像素/字体回退的容差 */
				const check = () => {
					const paneEl = document.querySelector(`.dsv-pane[data-pane-id="${pane.id}"]`);
					if (paneEl === null) return;
					const paneW = paneEl.getBoundingClientRect().width;
					if (!(paneW > 10)) return;
					const left = paneEl.querySelector(".dsv-hostbar-left");
					const leftW = left === null ? 0 : left.scrollWidth;
					/* 切换条的完整需求宽：由 ViewBar 用 canvas 量好上报（与当前折叠状态无关）。
					   ⚠️ 不能拿 vbTabs.scrollWidth：切换条独占一行时被 flex 撑满整栏，
					   scrollWidth 等于整栏宽，判据永远算出「放不下」，永远两行。
					   也没法拿「当前可见标签宽度」：那样会「因为已经折叠了所以算得下」，
					   折叠态自我维持，永远不换行。 */
					let vbW = vbNeedAll;
					if (!(vbW > 0)) {
						const vbTabs = paneEl.querySelector(".dsv-viewtabs");
						if (vbTabs !== null) {
							const tabEls = vbTabs.querySelectorAll(".dsv-vtab");
							for (const tab of tabEls) vbW += tab.getBoundingClientRect().width;
							if (tabEls.length > 1) vbW += (tabEls.length - 1) * 14;
						}
					}
					/* 按钮组同样用「全显」真实宽度（CollapsedActions 上报）。
					   ⚠️ 以前用常数 RIGHT_MIN=96 估它，而真实 6 颗按钮要 200+，
					   于是「站不下」被判成「一行」，按钮被一颗颗收进 ⋯ ——
					   用户看到的是硬挤，不是「分两行」（2026-11-08 实测定位）。 */
					const rightW = rightNeed > 0 ? rightNeed : 96;
					/* ① 一行：标题 + 切换条完整 + 按钮组完整 + 右栏开关 都放得下 → 一行；
					   ② 否则两行：切换条降到第二行、整行铺满。 */
					const inline = wantInline === true && leftW + vbW + rightW + PAD + CORNER + MORE + SAFETY <= paneW;
					setVbInline((prev) => (prev === inline ? prev : inline));
					/* ③ 按钮组可用宽：一行时扣掉切换条占的宽度，两行时它吃满本行剩余
					   （但同样要给 padding、右栏开关、「⋯」让位，否则最后一颗会被裁在栏外）。 */
					const nextAvail = Math.max(
						60,
						Math.round(paneW - leftW - (inline === true ? vbW : 0) - PAD - CORNER - MORE - SAFETY)
					);
					setRightAvail((prev) => (prev === nextAvail ? prev : nextAvail));
				};
				check();
				const target = document.querySelector(`.dsv-pane[data-pane-id="${pane.id}"]`);
				const observer = typeof ResizeObserver === "function" ? new ResizeObserver(check) : null;
				if (observer !== null && target !== null) observer.observe(target);
				const timer = window.setInterval(check, 300);
				window.addEventListener("resize", check);
				return () => {
					window.clearInterval(timer);
					if (observer !== null) observer.disconnect();
					window.removeEventListener("resize", check);
				};
			}, [pane.id, wantInline, vbNeedAll, rightNeed]);

			return h(
				"div",
				{
					className: "dsv-pane",
					"data-pane-id": pane.id,
					/* 宿主插件（如 dsh-better-sidebar 的底部面板）用
					   `#root [data-slot="main.conversation"]` 找「中间会话列」来对齐定位。
					   我们的面板替换了 main 槽，原生那个节点没了 → 它找不到中心列 →
					   底部面板宽被算成 0、visibility:hidden，看起来「点了没反应」。
					   把焦点栏标成 main.conversation，宿主就能量到正确矩形。
					   （实测：标上后底部面板 left:280px right:576px，宽度 424px 正常显示） */
					"data-slot": focused ? "main.conversation" : void 0,
					"data-focus": focused ? "1" : "0",
					/* 非焦点栏 + 鼠标悬停 = 「焦点所在但未激活」：该栏的激活标签用另一种样式，
					   提示「点这里焦点就过来」。 */
					/* data-hovered 已废弃：悬停样式走 :hover（见上面注释） */
					style: narrow ? void 0 : { flex: `${pane.weight} 1 0` },

					onPointerDownCapture: () => actions.focusPane(pane.id),
					onDragOver: (event) => {
						if (drag.sessionId === null && drag.tab === null) { if (window.__dsvDiagOn === true) console.warn("[split-view:diag] drop 放行：没识别出拖拽来源"); return; }
						if (window.__dsvDiagOn === true) console.warn("[split-view:diag] drop", { sessionId: drag.sessionId, tab: drag.tab === null ? null : drag.tab.tabId });
						/* 标签条那一条高度内的事件归 PaneHeader 管（它自己会 stopPropagation），
						   万一冒到这里，别再算一遍边缘——窄栏时会把「拖到标签上」误判成分栏。 */
						if (event.target instanceof Element && event.target.closest(".dsv-paneheader") !== null) return;
						event.preventDefault();
						/* 不显式设 dropEffect：与拖拽源设置的 effectAllowed 不一致时浏览器会显示禁止图标 */
						/* Stacked (narrow) panes have no usable left/right edge. */
						const side = narrow ? null : markDropSide(event);
						if (narrow) clearDropSide(event);
						// Preview BEFORE the release: edge = new pane on that side,
						// anywhere else inside the body = just another tab here.
						/* 拖的是本栏自己的标签、或本栏已有的会话：落到正文中间什么也不会变，
						   所以不显示「松手：加到这一栏」；边缘（分栏）仍然给预览，那是有意义的动作。 */
						const ownTab = drag.tab !== null && drag.tab.paneId === pane.id;
						const sameSession =
							drag.sessionId !== null && pane.tabs.some((candidate) => candidate.sessionId === drag.sessionId);
						if (sameSession) {
							clearDropSide(event);
							actions.setHover(null);
							return;
						}
						if (side === null && ownTab) {
							clearDropSide(event);
							actions.setHover(null);
							return;
						}
						/* 满栏：边缘带只给「最多 N 栏」提示，不画半屏预览。 */
						if (side !== null && paneCount >= MAX_PANES) {
							clearDropSide(event);
							actions.setHover({ paneId: pane.id, side: null, kind: "limit" });
							return;
						}
						actions.setHover({ paneId: pane.id, side, kind: side === null ? "tab" : "split" });
					},
					onDragLeave: (event) => {
						const node = event.currentTarget;
						if (event.relatedTarget instanceof Node && node.contains(event.relatedTarget)) return;
						clearDropSide(event);
						actions.setHover(null);
					},
					onDrop: (event) => {
						/* 同 PaneHeader：外部文件拖拽一律放行，让宿主的 document 级 drop
						   收到并重置 dragDepth（否则「拖到此处添加」遮罩永久常驻）。 */
						if (drag.sessionId === null && drag.tab === null) { if (window.__dsvDiagOn === true) console.warn("[split-view:diag] drop 放行：没识别出拖拽来源"); return; }
						if (window.__dsvDiagOn === true) console.warn("[split-view:diag] drop", { sessionId: drag.sessionId, tab: drag.tab === null ? null : drag.tab.tabId });
						event.preventDefault();
						event.stopPropagation();
						if (event.target instanceof Element && event.target.closest(".dsv-paneheader") !== null) return;
						const side = narrow ? null : markDropSide(event);
						clearDropSide(event);
						actions.setHover(null);
						/* 已在本栏的会话拖进来 = 空操作。 */
						if (drag.sessionId !== null && pane.tabs.some((candidate) => candidate.sessionId === drag.sessionId)) {
							actions.tabDragEnd();
							return;
						}
						actions.dropOnPane(pane.id, side);
					}
				},
				h(PaneHeader, { pane, focused, isLast, paneCount, rowMap, actions, dragging, hover, narrow, statusTick, paneHovered: false }),
				/* ⚠️ 不要按「是不是空白新会话」隐藏：宿主原生对空白会话只隐藏**标签行**
				   （showTabs = !hideChrome && tabs.length > 1），标题/标准模式/费用明细
				   这些按钮照常显示。之前按 hero 隐藏，导致新建标签（空白会话）时整条消失，
				   表现为「单标签有时有、多标签时又没有」。 */
				/* 空白标签（还没发过消息，sessionId 为 null）也保留这条：
				   否则新建标签后整条消失，看起来像「有时有有时没有」。
				   兜底会话取列表里的第一个，只用于让按钮和标题有数据可读。 */
				viewBar.hostBar === true
					? h(HostBar, {
							sessionId: sessionId ?? fallbackSessionId(sessions),
							showChrome: true,
							sessions,
							SessionProvider,
							/* 「更多操作」（⋯）的宿主工厂：宿主 ConversationRoot 把它内联画在 headerUtilities 里，
							   我们用 key=conversation 接管 main 后那棵树不再渲染，需要在这里补画一次。 */
							renderFactorySlot,
							/* top 模式的切换条交给 HostBar 内部渲染，才能和标题/标准模式/子智能体
							   排在同一行；放不下由 HostBar 自己换行。没有 HostBar 时退化成一整行。 */
							viewBar:
								vbInline === true && wantInline === true
									? h(ViewBar, { sessionId, placement: "top", prefsState: viewBar.state, onNeed: reportVbNeed })
									: null,
							rightAvail,
							onRightNeed: reportRightNeed
						})
					: vbInline === true && wantInline === true
						? h(ViewBar, { sessionId, placement: "top", prefsState: viewBar.state, onNeed: reportVbNeed })
						: null,
				/* 放不下 → 切换条降为独立第二行（装在会话头下面）。 */
				wantInline === true && vbInline !== true
					? h(ViewBar, { sessionId, placement: "top", prefsState: viewBar.state, onNeed: reportVbNeed })
					: null,
				h(
					"div",
					{ className: "dsv-body" },
					/* 把「这一栏的 id」注入组件树：宿主的附件槽位组件靠它判断自己属于哪一栏。 */
					h(
						PaneIdCtx.Provider,
						{ value: pane.id },
						(pane.tabs.length > 0 ? pane.tabs : [{ id: "__blank", sessionId: null }]).map((tab) => {
							const tabSessionId = tab.sessionId ?? null;
							const tabRow = tabSessionId === null ? void 0 : rowMap.get(tabSessionId);
							const tabHero = tabRow === void 0 || isPaneBlankRow(tabRow, tabSessionId);
							const tabActive = tab.id === slotActiveId;
							return h(
								"div",
								{ key: tab.id, className: "dsv-tab-slot", "data-active": tabActive ? "1" : "0" },
								h(TabContentMemo, {
									sessionId: tabSessionId,
									hero: tabHero,
									active: tabActive,
									sessions,
									renderFactorySlot,
									SessionProvider,
									renderSlot,
									viewBarOn: viewBar.enabled === true
								})
							);
						})
					)
				),
				/* bottom 模式不再画在栏内底部 —— 它由 StatusBar 挂到底栏左边
				   （用户要求：切换条在底部时搬到最底那行的左侧，统计信息挪右边）。 */
				// 松手前就把结果画出来：这一侧会出现一栏、占一半宽。
				hover !== null && hover.kind === "split" ? h(DropPreview, { side: hover.side }) : null,
				hover !== null && hover.kind === "limit" ? h("div", { className: "dsv-limit-toast" }, t("最多支持 {0} 栏", [MAX_PANES])) : null
			);
		}

		/**
		 * The ghost the pointer drags around before release: it shows the pane that
		 * WOULD be created on this side, at the width it would take, plus the exact
		 * wording of what release does. Purely visual — pointer-events are off.
		 */
		function DropPreview(props) {
			const { side } = props;
			return h(
				"div",
				{ className: "dsv-droppreview", "data-side": side === "left" ? "left" : "right", "aria-hidden": "true" },
				h(
					"div",
					{ className: "dsv-droppreview-mini" },
					h("span", { style: { width: "30px" }, "data-new": side === "left" ? "1" : "0" }),
					h("span", { style: { width: side === "left" ? "54px" : "30px" }, "data-new": side === "right" ? "1" : "0" })
				),
				h("span", { className: "dsv-droppreview-label" }, side === "left" ? t("松手：在这一栏左侧新开一栏") : t("松手：在这一栏右侧新开一栏"))
			);
		}

		const PaneMemo = react.memo(Pane);

		function formatTokens(value) {
			if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return "0";
			if (value >= 1e6) return `${(value / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
			if (value >= 1e3) return `${(value / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
			return String(Math.round(value));
		}

		function formatDuration(ms) {
			if (typeof ms !== "number" || !Number.isFinite(ms) || ms <= 0) return "";
			const minutes = Math.round(ms / 60000);
			if (minutes < 60) return `${minutes}m`;
			const hours = Math.floor(minutes / 60);
			const rest = minutes % 60;
			return rest > 0 ? `${hours}h${rest}m` : `${hours}h`;
		}

		/**
		 * Hermes-style status line for the focused tab: context fill, token usage and
		 * timing straight out of the session projections the host already publishes.
		 */
		function StatusBar(props) {
			const { state, sessions, viewBar } = props;
			// The host's own composer dock (cost meter + 上下文百分比 + 轮/步 · tok/s) is
			// cramped inside a narrow pane. We MOVE the focused pane's real row into the
			// bar (buttons stay clickable), and hide the other panes' copies.
			const [dockHostRef, hasDock] = useDockHost(state);
			// The status line is the only part that wants live numbers, so it keeps its
			// own subscription instead of dragging every pane along on each token.
			const rows = sessionRows(useSessionList(sessions));
			const pane = state.panes.find((candidate) => candidate.id === state.focusPaneId) ?? state.panes[0];
			const tab = pane === void 0 ? void 0 : pane.tabs.find((candidate) => candidate.id === pane.activeTabId) ?? pane.tabs[0];
			const row = tab?.sessionId ? rows.find((candidate) => candidate.id === tab.sessionId) : void 0;
			const values = row?.projectionValues ?? {};
			/* The list projection only publishes tokenUsage / userQuestions /
			   subagentTiming; contextPressure lives inside a session scope and cannot
			   be read from out here, so the bar reports what actually exists. */
			const usage = values.tokenUsage ?? {};
			const questions = values.userQuestions ?? {};
			const timing = values.subagentTiming ?? {};

			const items = [];
			const rounds = (Array.isArray(questions.settled) ? questions.settled.length : 0) + (Array.isArray(questions.active) ? questions.active.length : 0);
			if (!hasDock) {
				// Fallback（空白页 / 该会话还没挂上宿主统计行时）：用 projection 里的数字顶着。
				if (rounds > 0) items.push(h("span", { className: "dsv-stat", key: "rounds" }, h("span", { className: "dsv-stat-label" }, t("轮次")), h("span", null, String(rounds))));
				const uncached = usage.uncachedInputTokens ?? 0;
				const cached = usage.cacheReadTokens ?? 0;
				const used = uncached + cached + (usage.outputTokens ?? 0);
				if (used > 0) items.push(h("span", { className: "dsv-stat", key: "use" }, h("span", { className: "dsv-stat-label" }, t("用量")), h("span", null, `${formatTokens(used)} tok`)));
				if (cached > 0 && uncached + cached > 0) {
					const rate = Math.round((cached / (cached + uncached)) * 100);
					items.push(h("span", { className: "dsv-stat", key: "cache" }, h("span", { className: "dsv-stat-label" }, t("缓存命中")), h("span", null, `${rate}%`)));
				}
			}
			const spent = formatDuration(timing.settledMs);
			if (spent !== "") items.push(h("span", { className: "dsv-stat", key: "time" }, h("span", { className: "dsv-stat-label" }, t("智能体")), h("span", null, spent)));
			if (items.length === 0 && !hasDock) items.push(h("span", { className: "dsv-stat", key: "hint" }, t("没有可用的统计")));

			/* 底栏布局随视图切换条的位置变（用户口径 2026-11-08）：
			     · 切换条在「顶部」 → 底栏保持原样，统计信息**居中**
			     · 切换条在「底部」 → 切换条搬到**底栏左边**，统计信息整体**靠右**
			   两件事解耦：切换条属于「栏内的导航」，统计信息属于「本栏汇总」。 */
			const vb = viewBar ?? { enabled: false, placement: "top", state: {} };
			const focusSessionId = typeof tab?.sessionId === "string" ? tab.sessionId : null;
			const vbInBar = vb.enabled === true && vb.placement === "bottom" && focusSessionId !== null;
			return h(
				"div",
				{ className: "dsv-statusbar", "data-vb": vbInBar ? "bottom" : "top", "data-hasdock": hasDock ? "1" : "0" },
				vbInBar
					? h("div", { className: "dsv-vb-left" }, h(ViewBar, { sessionId: focusSessionId, placement: "bottom", prefsState: vb.state }))
					: null,
				h("div", { className: "dsv-statgroup" }, h("div", { className: "dsv-dockhost", ref: dockHostRef }), items)
			);
		}

		/* 宿主统计行（输入框上方那一排：费用 / 上下文）的定位。
		   2026-11-19：新宿主给 composer dock 容器加了 `data-composer-dock`，
		   而 cost-meter 的输入框按钮类名从旧的 `.cm-stat-dock` 换成了 `.cm-dp`。
		   以前插件只认 `.cm-stat-dock`，找不到行 → 底栏退回兜底统计，
		   各栏自己的原生行也没被隐藏，于是每栏一份 + 底栏一份（用户截图）。
		   现在优先用宿主稳定的 `[data-composer-dock]` 整行；旧宿主没有这个属性时
		   再退回旧类的「上两级」定位。 */
		function dockRowsIn(scope) {
			const rows = [];
			for (const root of Array.from(scope.querySelectorAll("[data-composer-dock]"))) {
				if (rows.indexOf(root) < 0) rows.push(root);
			}
			if (rows.length > 0) return rows;
			for (const dock of Array.from(scope.querySelectorAll(".cm-stat-dock"))) {
				const row = dock.parentElement?.parentElement ?? null;
				if (row !== null && rows.indexOf(row) < 0) rows.push(row);
			}
			return rows;
		}

		/**
		 * Moves the FOCUSED pane's real composer dock row (`.GRgSLq_dock`: 轮步・tok/s、
		 * 费用明细、缓存命中、上下文已用％、本会话费用…) into the workspace status bar,
		 * instead of copying its text.
		 *
		 * 2026-11-07 用户反馈：以前这个行在每栏里，能点「费用明细」「上下文占用」看详情；
		 * 我最早是「隐藏原行 + 抄文本」，于是按钮全没了。现在直接把宿主那一行 DOM 节点
		 * 搬进底栏（同一个 React root，事件委托照旧），所以按钮、弹层、悬停全部还原；
		 * 非焦点栏的行仍然隐藏，底栏只显示焦点栏这一份。
		 * 搬走后宿主重渲染若把这一行换掉，轮询会把新的节点再搬进来。
		 */
		function useDockHost(state) {
			const hostRef = react.useRef(null);
			const [hasDock, setHasDock] = react.useState(false);
			const focusId = state.focusPaneId;
			react.useEffect(() => {
				let moved = null;
				let disposed = false;
				const detach = () => {
					if (moved === null) return;
					const { node, parent, next } = moved;
					moved = null;
					try {
						if (parent !== null && parent.isConnected === true) {
							parent.insertBefore(node, next !== null && next.parentNode === parent ? next : null);
						}
					} catch {}
				};
				/**
				 * True while we still hold the focused pane's row inside our bar.
				 *
				 * Once the row lives in the status bar the focused pane no longer
				 * contains it, so a plain rescan finds nothing and drags it back into
				 * the pane — and the next tick moves it out again. That two-per-second
				 * hop is what the user saw as 「底部一直在跳」. So: if we hold it, do
				 * nothing at all; only look for a row when we don't hold one.
				 */
				const holds = () => moved !== null && moved.node.isConnected === true && moved.node.parentNode === hostRef.current;
				/**
				 * 底栏里只许有「当前焦点栏那一行」。
				 *
				 * 宿主重渲染时会把统计行换成新节点：旧节点被 React 抛弃，却仍留在我们
				 * 的容器里（它已经不归 React 管），于是底栏会同时显示两行、甚至越攒越多
				 * —— 用户报的「底部显示两个或多个」就是这个。所以每次扫描先把容器里
				 * 多余的子节点清掉，只留手里这一行。
				 */
				const prune = (host) => {
					for (const child of Array.from(host.children)) {
						if (moved !== null && child === moved.node) continue;
						try {
							host.removeChild(child);
						} catch {}
					}
				};
				let observedHost = null;
				let observer = null;
				const watch = (host) => {
					if (observedHost === host) return;
					if (observer !== null) observer.disconnect();
					observedHost = host;
					if (typeof MutationObserver !== "function") return;
					observer = new MutationObserver(() => {
						if (disposed) return;
						prune(host);
					});
					observer.observe(host, { childList: true });
				};
				/**
				 * 把栏内除了「我们手里那一行」之外的统计行全部藏掉。
				 *
				 * 宿主重渲染会造出新的统计行节点，我们搬走的是旧节点、它管不着新节点，
				 * 于是同一栏里会同时出现「栏内可见的一份」+「底栏那一份」。必须每轮都清。
				 */
				const hideStrayRows = (host) => {
					const keep = moved !== null ? moved.node : null;
					for (const pane of Array.from(document.querySelectorAll(".dsv-pane"))) {
						/* 只认这一栏**当前激活标签**里的统计行：同栏其它标签现在也常驻挂载
						   （display:none），它们各自带一份统计行，扫全栏会误把它们当成
						   「宿主重建的新行」，于是底栏数据每轮来回跳。 */
						const scope = pane.querySelector('.dsv-tab-slot[data-active="1"]') ?? pane;
						for (const row of dockRowsIn(scope)) {
							if (row === keep) continue;
							if (host.contains(row)) continue;
							if (row.style.display !== "none") row.style.display = "none";
						}
					}
				};
				/**
				 * 栏里是否存在「我们没搬走的那一行」。
				 *
				 * 有 = 宿主又重建了一份统计行（旧节点被 React 抛弃）。这一步必须放在
				 * hideStrayRows 之前判断，因为 hide 会给它打 display:none，但它仍是活节点。
				 */
				const findFreshRow = (host) => {
					/* 2026-11-09：只看**焦点栏**里的行。以前扫所有栏，结果别的栏（被我们
					   藏起来的行）永远算作「新行」，于是每 500ms 都判定「宿主重建了」→
					   把我们手里那行又拆回去、再搬进来 → 底栏两份数字来回闪。
					   焦点栏里没有新行 = 没重建，保持现状。 */
					const focusedPaneEl = Array.from(document.querySelectorAll(".dsv-pane")).find((p) => p.getAttribute("data-focus") === "1") ?? null;
					if (focusedPaneEl === null) return null;
					const focused = focusedPaneEl.querySelector('.dsv-tab-slot[data-active="1"]') ?? focusedPaneEl;
					for (const row of dockRowsIn(focused)) {
						if (host.contains(row)) continue;
						if (moved !== null && row === moved.node) continue;
						return row;
					}
					return null;
				};

				const scan = () => {
					if (disposed) return;
					const host = hostRef.current;
					if (host === null) return;
					watch(host);
					prune(host);
					/* 关键：即使已经稳住了焦点行（holds()），也必须继续隐藏「栏内其它行」。
					   宿主在焦点栏里重渲染时会**新建一份**统计行，而我们手里那一份已经搬进底栏、
					   与它无关 —— 于是同一栏里出现两份可见的行：一份在栏内（y≈770），
					   一份在底栏（y≈796）。用户看到的就是「底栏数据和栏内数据重复显示」。
					   旧代码在 holds() 时直接 return，漏掉了这一步隐藏。 */
					if (holds()) {
						/* 手里这份还挂着，**不代表它还活着**：宿主每次重渲染都会新建一行、
						   把旧节点抛弃（React 不再管它），而旧节点的 isConnected / parentNode
						   全部照旧成立 → holds() 恒为真，于是我们永远握着一个死节点，
						   底栏那些按钮点了没反应（onClick 还在 fiber 上，但组件已不参与渲染）。
						   判据：栏里只要又出现了一行（容器外的），就一定是宿主新建的 → 换掉它。 */
						if (findFreshRow(host) === null) {
							hideStrayRows(host);
							/* 2026-11-09：原来这里直接 return，不置 hasDock。
							   target===null 的瞬间会把 hasDock 置 false（下面 3749），
							   之后每轮扫描都走这条早退，状态永远回不到 true → 兜底统计
							   「用量 / 缓存命中」和底栏里的原生行并排显示两份（用户报的重复）。
							   行确实握在手里，就必须置真。 */
							setHasDock(true);
							return;
						}
					}
					// The host re-rendered and swapped the row out from under us: forget
					// the stale node and pick the fresh one up below.
					if (moved !== null && moved.node.isConnected !== true) moved = null;
					let target = null;
					for (const pane of Array.from(document.querySelectorAll(".dsv-pane"))) {
						const focusedPane = pane.getAttribute("data-focus") === "1";
						/* 同上：只看当前激活标签，非活动标签里的统计行不参与「焦点行」判定。 */
						const scope = pane.querySelector('.dsv-tab-slot[data-active="1"]') ?? pane;
						// 同一栏里也可能出现多行（宿主重建后新旧并存）：只留第一行做焦点行，
						// 其余全部隐藏，绝不把第二行搬进底栏。
						const rows = dockRowsIn(scope);
						for (const row of rows) {
							if (focusedPane && target === null) target = row;
							else if (row.style.display !== "none") row.style.display = "none";
						}
					}
					if (target === null) {
						/* 2026-11-09：焦点栏没有原生统计行（工具页 / 宿主还没挂上）时，
						   必须把手里那一份**还回去并清出底栏**，否则底栏会同时留着
						   「上一栏的原生行」和「本栏的兜底统计」→ 用户看到的重复两份。 */
						const stale = moved;
						detach();
						if (stale !== null) {
							try {
								stale.node.style.display = "none";
							} catch {}
						}
						prune(host);
						setHasDock(false);
						return;
					}
					/* 2026-11-09：行已经在位同样要置真，否则 hasDock 一旦被瞬时置灰就再也回不来。 */
					if (moved !== null && moved.node === target && target.parentNode === host) {
						setHasDock(true);
						return;
					}
					// 换焦点时先把上一栏那行原地藏掉再搬新的：否则它会以“可见”状态
					// 留在旧栏里（底栏一份 + 旧栏一份 = 用户看到的“显示两个”）。
					const previous = moved;
					detach();
					if (previous !== null) {
						try {
							previous.node.style.display = "none";
						} catch {}
					}
					if (target.parentNode !== host) {
						moved = { node: target, parent: target.parentNode, next: target.nextSibling };
						try {
							host.appendChild(target);
						} catch {
							moved = null;
							setHasDock(false);
							return;
						}
					}
					if (target.style.display !== "") target.style.display = "";
					setHasDock(true);
				};
				scan();
				const timer = setInterval(scan, 500);
				return () => {
					disposed = true;
					clearInterval(timer);
					if (observer !== null) observer.disconnect();
					detach();
				};
			}, [focusId]);
			return [hostRef, hasDock];
		}
		/**
		 * The plugin settings page. Reachable from the sidebar entry and from the
		 * gear in the tab bar; also what you see while the workspace is switched off.
		 */
		//#region 视图条（会话视图切换）
		/**
		 * 读宿主注册的全部「会话视图」。
		 *
		 * 这是本功能**能自动兼容任意插件**的关键：数据源是宿主的
		 * `conversation.view` 注册表（kind:list / scope:session），
		 * 任何插件用 ctx.slots.inject 注册的视图都会出现在这里 ——
		 * 我们一个 id 都不写死，所以将来装了什么新插件都不用改本插件。
		 *
		 * label 在宿主里可能是函数（跟随 locale 变化），也可能直接是字符串。
		 * 取不到就退回 id，绝不因为别人插件给了怪值就崩掉整条。
		 */
		function readViewTabs() {
			const out = [];
			try {
				const slots = service("slots");
				const entries = slots?.entries?.("conversation.view") ?? [];
				for (const entry of entries) {
					const id = entry?.options?.id;
					if (typeof id !== "string" || id === "") continue;
					let label = entry.options.label;
					try {
						if (typeof label === "function") label = label();
					} catch {
						label = void 0;
					}
					out.push({
						id,
						label: typeof label === "string" && label !== "" ? label : id,
						order: typeof entry.options.order === "number" ? entry.options.order : 0
					});
				}
			} catch {
				/* 宿主没暴露 slots 时安静退回空表 */
			}
			return out;
		}

		/**
		 * 每个会话当前选中的视图 id。
		 *
		 * 存全局 Map 而不是 React state，是因为写它的是栏内的切换条、
		 * 读它的是宿主树里的 views 覆盖组件，两边不是同一棵子树。
		 * version 当 useSyncExternalStore 的快照，任何一次写入都让所有读者重渲染。
		 *
		 * ⚠️ 没写过 = 不覆盖：视图仍由宿主自己的 per-session store 决定，
		 * 这样用户没碰过视图条时行为与原生完全一致。
		 */
		const VIEW_STATE = {
			map: new Map(),
			version: 0,
			listeners: new Set(),
			getSnapshot() {
				return VIEW_STATE.version;
			},
			subscribe(listener) {
				VIEW_STATE.listeners.add(listener);
				return () => {
					VIEW_STATE.listeners.delete(listener);
				};
			},
			get(sessionId) {
				if (typeof sessionId !== "string") return void 0;
				return VIEW_STATE.map.get(sessionId);
			},
			set(sessionId, viewId) {
				if (typeof sessionId !== "string" || sessionId === "") return;
				if (VIEW_STATE.map.get(sessionId) === viewId) return;
				VIEW_STATE.map.set(sessionId, viewId);
				VIEW_STATE.version += 1;
				for (const listener of [...VIEW_STATE.listeners]) {
					try {
						listener();
					} catch {
						/* 坏订阅者不该拖垮切换 */
					}
				}
			}
		};

		/**
		 * 注册表订阅：别的插件后来注册/卸载视图时要能刷新。
		 *
		 * 宿主 `slots.subscribe` 存在就用它；不存在就 2s 轮询兜底
		 * （宿主那里 `list.subscribe` 实测不推送，所以两条路都留着）。
		 */
		function useViewTabs() {
			const [tabs, setTabs] = react.useState(() => readViewTabs());
			react.useEffect(() => {
				let alive = true;
				const refresh = () => {
					if (!alive) return;
					const next = readViewTabs();
					setTabs((prev) => {
						if (prev.length === next.length && prev.every((tab, index) => tab.id === next[index].id && tab.label === next[index].label && tab.order === next[index].order)) return prev;
						return next;
					});
				};
				let dispose = null;
				try {
					const slots = service("slots");
					if (typeof slots?.subscribe === "function") {
						dispose = slots.subscribe("conversation.view", refresh);
					}
				} catch {
					dispose = null;
				}
				const timer = setInterval(refresh, 2000);
				return () => {
					alive = false;
					clearInterval(timer);
					if (typeof dispose === "function") {
						try {
							dispose();
						} catch {}
					}
				};
			}, []);
			return tabs;
		}

		/** 把注册表 + 用户配置合成最终要显示的序列。 */
		function arrangeViewTabs(tabs, order, hidden) {
			const rank = new Map();
			order.forEach((id, index) => rank.set(id, index));
			const sorted = [...tabs].sort((a, b) => {
				const ra = rank.has(a.id) ? rank.get(a.id) : Number.MAX_SAFE_INTEGER;
				const rb = rank.has(b.id) ? rank.get(b.id) : Number.MAX_SAFE_INTEGER;
				if (ra !== rb) return ra - rb;
				if (a.order !== b.order) return a.order - b.order;
				return a.id < b.id ? -1 : 1;
			});
			const hiddenSet = new Set(hidden);
			return {
				shown: sorted.filter((tab) => !hiddenSet.has(tab.id)),
				folded: sorted.filter((tab) => hiddenSet.has(tab.id))
			};
		}

		/**
		 * 一个栏的视图内容。通过 `renderFactorySlot(CONTENT_FACTORY, …, {slots:{views: PaneViews}})`
		 * 替换宿主自己的 ConversationSessionView。
		 *
		 * 作用等于宿主那个默认实现（renderSlot("conversation.session")），
		 * 区别只在于：用户在本插件的视图条上选了某个视图时，把 `view` 显式传下去。
		 *
		 * ⚠️ wrapper 上的 key 是必须的：实测同一个 conversation.session 槽
		 * 只换 `view` 参数不会重新渲染宿主内容，必须让这层 DOM 重建。
		 */
		function PaneViews(props) {
			react.useSyncExternalStore(VIEW_STATE.subscribe, VIEW_STATE.getSnapshot, VIEW_STATE.getSnapshot);
			const desired = VIEW_STATE.get(props.sessionId);
			const args = desired === void 0 ? {} : { view: desired };
			/* ⚠️ 用 Fragment + key，不要多套一层 div。
			   多一层 DOM 会把宿主的 flex 链切断：宿主是
			     scrollBody（滚动容器）> viewArea（flex:1）+ composerSeat（sticky bottom:0）
			   中间插一层 wrapper 后，viewArea 的高度不再参与 scrollBody 的排版，
			   实测对话记录一长（1310px）输入框就被挤到内容中间、更长时直接跑出屏幕（y=-7427）。
			   Fragment 上的 key 同样能让子树在换视图时重建，但不产生任何 DOM 节点。 */
			return h(react.Fragment, { key: desired === void 0 ? "__host" : desired }, props.renderSlot("conversation.session", args));
		}

		//#region 宿主槽位渲染器（通用）
		/**
		 * 槽位注册表的版本号。
		 *
		 * 别的插件注册/卸载条目时要能重渲染，但宿主那条订阅通道实测不可靠
		 * （同 list.subscribe 一样不推送）。所以这里只做一件事：每 2s 比对一次
		 * 头部几个槽的「条目指纹」，变了就 bump。全局只跑一个定时器，不是每栏一个。
		 */
		const SLOT_REV = {
			rev: 0,
			listeners: new Set(),
			getSnapshot() {
				return SLOT_REV.rev;
			},
			subscribe(listener) {
				SLOT_REV.listeners.add(listener);
				return () => {
					SLOT_REV.listeners.delete(listener);
				};
			},
			bump() {
				SLOT_REV.rev += 1;
				for (const listener of [...SLOT_REV.listeners]) {
					try {
						listener();
					} catch {
						/* 坏订阅者不该拖垮整体 */
					}
				}
			}
		};

		/** 本插件关心的宿主槽位。加新容器时把槽名加进来，就会自动纳入指纹。 */
		const WATCHED_SLOTS = [
			"conversation.session.header.lineage",
			"conversation.session.header.actions",
			"conversation.session.header.utilities",
			"conversation.session.header.corner",
			"conversation.session.header.views.actions",
			"conversation.view"
		];

		/**
		 * 读一个槽位里的全部条目。
		 *
		 * ⚠️ 这是「兼容任意插件」的唯一正确姿势：**永远读注册表，不写死 id**。
		 * 以后任何插件（包括官方新插件）往这个槽位注册，都会自动出现在这里。
		 * 槽名是固定的少数几个（宿主 conversation.* 共 46 个），不是无限的。
		 */
		function readSlotEntries(slotName) {
			const out = [];
			try {
				const slots = service("slots");
				const list = slots?.entries?.(slotName) ?? [];
				for (const entry of Array.isArray(list) ? list : []) {
					if (typeof entry?.component !== "function") continue;
					const options = entry.options ?? {};
					out.push({
						key: String(options.id ?? `anon-${out.length}`),
						entry,
						order: typeof options.order === "number" ? options.order : 0
					});
				}
			} catch {
				/* 宿主没暴露 slots 时安静退回空表 */
			}
			out.sort((a, b) => (a.order !== b.order ? a.order - b.order : a.key < b.key ? -1 : 1));
			return out;
		}

		/** 空白标签没有会话 id 时，拿列表第一个当展示兜底（只读，不写任何状态）。 */
		function fallbackSessionId(sessions) {
			try {
				const snapshot = sessions?.list?.getSnapshot?.();
				const ids = snapshot?.ids ?? [];
				return typeof ids[0] === "string" ? ids[0] : null;
			} catch {
				return null;
			}
		}

		/** 一个槽位的条目 + 注册表变化时自动刷新。 */
		function useSlotEntries(slotName) {
			react.useSyncExternalStore(SLOT_REV.subscribe, SLOT_REV.getSnapshot, SLOT_REV.getSnapshot);
			return react.useMemo(() => readSlotEntries(slotName), [slotName, SLOT_REV.rev]);
		}

		/**
		 * 把宿主给的快照 store 包成一个「看起来像 hook」的 selector 函数。
		 *
		 * 宿主的组件签名里写的是 `useSessionLogDownload(selector)` 这种，
		 * 而 `entry.inject()` 的 `hooks` 里给的是 store 对象（有 getSnapshot/subscribe）。
		 * 这里把 store 转成组件期待的形状 —— 这是能复用宿主组件的关键一步。
		 */
		function makeSelectorHook(store) {
			return function useStoreSelector(selector) {
				const snapshot = react.useSyncExternalStore(
					(listener) => store.subscribe(listener),
					() => store.getSnapshot(),
					() => store.getSnapshot()
				);
				return typeof selector === "function" ? selector(snapshot) : snapshot;
			};
		}

		/**
		 * 宿主的 `useSessions(selector)`：数据源是会话列表快照（宿主给每个条目注入的标准 prop）。
		 *
		 * 0.2.3 实测：agent-preset 标签、子智能体 lineage 两个组件第一行就调它，
		 * 我们手搓的 props 里没有 → `TypeError: useSessions is not a function`
		 * → 整颗条目被错误边界吞掉，界面上直接没有。这里补一个等价物。
		 * 做成模块级单例：hook 的引用必须稳定，否则每次渲染都是新组件类型。
		 */
		let USE_SESSIONS = null;
		function makeSessionsHook() {
			if (USE_SESSIONS !== null) return USE_SESSIONS;
			try {
				const sessions = SERVICES.sessions ?? service("sessions");
				if (sessions === void 0 || sessions === null || sessions.list === void 0) return null;
				const list = sessions.list;
				USE_SESSIONS = function useSessions(selector) {
					const snapshot = react.useSyncExternalStore(
						(listener) => list.subscribe(listener),
						() => list.getSnapshot(),
						() => list.getSnapshot()
					);
					return typeof selector === "function" ? selector(snapshot) : snapshot;
				};
			} catch {
				return null;
			}
			return USE_SESSIONS;
		}

		/**
		 * 会话级的 useSession：宿主是把它塞在 SessionProvider 里给组件的，
		 * 我们不在那个 scope 里，所以自己造一个 —— 数据源是宿主的会话列表快照。
		 *
		 * ⚠️ 只有列表行里那些字段（id/displayTitle/running/blank/cwd/title），
		 * 没有 `subagent` 这类深层字段。用到深字段的组件会拿到 undefined 而不崩，
		 * 由各自的分支决定画不画。
		 */
		function makeSessionRowHook(sessionId) {
			const sessions = SERVICES.sessions;
			return function useSessionRow(selector) {
				const snapshot = react.useSyncExternalStore(
					(listener) => sessions.list.subscribe(listener),
					() => sessions.list.getSnapshot(),
					() => sessions.list.getSnapshot()
				);
				/* ⚠️ 宿主给的是**单个会话**，不是整个列表快照。
				   早期版本把整个 snapshot 当 session 传下去，组件里 `session.subagent?.address`
				   于是拿到 undefined，再取 `.parentSessionId` 就崩 ——
				   表现是 lineage 两个组件全挂（报 reading 'parentSessionId'）。 */
				const row = snapshot !== void 0 && snapshot !== null && snapshot.byId !== void 0 ? snapshot.byId[sessionId] : void 0;
				return typeof selector === "function" ? selector(row) : row;
			};
		}

		/**
		 * conversation store（组件里的 useStore）。
		 *
		 * 宿主是 `resolveStore(entry.store, …)` 拿到它的；同一实例被多栏共享，所以缓存一次。
		 * 实测它带 `{draft, view, viewRequest}` —— 正好是 `useStore(s => s.view)` 要的东西。
		 * 之前报 `store handle is not registered` 是参数给错了（该用 entry.store 本身）。
		 */
		/** 把某个条目的 store 解析成 {getSnapshot, subscribe} 句柄；解析不了返回 null。 */
		function slotsResolveStore(entry, sessionId) {
			try {
				const slots = service("slots");
				if (typeof slots?.resolveStore !== "function") return null;
				const handle = slots.resolveStore(entry.store, { sessionId });
				if (handle === void 0 || handle === null) return null;
				if (typeof handle.getSnapshot !== "function" || typeof handle.subscribe !== "function") return null;
				return handle;
			} catch {
				return null;
			}
		}

		let CONV_STORE = null;
		function conversationStoreHandle() {
			if (CONV_STORE !== null) return CONV_STORE;
			try {
				const slots = service("slots");
				const entry = (slots.entries?.("conversation.session") ?? [])[0];
				if (entry === void 0 || entry.store === void 0) return null;
				const resolved = slots.resolveStore(entry.store, {});
				if (resolved !== void 0 && resolved !== null && typeof resolved.getSnapshot === "function") CONV_STORE = resolved;
			} catch {
				CONV_STORE = null;
			}
			return CONV_STORE;
		}

		/** 宿主本地的翻译函数。字典没绑上时会返回 key 本身，可接受（不崩）。 */
		function hostTranslate(name) {
			try {
				const locale = SERVICES.ctx?.get?.("locale");
				if (locale !== void 0 && locale !== null && typeof locale.bind === "function") return locale.bind(name ?? "conversation");
			} catch {
				/* 拿不到就退回原样输出 */
			}
			return (key) => key;
		}

		/**
		 * 渲染槽位里的**一个**条目。
		 *
		 * 每个条目自己是一层错误边界：某个第三方组件的 props 我们凑不齐时它自己挂，
		 * 不能把整个栏带走（宿主自己的 header 崩了会整块白屏）。
		 */
		function SlotEntry(props) {
			const { item, sessionId, extra } = props;
			const built = react.useMemo(() => {
				let injected = null;
				try {
					if (typeof item.entry.inject === "function") {
						injected = item.entry.inject(sessionId, { setView: () => {} });
					}
				} catch {
					injected = null;
				}
				const propsForComponent = { ...HOST_SLOT_PROPS };
				delete propsForComponent.SessionProvider;
				delete propsForComponent.renderFactorySlot;
				propsForComponent.sessionId = sessionId;
				propsForComponent.t = hostTranslate(item.entry.locale ?? "conversation");
				if (injected !== null && typeof injected === "object") {
					for (const key of Object.keys(injected)) {
						if (key === "hooks") continue;
						propsForComponent[key] = injected[key];
					}
					const hooks = injected.hooks ?? {};
					for (const key of Object.keys(hooks)) {
						const store = hooks[key];
						if (store === null || store === void 0) continue;
						if (typeof store.getSnapshot !== "function" || typeof store.subscribe !== "function") continue;
						/* hooks.sessionLogDownload → 组件里的 useSessionLogDownload */
						const name = "use" + key.charAt(0).toUpperCase() + key.slice(1);
						propsForComponent[name] = makeSelectorHook(store);
					}
				}
				/* 宿主塞给组件的这几个，我们不在它的 scope 里拿不到，自己造等价物。
				   目的不是行为完全一致，而是让组件能渲染出来、不抛 TypeError。 */
				if (typeof propsForComponent.useSession !== "function") propsForComponent.useSession = makeSessionRowHook(sessionId);
				/* useStore 必须是**这个条目自己的 store**，不是会话的那个。
				   实测 corner 的条目 store 快照是 `{bySession}`（右侧栏展开状态），
				   而 conversation store 快照是 `{draft, view, viewRequest}` —— 给错了就
				   报 `useStore is not a function` 或读到 undefined。 */
				if (typeof propsForComponent.useStore !== "function") {
					let store = null;
					try {
						if (item.entry.store !== void 0) store = slotsResolveStore(item.entry, sessionId);
					} catch {
						store = null;
					}
					if (store === null) store = conversationStoreHandle();
					if (store !== null) {
						propsForComponent.useStore = makeSelectorHook(store);
						/* ⚠️ store 的 actions 也要一起给：组件点了按钮是靠 actions.xxx() 真正改状态的。
							例如右侧栏的 ExpandButton 签名是 `{sessionId, useStore, actions, t, useShortcuts}`，
							没有 actions 时按钮画得出来但点了什么都不发生（用户实测「点了没反应」就是这个）。
							resolveStore 的返回里就带 actions，之前只取了 getSnapshot/subscribe 漏掉了它。 */
						if (propsForComponent.actions === void 0 && store.actions !== void 0) propsForComponent.actions = store.actions;
					}
				}
				if (typeof propsForComponent.useAccess !== "function" && typeof propsForComponent.useRemoteAccess === "function") {
					propsForComponent.useAccess = propsForComponent.useRemoteAccess;
				}
				/* ⚠️ isCurrent 必须强制为 true。
				   宿主给的 isCurrent 判断的是「这个会话是不是宿主主视图的那一个」，
				   我们栏里的会话永远不是 → 它返回 false。
				   而不少按钮的 onClick 第一行就是 `if (!isCurrent()) return;`
				   （实测 context-diagnostics 正是如此），于是按钮画得出来、点了完全没反应。
				   从用户角度看，这一栏就是在看这个会话，判定它「当前」是合理的。 */
				/* 宿主注入的 actions.setExpanded 写的就是**这个会话自己的 store**，
				   所以它本身已经是对的：store 一改，宿主的 syncPresentation 就跟着
				   撑开/收起列宽。这里不再额外调 layout.openRightbar —— 那是第二套状态，
				   两边各写一次正是「列宽开了、store 说是关的」「下一次 sync 又压回 0」
				   的成因。只把异常收在一格里，免得一个第三方按钮的参数错误把整栏带走。 */
				if (propsForComponent.actions !== void 0 && typeof propsForComponent.actions === "object") {
					const inner = propsForComponent.actions;
					if (typeof inner.setExpanded === "function") {
						propsForComponent.actions = {
							...inner,
							setExpanded: (id, value) => {
								try {
									inner.setExpanded(id, value);
								} catch (error) {
									console.warn("[split-view] setExpanded 失败:", error);
								}
							}
						};
					}
				}
				if (typeof propsForComponent.isCurrent === "function") {
					const originalIsCurrent = propsForComponent.isCurrent;
					propsForComponent.isCurrent = () => {
						try {
							if (originalIsCurrent() === true) return true;
						} catch {
							/* 宿主自己判定失败也放行 */
						}
						return true;
					};
				}
				/* ── 0.2.3 的补给：宿主给每个条目注入的一整套「标准 props」。
				   我们手搓时缺哪一个，哪个条目就整格报错消失 —— 实测这一天之内
				   掉了四颗：会话面板(session-panel)、定时任务(schedule-catalog)、
				   子智能体面包屑(lineage)、智能体预设标签(agent-preset)。
				   原则：能拿到真服务就用真的，拿不到就给一个**稳定的空实现**，
				   宁可按钮能点、由宿主自己兜底，也不要整颗按钮凭空消失。 */
				if (typeof propsForComponent.useSessions !== "function") {
					const useSessions = makeSessionsHook();
					if (useSessions !== null) propsForComponent.useSessions = useSessions;
				}
				/* useAccess / useSessionAccess / useWorkspaceAccess(action) → boolean。
				   拿不到权限模型时按「允许」处理（宿主点了之后自己会再判一次）。 */
				if (typeof propsForComponent.useAccess !== "function") propsForComponent.useAccess = () => true;
				if (typeof propsForComponent.useSessionAccess !== "function") propsForComponent.useSessionAccess = () => true;
				if (typeof propsForComponent.useWorkspaceAccess !== "function") propsForComponent.useWorkspaceAccess = () => true;
				/* 条目自己声明的子槽（会话面板开关就靠它渲染那颗「有后台任务」的蓝点）。
				   ⚠️ 宿主的 renderSlot 授权是**按条目绑定**的：拿别处的 renderSlot 渲这种
				   子槽会抛 `slot '…' is not declared by this entry's children`，然后整格没了。
				   这里改成：声明过就用我们自己的通用渲染器画，没声明就**安静返回 null**，
				   一条异常都不往外抛。 */
				const childSlots = item.entry.options !== void 0 && item.entry.options !== null && item.entry.options.children !== void 0 && item.entry.options.children !== null ? item.entry.options.children : null;
				propsForComponent.renderSlot = (slotName) => {
					try {
						if (childSlots === null || Object.prototype.hasOwnProperty.call(childSlots, slotName) === false) return null;
						return h(SlotList, { key: slotName, slotName, sessionId, className: "dsv-slotrow", place: "child" });
					} catch {
						return null;
					}
				};
				if (extra !== void 0) Object.assign(propsForComponent, extra);
				return propsForComponent;
			}, [item, sessionId, extra]);

			/* 外面包一层带 id 的容器：出错时能看出是谁，CSS 也能按条目单独调。
			   注意必须是 inline-flex 且不改变高度，否则会把 header 拉伸。 */
			/* 上下文诊断这类条目：点下去它会去开右栏 tab。它内部按会话做事
			   （request.target.sessionId），并且会自己调 workspace.openSession 把
			   主视图切过去、再等 sidebarRight.mounted 变成那个会话 —— 所以我们
			   只需要把**这一栏会话的 store 展开状态**提前写好：store 一变，
			   宿主的 syncPresentation 就把列宽撑开，诊断的 tab 一生成就有地方显示。
			   不再单独调 layout.openRightbar：那是第二套状态，两边各写一次会打架。 */
			const needsRightbar = item.entry.options !== void 0 && item.entry.options !== null && item.entry.options.id === "dsh-better-sidebar:context-diagnostics";
			const preOpen = needsRightbar
				? {
						onClickCapture: () => {
							try {
								openRightbarFor(sessionId);
							} catch (error) {
								console.warn("[split-view] 诊断前展开右栏失败:", error);
							}
						}
					}
				: null;
			return h(
				SlotBoundary,
				{ name: item.key },
				h("div", { className: "dsv-slotitem", "data-slot-entry": item.key, ...(preOpen ?? {}) }, h(item.entry.component, built))
			);
		}

		/** 单个第三方组件失败时的屏障：吞掉错误，只让这一格消失。 */
		class SlotBoundary extends react.Component {
			constructor(props) {
				super(props);
				this.state = { failed: false };
			}
			static getDerivedStateFromError() {
				return { failed: true };
			}
			componentDidCatch(error) {
				if (typeof console !== "undefined") console.warn(`[split-view] 槽位组件 ${this.props.name} 渲染失败:`, error);
			}
			render() {
				return this.state.failed === true ? null : this.props.children;
			}
		}

		/** 渲染一个槽位里的全部条目。 */
		function SlotList(props) {
			const { slotName, sessionId, className, extra, place } = props;
			const items = useSlotEntries(slotName);
			if (items.length === 0) return null;
			return h(
				"div",
				{ className: className ?? "dsv-slotrow", "data-slot-place": place ?? "" },
				...items.map((item) => h(SlotEntry, { key: item.key, item, sessionId, extra }))
			);
		}
		//#endregion

		/**
		 * 宿主会话头的生活区：左侧标题/面包屑，右侧那排按钮。
		 *
		 * 数据全部来自宿主槽位注册表 —— 装上任何新插件、官方发布新按钮，
		 * 只要它注册进这 5 个槽位之一，这里就自动出现，本插件不用改代码。
		 *
		 * 每格都有自己的错误边界（见 SlotEntry），一个第三方组件挂了只消失一格。
		 */
		/**
		 * 有些宿主的 header 组件（如 dsh-better-sidebar 的「展开底部面板」）
		 * 不通过 inject/store 暴露状态，而是把自己的 store 直接闭包进组件：
		 * `() => jsx(BottomDockToggle, { store })`。
		 * 那个 store 默认没有绑定会话（getSnapshot().sessionId === undefined），
		 * 于是 `store.reduce(toggleBottomPanel)` 读到 undefined 状态 → 点按钮毫无反应。
		 * 宿主原生是绑定过的，所以原生能点。
		 *
		 * 这里在渲染后从 DOM 反查 fiber、取出组件 props 上的 store，补 setSession。
		 * 只在 sessionId 不匹配时调用，且吞掉所有异常（拿不到就算了，不影响别的条目）。
		 */
		function adoptClosureStores(root, sessionId) {
			if (root === null || root === void 0 || sessionId === null || sessionId === void 0) return;
			const nodes = root.querySelectorAll("button, [data-dsh-bottom-toggle], [data-slot-entry]");
			const seen = new Set();
			for (const node of nodes) {
				const key = Object.keys(node).find((k) => k.startsWith("__reactFiber$") || k.startsWith("__reactInternalInstance$"));
				if (key === void 0) continue;
				let fiber = node[key];
				for (let depth = 0; depth < 14 && fiber !== null && fiber !== void 0; depth += 1) {
					const store = fiber.memoizedProps?.store;
					if (store !== null && store !== void 0 && typeof store.setSession === "function" && typeof store.getSnapshot === "function") {
						if (seen.has(store) === false) {
							seen.add(store);
							try {
								if (store.getSnapshot().sessionId !== sessionId) store.setSession(sessionId);
							} catch (error) {
								console.warn("[split-view] 绑定闭包 store 失败:", error);
							}
						}
						break;
					}
					fiber = fiber.return;
				}
			}
		}

		/**
		 * 右侧边栏开关（自绘，替代宿主的 ExpandButton）。
		 *
		 * 为什么不用宿主的：它的源码是
		 *     const expanded = useStore(s => s.bySession[sid]?.layout.expanded ?? false);
		 *     if (expanded && !isMobileDevice()) return null;
		 * 它读的 per-session store 与 sidebarRight 控制器写的**不是同一实例**
		 * （实测那份 expanded 会长期停在 true 不回落），于是「点一下展开、
		 * 收起之后按钮就永久消失」，再也点不到。
		 * 换 store、合成快照、状态拉正都试过，都会被宿主的卸载逻辑绕回去。
		 *
		 * 所以自己画：状态直接问 controller.isExpanded()（唯一真源），
		 * 点击直接调 controller.toggleExpanded()（实测能真正收起/展开列）。
		 */
		/**
		 * 右侧边栏开关（自绘）。
		 *
		 * 宿主原生的 ExpandButton 不能用：它读的 per-session store 与
		 * sidebarRight 控制器写的不是同一实例，展开后 expanded 卡在 true
		 * 不回落，于是「收起之后按钮永久消失」。
		 *
		 * controller.toggleExpanded() 也不能用：它在多栏下依赖「on-screen
		 * 会话」做焦点转移，实测两个 pane 时点了状态变了、列宽却不动。
		 *
		 * 所以这里只做一件事 —— 直接驱动 layout 的右栏轨道：
		 *   · 关：layout.panels.closeRightbar()      → 右列 minmax(0px, 0px)
		 *   · 开：layout.panels.openRightbar(true,false) → 右列 minmax(0px, Npx)
		 * 方向按**实际列宽**判断，不信任何 store。状态也从实际列宽读。
		 */
		/**
		 * 右栏列（真正占宽度的那一格）。
		 *
		 * ⚠️ 不要只认哈希类名（`.mP3x-q_rightbarCol` 之流）：它是 CSS Modules 的
		 * **构建产物**，由**分发通道**的构建决定，与版本号无关 —— 实测：
		 *   · npm 包（web / CLI 宿主，0.2.2-rc.5 与 0.2.3-alpha.2 都一样）→ `pI_x6G_`
		 *   · 桌面版 app.asar（0.2.2-rc.5 / 0.2.3-alpha.2）→ `mP3x-q_`
		 * 拿它当唯一判据，换一条通道跑就可能对不上，依赖它的逻辑会静默退化。
		 *
		 * 稳定判据是宿主自己挂的 `data-rightbar-col` 属性 —— AppFrame 的
		 * RightbarColumn 无条件输出，0.2.2-rc.1 / 0.2.2-rc.5 / 0.2.3-alpha.2
		 * 实测都有（桌面版 asar 里命中 4 次）。哈希类名只保留为极旧宿主的兜底。
		 *
		 * 这样包一层还有一个好处：列选择只剩这一个入口，宿主以后换 DOM 时
		 * 只改这一处即可，不会像以前那样在 4 个地方各写一串哈希。
		 */
		function rightbarColumn() {
			try {
				const stable = document.querySelector("[data-rightbar-col]");
				if (stable !== null) return stable;
				return document.querySelector(".mP3x-q_rightbarCol");
			} catch {
				return null;
			}
		}

		/**
		 * 右栏现在是不是**真的看得见**：以列宽为准，列不存在时才退回 store。
		 *
		 * ⚠️ 不能反过来。`sidebarRight.isExpanded()` 读的是 `mountedSurface()`，
		 * 也就是**宿主主视图那个会话的挂载面**；多栏视图下主视图被本插件替换，
		 * 本栏的会话往往压根没有挂载面 → 它恒返回 false。此时列宽明明是 707，
		 * measure() 却判「没开」，点收起就被算成打开，又把它顶开：
		 * 这正是 Issue #1 里「右栏关不掉」的那条路径。
		 *
		 * 所以顺序固定为：先量实际列宽（唯一的事实），列不在时才问 store。
		 * 列不存在（老宿主 / 右栏还未渲染）时行为与改前完全等价。
		 */
		function rightbarVisible() {
			try {
				const col = rightbarColumn();
				if (col !== null) return col.getBoundingClientRect().width > 1;
				const right = SERVICES.ctx?.get?.("sidebarRight");
				return right !== null && right !== void 0 && typeof right.isExpanded === "function" && right.isExpanded() === true;
			} catch {
				return false;
			}
		}

		/** 右栏控制器（`ctx.sidebarRight`）；拿不到就是 null。 */
		function rightbarController() {
			try {
				return SERVICES.ctx?.get?.("sidebarRight") ?? null;
			} catch {
				return null;
			}
		}

		/**
		 * 读**某个会话自己**的右栏是否展开。
		 *
		 * 宿主把 expanded 记在每个会话的 store 里（`bySession[sid].layout.expanded`），
		 * 而 `controller.isExpanded()` 读的是 `mountedSurface()` —— 也就是**宿主主视图
		 * 那个会话**的挂载面。多栏视图下主视图被本插件替换，本栏会话往往没有挂载面，
		 * 它恒返回 false。所以每栏必须问自己的会话，不能问控制器。
		 *
		 * @param sessionId - 这一栏的会话 id。
		 * @returns 展开为 true；该会话的 store 还没 mint 时返回 false（**不回退**）。
		 */
		function isRightbarExpandedFor(sessionId) {
			if (typeof sessionId !== "string" || sessionId === "") return false;
			const right = rightbarController();
			if (right === null) return false;
			try {
				const surface = right.adopted?.get?.(sessionId)?.store?.getSnapshot?.()?.bySession?.[sessionId];
				/* 没有这个会话的 surface = 这一栏的会话还没被 seat 挂载，它的右栏必然是收起的。
				   **不要**回退到 controller.isExpanded()：那读的是另一个会话的状态，会把
				   「别人开着」误报成本栏开着，用户点一下反而去关了别人的右栏。 */
				if (surface === void 0) return false;
				return surface.layout.expanded === true;
			} catch {
				return false;
			}
		}

		/**
		 * 把「展开/收起」写进**某个会话自己的 store**。这是唯一正确的写入口。
		 *
		 * 只调 `layout.openRightbar()` 是在改列宽轨道，不改 store；宿主下一次
		 * `syncPresentation`（由该会话 seat 的 useLayoutEffect 驱动）读到
		 * `expanded === false`，就把轨道重新压成 0 —— 这正是
		 * 「诊断跑完、内容都在、列宽却是 0」的成因。写 store 则相反：宿主自己会按
		 * store 撑开轨道，两边是同一个状态源，不会再打架。
		 *
		 * @param sessionId - 要写的会话。
		 * @param expanded - true 展开 / false 收起。
		 * @returns 写成功 true；该会话的 store 还没 mint（seat 没挂载）时 false。
		 */
		function writeRightbarExpanded(sessionId, expanded) {
			if (typeof sessionId !== "string" || sessionId === "") return false;
			const right = rightbarController();
			if (right === null) return false;
			let actions = null;
			try {
				actions = right.adopted?.get?.(sessionId)?.store?.actions ?? null;
			} catch {
				actions = null;
			}
			if (actions === null || typeof actions.setExpanded !== "function") return false;
			try {
				actions.setExpanded(sessionId, expanded === true);
				return true;
			} catch (error) {
				console.warn("[split-view] 写右栏展开状态失败:", error);
				return false;
			}
		}

		/**
		 * 打开某一栏的右侧边栏。
		 *
		 * 顺序是「先写状态，后撑轨道」：
		 *   · 该会话的 store 已经 mint（seat 在屏幕上）→ 只写 expanded=true，
		 *     宿主的 syncPresentation 自己会把列宽撑开，不需要碰 layout；
		 *   · 还没 mint（这一栏不是宿主主视图那个会话）→ 先用公开的
		 *     `uiWorkspace.openSession` 把主视图切过去，等 `mounted` 变成它，
		 *     它的 seat 随之挂载、store 随之 mint，再写 expanded。
		 *
		 * 等待是**事件驱动**的（订阅 mounted，命中一次就收手），外加一个 600ms 的
		 * 一次性兜底 —— 只在用户主动开右栏时启动，绝不常驻、不反复重试。
		 *
		 * @param sessionId - 这一栏的会话 id。
		 * @returns 立即写成功 true；需要等挂载也返回 true；完全没有会话 false。
		 */
		function openRightbarFor(sessionId) {
			if (typeof sessionId !== "string" || sessionId === "") return false;
			if (writeRightbarExpanded(sessionId, true) === true) return true;
			const right = rightbarController();
			/* 先把宿主主视图切到该会话：它的 seat 只有在成为「在屏会话」时才会被渲染，
			   而 store 恰好是在那个 seat 渲染时 mint 的。 */
			openMainCompat(sessionId);
			if (right === null || typeof right.mounted?.subscribe !== "function") {
				/* 连 mounted 都拿不到：退一步只开轨道，至少这一帧看得见。 */
				openRightbarCompat(true, false);
				return false;
			}
			let settled = false;
			let unsubscribe = null;
			const settle = () => {
				if (settled === true) return;
				settled = true;
				try {
					unsubscribe?.();
				} catch {
					/* 忽略 */
				}
				if (writeRightbarExpanded(sessionId, true) === true) return;
				/* seat 还没 mint 出 store（极窄的时序窗口）：只开轨道，下一次它挂载后的
				   syncPresentation 会按 store 自行校正。 */
				openRightbarCompat(true, false);
			};
			try {
				unsubscribe = right.mounted.subscribe(() => {
					let mounted = void 0;
					try {
						mounted = right.mounted.getSnapshot();
					} catch {
						mounted = void 0;
					}
					if (mounted === sessionId) settle();
				});
			} catch {
				unsubscribe = null;
			}
			/* 一次性兜底，不是常驻轮询：600ms 还没挂上就收手。 */
			window.setTimeout(settle, 600);
			return true;
		}

		/** 收起某一栏的右侧边栏；写不进 store 才退回只收轨道。 */
		function closeRightbarFor(sessionId) {
			if (writeRightbarExpanded(sessionId, false) === true) return true;
			return closeRightbarCompat();
		}


		/**
		 * 宿主现在是不是停在**会话视图**（而不是插件页 / 插件设置页这类全局面板）。
		 *
		 * 判据与宿主 ui-sidebar-right 自己用的完全一致：
		 *     const visible = usePanelInfo(info => info.activePanelId === null)
		 * 即 `activePanelId === null` = 会话视图，非 null = 全局面板。
		 * 这个字段在 0.2.2-rc.1 起的 layout.panelInfo 里就有（ILayout.panelInfo），
		 * 不是 0.2.3 独有；本插件 `mirrorSettingsFromPanel()` 也早就读它。
		 *
		 * 拿不到 panelInfo（更老的宿主 / 服务还没起来）时返回 true —— 保持原来的补开行为，
		 * 宁可多补一次，也不要在会话视图里把功能关掉。
		 */

		/**
		 * 右栏「该开却没开」的兜底（**单向，只补开**）。
		 *
		 * 宿主右侧栏用两套状态：
		 *   · sidebarRight store 的 layout.expanded —— 上下文诊断、收起按钮读它
		 *   · layout.panelInfo.layoutInfo.rightbarTrack —— 真正决定列宽的
		 * 宿主自己的 syncPresentation 在 store 变化时调
		 * `layout.openRightbar(track, fullscreen)`，而那个 track 来自 store 的偏好，
		 * 某些时序下是 false → 等价于 closeRightbar，列宽被压回 0。
		 * 实测：诊断跑完、内容 25708 字符都在，但 colW=0，面板挤在 0 宽轨道里 → 空白。
		 *
		 * 这里只处理一种情况：**store 说已展开，但列宽是 0** → 补一次 openRightbar。
		 * 绝不处理反方向（store 说收起时不去关），所以不会和宿主的收起逻辑打架，
		 * 也不会把正在进行的过渡动画拉回去。
		 *
		 * ⚠️ 只在**会话视图**里补开（Issue #1 症状 A，2026-11-16 Free-LZJ / 2026-11-20 niiii555）。
		 * 切到全局面板（插件页 / 插件设置页）时，宿主 RightbarSeat 的 active 变 false，
		 * `syncPresentation({shown:false})` 把右列收成 0。只要 sidebarRight 里
		 * per-session 的 `expanded` 仍为 true（宿主有意保留，切回会话还要开着），
		 * 「store 说展开、列宽却是 0」就会命中这段兜底 → 每 900ms 把右栏顶回来，
		 * 表现就是「全局面板下右栏仍占右列、中间面板被挤到左半」。
		 *
		 * 关于复现的边界（重要，别以后再重新踩一遍）：本轮两代宿主（0.2.2-rc.1 /
		 * rc.5 / 0.2.3-alpha.2，npm 与桌面版 asar 都查过）的 RightbarSeat 都是
		 * `shown = active && layout.expanded`、`active = usePanelInfo(info =>
		 * info.activePanelId === null)`，切到全局面板时 `active` 变 false，
		 * `isExpanded()` 也跟着返回 false，兜底的第一道就 return 了 —— 因此本机
		 * 三个宿主采样都没看到回弹。这不等于症状 A 不存在：报告人环境（Windows
		 * 桌面版 0.2.2-rc.1）里选择器是命中的，兜底是活的，只是本地无法重现
		 * 「expanded 仍为 true」那个前置条件。所以这道判断是**按报告人机制写的
		 * 防御**，不能因为本机阴性就删。
		 */

		/**
		 * 右侧边栏开关（自绘）。
		 *
		 * 宿主原生的 ExpandButton 不能用：它读的 per-session store 与
		 * sidebarRight 控制器写的不是同一实例，展开后 expanded 卡在 true
		 * 不回落，于是「收起之后按钮永久消失」。
		 *
		 * 状态与写入都落在**这一栏自己的会话**的 store 上（见 isRightbarExpandedFor /
		 * openRightbarFor）。宿主的两套东西 —— store 的 layout.expanded 和 layout 的
		 * rightbarTrack —— 从此只有一个真源：store。列宽由宿主的 syncPresentation
		 * 跟着 store 走，不再手动拉轨道，也就不会出现「列宽开了、store 说是关的」
		 * 这种两边打架、下一次 sync 又把列宽压回 0 的局面。
		 *
		 * 按钮的长相（图标 / label / aria-pressed）由**这一栏会话自己**的 store 展开状态
		 * 决定：每个标签的折叠/展开互相独立，别的标签开着右栏不影响这一栏的按钮。
		 */
		function rightbarToggleStateOf(sessionId) {
			/* 这一栏**自己这个会话**的右栏展开状态 —— 每个标签互相独立，不跟着别的标签走。
			   会话 store 还没 mint（或空白标签）时才退回实测列宽。 */
			if (sessionId !== null) {
				try {
					const right = rightbarController();
					const adopted = right !== null && right !== void 0 ? right.adopted?.get?.(sessionId) : void 0;
					if (adopted !== void 0 && adopted !== null && adopted.store !== void 0) return isRightbarExpandedFor(sessionId) === true;
				} catch {
					/* 退回实测 */
				}
			}
			return rightbarVisible() === true;
		}
		function RightbarToggle(props) {
			const sessionId = props !== void 0 && props !== null && typeof props.sessionId === "string" ? props.sessionId : null;
			const readOpen = react.useCallback(() => rightbarToggleStateOf(sessionId), [sessionId]);
			const subscribeOpen = react.useCallback((listener) => {
				if (typeof window === "undefined") return () => {};
				let stopped = false;
				let bound = null;
				let unsubscribeStore = null;
				const bind = () => {
					let store = null;
					try {
						const right = rightbarController();
						store = sessionId !== null && right !== null && right !== void 0 ? right.adopted?.get?.(sessionId)?.store ?? null : null;
					} catch {
						store = null;
					}
					if (store === bound) return;
					try {
						unsubscribeStore?.();
					} catch {
						/* 忽略 */
					}
					bound = store;
					try {
						unsubscribeStore = store !== null && typeof store.subscribe === "function" ? store.subscribe(() => { if (stopped !== true) listener(); }) : null;
					} catch {
						unsubscribeStore = null;
					}
				};
				bind();
				/* 兜底：store 还没 mint 时靠定时核对；实例若被替换也会重绑。 */
				const tick = window.setInterval(() => {
					if (stopped === true) return;
					bind();
					listener();
				}, 900);
				window.addEventListener("resize", listener);
				return () => {
					stopped = true;
					window.clearInterval(tick);
					window.removeEventListener("resize", listener);
					try {
						unsubscribeStore?.();
					} catch {
						/* 忽略 */
					}
				};
			}, [sessionId]);
			const open = react.useSyncExternalStore(subscribeOpen, readOpen, readOpen);
			const label = open ? t("收起右侧边栏") : t("打开右侧边栏");
			return h(
				"button",
				{
					type: "button",
					className: "dsv-btn",
					title: label,
					"aria-label": label,
					"aria-pressed": open ? "true" : "false",
					"data-dsv-rightbar-toggle": "1",
					onClick: () => {
						/* 这颗按钮的语义从 0.2.2 起没变过：开/关**右侧边栏**（sidebarRight）。
						   ⚠️ 1.0.58 我一度把点击转交给 0.2.3 新增的「会话面板」开关（栏头那颗
						   三横线）。用户实测：点最右这颗，结果去折叠了别的东西 —— 两个面板
						   不是一回事（会话面板是浮在对话区右侧的小卡片，右侧边栏是带页签的栏）。
						   这里回到正路：状态写 store，列宽交给宿主的 syncPresentation。 */
						/* 只认**这一栏会话自己**的展开状态：别的标签开着右栏跟这一栏没关系。 */
						const isOpen = rightbarToggleStateOf(sessionId);
						const next = !isOpen;
						if (sessionId !== null) {
							if (next === true) openRightbarFor(sessionId);
							else closeRightbarFor(sessionId);
						} else {
							/* 拿不到会话 id（空白标签 / 宿主还没给）时的旧路径：只驱动轨道。 */
							if (next === true) openRightbarCompat(true, false);
							else closeRightbarCompat();
						}
					}
				},
				h(
					"svg",
					{
						/* 直接用宿主自己的图标 sprite，跟官方「打开右侧边栏」按钮是同一个 symbol
						   （官方 ExpandButton 内部就是 IconPanelLeftOutlineRegular →
						   <use href="#dsw-icon-panel-left-outline-regular">）。
						   抄 path 会随宿主版本漂移，引用 symbol 不会。 */
						className: "dsv-icon",
						"aria-hidden": "true",
						focusable: "false"
					},
					h("use", { href: "#dsw-icon-panel-left-outline-regular" })
				)
			);
		}

		/**
		 * 「更多」：把被 .dsv-hostbar-right 裁掉的会话头按钮收进一个下拉菜单。
		 *
		 * 用户口径 2026-11-08（方案 B）：窄栏时次要按钮不要直接消失，要能点。
		 *   · 不做重渲染 —— 菜单项只列出被裁那些按钮的 aria-label，
		 *     点击时直接对**原来那颗按钮**派发 click()。
		 *     这样宿主按钮自己的事件、弹层、快捷键全都照旧，我们只是帮它
		 *     「再露出一个入口」，宿主升级也不会崩（不碰它的渲染）。
		 *   · 没有任何按钮被裁时，这个按钮整个不渲染（栏宽足够时界面保持原样）。
		 */
		function CollapsedActions(props) {
			const { rightRef, availPx, onNeed } = props;
			const [open, setOpen] = react.useState(false);
			const [pos, setPos] = react.useState(null);
			const [items, setItems] = react.useState([]);
			/* 上报「整组按钮全部露出来需要多宽」给外层（Pane），用于「一行 / 两行」判定。
			   用 ref 拿回调：collect 是 useCallback，把 onNeed 放进依赖会让它每次重建。 */
			const needRef = react.useRef(onNeed);
			needRef.current = onNeed;

			const collect = react.useCallback(() => {
				const right = rightRef.current;
				if (right === null) return [];
				const entries = Array.from(right.querySelectorAll("[data-slot-entry]"));
				if (entries.length === 0) return [];
				/* ⚠️ 每次都先全部恢复再重算：上一版只在「当前可见的」里判断，
				   已经藏掉的按钮 rect 宽为 0 被跳过 → 越藏越多 → 最后全藏光，
				   ⋯ 因为 items 为空也不渲染，功能彻底丢失。 */
				for (const entry of entries) entry.style.display = "";
				/* display 刚恢复，这一轮读到的就是「全显真实宽度」——
				   立刻上报给 Pane 做一行/两行判定（这里与 avail 无关，
				   所以不会和下面的折叠结果形成循环）。 */
				let fullNeed = 0;
				for (const entry of entries) {
					const r = entry.getBoundingClientRect();
					if (r.width < 1) continue;
					const button = entry.querySelector("button") ?? entry;
					const label = (button.getAttribute("aria-label") || button.title || "").trim();
					/* 宿主的「更多操作」保持原生显示（见下面 collect 的说明），所以它照常计入「一行需要多宽」—— 少算它会让明明放得下的一行被判成两行。 */
					fullNeed += r.width + 6;
				}
				if (fullNeed > 0 && typeof needRef.current === "function") needRef.current(Math.round(fullNeed));
				const box = right.getBoundingClientRect();
				/* 可用宽度由 Pane 算好传进来（它知道本栏宽、标题宽、切换条要不要占位）。
				   没传就退回按钮组自己的宽度。 */
				const avail = typeof availPx === "number" && availPx > 0 ? availPx : box.width;
				if (!(avail > 0)) return [];
				const clipped = [];
				let used = 0;
				for (const entry of entries) {
					const rect = entry.getBoundingClientRect();
					if (rect.width < 1) continue;
					const button = entry.querySelector("button") ?? entry;
					const label = (button.getAttribute("aria-label") || button.title || "").trim();
					/* 2026-11-08 曾按「右边那一组最多有一个菜单」把宿主「更多操作」收进本插件的
					   ⋯；2026-11-11 证实那样会让宿主菜单点不开（见下），于是改回「各用各的
					   菜单」，只在真的挤不下时才折叠别的按钮。 */
					const isHostMore = isHostMoreLabel(label);
					const need = rect.width + 6;
					/* 宿主的「更多操作」**不再**收进我们这颗「⋯」：它自己的菜单要按锚点按钮的
					   rect 定位，按钮一旦被 display:none 藏起来 rect 就是 0，点我们菜单里
					   那一项转发 click() 过去，宿主的菜单根本打不开 —— 用户 2026-11-11
					   实测「⋯ 里只剩『更多操作』一项，点了没反应」。现在它常驻可见、走它
					   自己的原生菜单；我们的 ⋯ 只装真正被挤掉的按钮。 */
					if (isHostMore === true) {
						used += need;
						continue;
					}
					if (used + need > avail + 1) {
						entry.style.display = "none";
						if (label !== "") clipped.push({ label, clipped: true, button });
					} else {
						used += need;
					}
				}
				return clipped;
			}, [rightRef, availPx]);

			react.useEffect(() => {
				const sync = () => {
					const next = collect().filter((item) => item.clipped === true);
					setItems((prev) => {
						if (prev.length === next.length && prev.every((p, i) => p.label === next[i].label)) return prev;
						return next;
					});
				};
				sync();
				const timer = window.setInterval(sync, 800);
				window.addEventListener("resize", sync);
				return () => {
					window.clearInterval(timer);
					window.removeEventListener("resize", sync);
					const right = rightRef.current;
					if (right !== null) for (const entry of right.querySelectorAll("[data-slot-entry]")) entry.style.display = "";
				};
			}, [collect]);

			if (items.length === 0) return null;

			return h(
				"div",
				{ className: "dsv-slotrow", "data-dsv-collapsed": "1" },
				h(
					"button",
					{
						type: "button",
						className: "dsv-btn",
						title: t("更多"),
						"aria-label": t("更多"),
						"aria-haspopup": "menu",
						"aria-expanded": open ? "true" : "false",
						onClick: (event) => {
							const r = event.currentTarget.getBoundingClientRect();
							setPos({ left: Math.round(Math.max(8, r.right - 200)), top: Math.round(r.bottom + 4) });
							setOpen((value) => !value);
						}
					},
					"⋯"
				),
				open === true
					? h(
							"div",
							{
								className: "dsv-vmenu",
								role: "menu",
								style:
									pos === null
										? void 0
										: { position: "fixed", left: `${pos.left}px`, top: `${pos.top}px`, zIndex: 90 }
							},
							h("div", { className: "dsv-vmenu-head" }, t("更多")),
							...items.map((item) =>
								h(
									"button",
									{
										key: item.label,
										type: "button",
										role: "menuitem",
										className: "dsv-vmenu-item",
										onClick: () => {
											setOpen(false);
											try {
												item.button.click();
											} catch (error) {
												console.warn("[split-view] 转发点击失败:", error);
											}
										}
									},
									h("span", { className: "dsv-vmenu-check", "aria-hidden": "true" }, ""),
									h("span", { className: "dsv-vmenu-label" }, item.label)
								)
							)
						)
					: null
			);
		}

		function HostBar(props) {
			const { sessionId, showChrome, sessions, SessionProvider, viewBar, rightAvail, onRightNeed, renderFactorySlot } = props;
			const hostBarRef = react.useRef(null);
			const rightRef = react.useRef(null);
			react.useEffect(() => {
				if (sessionId === null || sessionId === void 0) return;
				let cancelled = false;
				const run = () => { if (cancelled === false) adoptClosureStores(hostBarRef.current, sessionId); };
				run();
				const timer = window.setTimeout(run, 400);
				return () => { cancelled = true; window.clearTimeout(timer); };
			}, [sessionId]);
			/* ⚠️ useSessionReference 内部有 2 个 hook（useReducer + useEffect），必须**无条件调用**。
			   它原来放在 `showChrome !== true || sessionId === null` 的早退之后：
			   空标签（sessionId=null）先渲染一次（不调 hook），等会话就绪后再调 → hook 数量变化
			   → React #310「Rendered more hooks than during the previous render」，
			   整个工作区被错误边界吞掉、退回原生单栏（2026-11-08 实测）。
			   现在先无条件调用（不可渲染时传 null，内部 effect 自己会跳过），再早退。 */
			const renderable = showChrome === true && sessionId !== null && sessionId !== void 0;
			const { reference } = useSessionReference(sessions, renderable === true ? sessionId : null);
			if (renderable !== true) return null;
			const sessionTitle = String(sessions?.list?.getSnapshot?.()?.byId?.[sessionId]?.displayTitle ?? "").trim();
			const inner = h(
				"div",
				{ className: "dsv-hostbar", ref: hostBarRef },
				/* lineage（子智能体面包屑）：宿主父组件会传 lineageSessionId/displayTitle，
				   我们同样能从会话列表算出来（本级 = 自己）。层级信息只有宿主内部才有，
				   所以子智能体那一路仍会自己判定不画；普通会话显示自己的名字。 */
				h(
					"div",
					{ className: "dsv-hostbar-left" },
					/* lineage（子智能体面包屑）：宿主父组件会传 lineageSessionId/displayTitle，
					   我们同样能从会话列表算出来（本级 = 自己）。层级信息只有宿主内部才有，
					   所以子智能体那一路仍会自己判定不画；普通会话显示自己的名字。
					   ⚠️ 宿主会话头（对话/轨迹/上下文 视图条）**不在这里**，它需要
					   宿主按条目契约注入 owner props，外部挂不上去（见 SessionHead 注释）。 */
					h(SlotList, {
						slotName: "conversation.session.header.lineage",
						sessionId,
						className: "dsv-slotrow",
						place: "lineage",
						extra: {
							lineageSessionId: sessionId,
							displayTitle: sessionTitle,
							openTitle: void 0
						}
					}),
					/* 这里**不再画标题**：标签条上已经有会话名了（如「友好问候」），
					   再画一遍就是重复 —— 用户直接问「上面那个标签页上显示的是什么？」。
					   宿主 lineage 槽渲不出内容时这块就留空，min-width:0 保证它不吃宽度。 */
				),
				/* 视图切换条插在「标题区」和「按钮区」之间：一行放得下就同行，
				   放不下时 .dsv-hostbar 会换行把它推到第二行（用户口径 2026-11-08）。 */
				viewBar !== void 0 && viewBar !== null ? viewBar : null,
				h(
					"div",
					{ className: "dsv-hostbar-right", ref: rightRef },
					h(SlotList, { slotName: "conversation.session.header.actions", sessionId, className: "dsv-slotrow", place: "actions" }),
					h(SlotList, { slotName: "conversation.session.header.utilities", sessionId, className: "dsv-slotrow", place: "utilities" }),
					/* 「更多操作」（⋯）—— 宿主把它画在 headerUtilities 里、utilities 槽之后，
					   是**内联工厂**而不是槽条目：
					     <div class=headerUtilities>
					       {renderSlot('conversation.session.header.utilities', {})}
					       {renderFactorySlot('contextMenu.button', { target:{kind:'sessionHeader',
					          value:{sessionId}}, label: t('header.more'), className: …headerMenuButton, size:'sm' })}
					     </div>
					   我们用 key=conversation / priority=-1 接管 main 后整棵 ConversationRoot 不再渲染，
					   这颗按钮就跟着丢了（用户报「开了插件就没⋯」）。这里按同样的参数补画一次。
					   宿主那个 factory 自己会在「target.kind 没有任何已注册贡献」时 return null
					   （ContextMenuButton 第一行：useRegisteredKinds(kinds => kinds.includes(target.kind))），
					   所以不用我们判空，也不会有空按钮。
					   ⚠️ 宿主那棵已经不在了，此处不会重复渲染出两颗。 */
					typeof renderFactorySlot === "function"
						? h(
								/* 包一层带 data-slot-entry 的容器：折叠逻辑（CollapsedActions.collect）
								   只扫 [data-slot-entry] 来算「一行需要多宽」与决定谁被藏进本插件的「⋯」。
								   工厂自己只给按钮挂 data-context-menu-trigger，不包这一层就会漏算宽度，
								   窄栏时这颗按钮会把后面的东西顶出去。
								   label 仍是「更多操作」，isHostMoreLabel() 会认出它并让它常驻可见
								   ——这正是宿主那颗按钮原有的待遇（它的菜单要按锚点 rect 定位，藏着就点不开）。 */
								"div",
								{ className: "dsv-slotitem", "data-slot-entry": "dsv:contextMenu.button", "data-slot-place": "menu" },
								renderFactorySlot("contextMenu.button", {
									target: { kind: "sessionHeader", value: { sessionId } },
									label: t("更多操作"),
									className: "dsv-btn dsv-hostbar-menu",
									size: "sm"
								})
							)
						: null
				),
				/* corner 槽 = 「展开/收起右侧边栏」的座位（宿主文档原话：这个入口就是
				   conversation header 里的 ExpandButton 那一个位置）。
				   只放我们自绘的开关：宿主的 ExpandButton 展开后会把自己卸载，
				   收起后按钮永久消失；而且再并排渲染一次就会出现两个同样的按钮
				   （用户实测「怎么有两个按钮」）。所以这里不渲染宿主条目。
				   ⚠️ 必须放在 .dsv-hostbar-right **外面**：按钮组会压缩、会裁自己的内容，
				   放里面时这颗会被一起裁掉或和相邻按钮重叠（用户实测三个按钮叠在一起）。 */
				h(CollapsedActions, { key: "dsv-collapsed-actions", rightRef, availPx: rightAvail, onNeed: onRightNeed }),
				h("div", { className: "dsv-slotrow", "data-slot-place": "corner" }, h(RightbarToggle, { key: "dsv-rightbar-toggle", sessionId }))
			);
			/* ⚠️ 必须包 SessionProvider：不少 header 组件（尤其是第三方的）
			   在点击时读 React Context 拿「当前 session」，不在 provider 里就静默失效
			   ——按钮画得出来、点了什么都不发生。这一层不能省。 */
			/* [diag] 宿主会话上下文到底有没有挂上（每栏每会话一次）。 */
			try {
				if (typeof window !== "undefined") {
					const key = "prov|" + String(sessionId) + "|" + (typeof SessionProvider);
					window.__dsvDiag = window.__dsvDiag ?? new Set();
					if (!window.__dsvDiag.has(key)) {
						window.__dsvDiag.add(key);
						if (window.__dsvDiagOn === true) console.warn("[split-view:diag] provider", { sessionId, provider: typeof SessionProvider, hasReference: reference !== void 0 });
					}
				}
			} catch {
				/* 忽略 */
			}
			if (typeof SessionProvider === "function" && reference !== void 0) {
				return h(SessionProvider, { session: reference }, inner);
			}
			return inner;
		}

		/**
		 * 视图切换条。
		 *
		 * 数据全来自宿主注册表，所以：装任何新插件 → 它的视图自动出现在这里，
		 * 本插件不用改一行。显示哪些 / 什么顺序 / 放顶部还是底部，都由设置决定。
		 *
		 * 窄栏策略：先按容器实际宽度算能放几个，放不下的进「…」；
		 * 用户手动关掉的也进「…」。所以「…」里既有被关的也有被挤的。
		 */
		function ViewBar(props) {
			const { sessionId, placement, prefsState, onNeed } = props;
			const tabs = useViewTabs();
			/* 上报「全部标签完整显示需要多宽」给外层（Pane），用于「一行 / 两行」判定。
			   必须在折叠判定之外算：一行判据问的是"不折叠能不能站下"，
			   若拿当前可见（已折叠）的宽度去判，就会「因为已经折叠了，所以算得下」，
			   永远不换行。用 ref 拿回调，避免 effect 依赖变化导致测量循环。 */
			const needRef = react.useRef(onNeed);
			needRef.current = onNeed;
			react.useSyncExternalStore(VIEW_STATE.subscribe, VIEW_STATE.getSnapshot, VIEW_STATE.getSnapshot);
			const { shown, folded } = react.useMemo(
				() => arrangeViewTabs(tabs, prefsState.viewBarOrder, prefsState.viewBarHidden),
				[tabs, prefsState.viewBarOrder, prefsState.viewBarHidden]
			);
			const current = VIEW_STATE.get(sessionId);
			const activeId = current === void 0 ? (shown.find((tab) => tab.id === "chat")?.id ?? shown[0]?.id) : current;

			const barRef = react.useRef(null);
			const rowRef = react.useRef(null);
			const measureRef = react.useRef(null);
			const [fitCount, setFitCount] = react.useState(shown.length);
			const [menuOpen, setMenuOpen] = react.useState(false);
			/* 菜单用 position:fixed 定位（坐标在这里算）：会话头有 overflow:hidden，
			   绝对定位的下拉会被裁掉 —— 用户实测「⋯ 点了没任何反应」，其实菜单弹出来了，
			   只是被裁在容器外看不见。fixed 不受任何祖先 overflow 影响。 */
			const [menuPos, setMenuPos] = react.useState(null);
			const [measured, setMeasured] = react.useState(false);

			/* 决定露出几个：用 canvas 量文字宽度，不依赖 DOM 布局。
			   
			   为什么不用「隐藏测量行 + getBoundingClientRect」：
			   实测窄栏时那一行被父级 overflow:hidden 裁到不可见后，
			   Chromium 会返回 0 宽 → 每个标签都算成 0 → 拟合结果恒为「全放得下」，
			   表现就是 400px 栏还正常、300px 栏又变回显示 5 个（查了两轮才定位到）。
			   canvas.measureText 只跟字体和字符串有关，和布局无关，缩到多窄都准。
			   
			   触发源用「ResizeObserver + 400ms 轮询」双保险：只留一种都失败过 ——
			   rAF 在窗口不可见（document.hidden）时不触发；观察内容会变的行会形成
			   布局循环被浏览器丢弃通知。观察宽度稳定的 .dsv-viewbar，再加轮询兜底。 */
			react.useLayoutEffect(() => {
				const bar = barRef.current;
				const row = rowRef.current;
				if (bar === null || row === null) return;
				let timer = 0;
				let lastWidth = -1;
				let lastKey = "";
				const measureLabel = (label, font) => {
					try {
						const canvas = document.createElement("canvas");
						const ctx = canvas.getContext("2d");
						if (ctx === null) return 0;
						ctx.font = font;
						return ctx.measureText(label).width;
					} catch {
						return 0;
					}
				};
				const compute = (force) => {
					const width = row.clientWidth;
					if (!(width > 0)) return;
					const key = shown.map((tab) => tab.id + ":" + tab.label).join("|");
					if (force !== true && width === lastWidth && key === lastKey) return;
					lastWidth = width;
					lastKey = key;
					if (shown.length === 0) {
						setFitCount(0);
						setMeasured(true);
						return;
					}
					/* 用实际渲染出来的标签取字体；一个都没有时退回样式表里的那套。 */
					const probe = row.querySelector(".dsv-vtab[data-view-id]");
					let font = "500 13px 'Segoe UI', 'Microsoft YaHei', system-ui, sans-serif";
					if (probe !== null) {
						const cs = getComputedStyle(probe);
						font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
					}
					const widths = shown.map((tab) => Math.ceil(measureLabel(tab.label, font)));
					const gap = 14;
					const fitIn = (budget) => {
						let used = 0;
						let count = 0;
						for (let index = 0; index < widths.length; index += 1) {
							const next = used + (index === 0 ? 0 : gap) + widths[index];
							if (next > budget) break;
							used = next;
							count += 1;
						}
						return count;
					};
					let count = fitIn(width);
					if (count < widths.length) {
						/* 要给「…」让位：从可用宽里扣掉它的宽 + 两侧间隔后重算。
						   「…」前面有两份间隔：.dsv-viewtabs 的 gap(14) + .dsv-vmore 自己的
						   margin-left(14) —— 只扣 26+14 会少算 14px，临界宽度下最后那个标签
						   被硬裁（实测 130px 栏 scrollWidth 110 > clientWidth 96）。 */
						count = fitIn(width - (26 + gap * 2));
					}
					setFitCount(Math.max(0, count));
					setMeasured(true);
					/* 上报「全部标签完整显示」的需求宽（不含「…」）：外层据此判一行还是两行。 */
					if (typeof needRef.current === "function") {
						let total = 0;
						for (let index = 0; index < widths.length; index += 1) {
							total += widths[index] + (index === 0 ? 0 : gap);
						}
						needRef.current(total);
					}
				};
				const schedule = () => {
					if (timer !== 0) return;
					timer = setTimeout(() => {
						timer = 0;
						compute(false);
					}, 0);
				};
				compute(true);
				const poll = setInterval(() => compute(false), 400);
				let observer = null;
				if (typeof ResizeObserver !== "undefined") {
					observer = new ResizeObserver(schedule);
					observer.observe(bar);
				}
				return () => {
					clearInterval(poll);
					if (timer !== 0) clearTimeout(timer);
					if (observer !== null) observer.disconnect();
				};
			}, [shown, prefsState.viewBarPlacement]);

			/* 焦点变化时关掉菜单，免得它挂在旧的栏上。 */
			react.useEffect(() => {
				setMenuOpen(false);
			}, [sessionId]);

			const visible = measured ? shown.slice(0, Math.max(0, fitCount)) : shown;
			const overflow = [...shown.slice(visible.length), ...folded];
			const activeInOverflow = overflow.some((tab) => tab.id === activeId) && !visible.some((tab) => tab.id === activeId);

			const pick = (id) => {
				VIEW_STATE.set(sessionId, id);
				setMenuOpen(false);
			};

			return h(
				"div",
				{
					className: "dsv-viewbar",
					ref: barRef,
					"data-placement": placement,
				},
				h(
					"div",
					{ className: "dsv-viewtabs", role: "tablist", ref: rowRef },
					visible.length === 0 && overflow.length === 0 ? h("span", { className: "dsv-viewempty" }, t("暂无可用视图")) : null,
					...visible.map((tab) =>
						h(
							"button",
							{
								key: tab.id,
								type: "button",
								role: "tab",
								className: "dsv-vtab",
								"data-active": tab.id === activeId ? "1" : "0",
								"data-view-id": tab.id,
								title: tab.label,
								"aria-selected": tab.id === activeId ? "true" : "false",
								onClick: () => pick(tab.id)
							},
							h("span", { className: "dsv-vtab-label" }, tab.label)
						)
					),
					overflow.length > 0
						? h(
								"button",
								{
									type: "button",
									className: "dsv-vmore",
									"data-active": activeInOverflow ? "1" : "0",
									"aria-label": t("更多会话视图"),
									"aria-haspopup": "menu",
									"aria-expanded": menuOpen ? "true" : "false",
									title: t("更多会话视图"),
									onClick: (event) => {
										const r = event.currentTarget.getBoundingClientRect();
										const up = placement === "bottom";
										setMenuPos({
											left: Math.round(r.left),
											top: up ? void 0 : Math.round(r.bottom + 4),
											bottom: up ? Math.round(window.innerHeight - r.top + 4) : void 0
										});
										setMenuOpen((open) => !open);
									}
								},
								"⋯"
							)
						: null,
				),
				menuOpen && overflow.length > 0
					? h(
							"div",
							{

								className: "dsv-vmenu",

								role: "menu",

								style:

									menuPos === null

										? void 0

										: { position: "fixed", left: `${menuPos.left}px`, top: menuPos.top === void 0 ? "auto" : `${menuPos.top}px`, bottom: menuPos.bottom === void 0 ? "auto" : `${menuPos.bottom}px` }

							},
							h("div", { className: "dsv-vmenu-head" }, t("更多会话视图")),
							...overflow.map((tab) =>
								h(
									"button",
									{
										key: tab.id,
										type: "button",
										role: "menuitemradio",
										className: "dsv-vmenu-item",
										"data-active": tab.id === activeId ? "1" : "0",
										"aria-checked": tab.id === activeId ? "true" : "false",
										onClick: () => pick(tab.id)
									},
									h("span", { className: "dsv-vmenu-check", "aria-hidden": "true" }, tab.id === activeId ? "✓" : ""),
									h("span", { className: "dsv-vmenu-label" }, tab.label)
								)
							)
						)
					: null
			);
		}
		//#endregion
		/**
		 * 视图条的设置面板：位置（关/顶部/底部）+ 逐项显示开关 + 排序。
		 *
		 * 列表直接读宿主注册表，所以别的插件后来加的视图会自动出现在这里，
		 * 用户可以单独关掉它 —— 这就是「兼容任意插件」在设置侧的落点。
		 *
		 * 排序用上下箭头而不是拖拽：拖拽在滚动容器里和宿主的拖放机制打架，
		 * 而且键盘用户按不动。箭头慢一点，但不会误操作。
		 */
		function ViewBarControls(props) {
			const p = props.prefs;
			const tabs = useViewTabs();
			const order = p.viewBarOrder;
			const hidden = p.viewBarHidden;
			const arranged = arrangeViewTabs(tabs, order, hidden);
			const all = [...arranged.shown, ...arranged.folded];

			const isHidden = (id) => hidden.indexOf(id) >= 0;
			const toggle = (id) => {
				const next = isHidden(id) ? hidden.filter((entry) => entry !== id) : [...hidden, id];
				prefs.update({ viewBarHidden: next });
			};
			const move = (id, delta) => {
				/* 以「当前显示顺序」为基准重排，再写回完整 order ——
				   否则没被手动排过的项在下次读取时会跳位。 */
				const ids = all.map((tab) => tab.id);
				const from = ids.indexOf(id);
				const to = from + delta;
				if (from < 0 || to < 0 || to >= ids.length) return;
				ids.splice(to, 0, ids.splice(from, 1)[0]);
				prefs.update({ viewBarOrder: ids });
			};
			const reset = () => prefs.update({ viewBarOrder: [], viewBarHidden: [] });

			const PLACEMENT_LABEL = { off: t("不显示"), top: t("顶部"), bottom: t("底部") };

			return [
				h(
					"div",
					{ className: "dsv-card dsv-card-col", key: "viewbar-place" },
					h(
						"div",
						{ className: "dsv-card-text" },
						h("div", { className: "dsv-card-title" }, t("会话视图切换条")),
						h(
							"div",
							{ className: "dsv-card-desc" },
							t("每栏顶部（或底部）那一行视图切换条。内容自动跟随应用当前的视图列表，不写死任何一项；装了新插件、或插件新增了视图，会自动出现。下面每一项可单独开关、上下排序。")
						)
					),
					h(
						"div",
						{ className: "dsv-swatches", role: "radiogroup", "aria-label": t("视图切换条位置") },
						/* 用户口径 2026-11-08：位置里不再提供「不显示」—— 关掉切换条由上面那个独立开关负责
						   （它内部仍用 viewBarPlacement="off" 表示关闭）。当前处于 off 时选中态按「顶部」显示，
						   免得两个按钮都不高亮。 */
						VIEWBAR_PLACEMENTS.filter((id) => id !== "off").map((id) =>
							h(
								"button",
								{
									key: id,
									type: "button",
									className: "dsv-swatch dsv-placement",
									role: "radio",
									"aria-checked": (p.viewBarPlacement === "off" ? "top" : p.viewBarPlacement) === id ? "true" : "false",
									"data-on": (p.viewBarPlacement === "off" ? "top" : p.viewBarPlacement) === id ? "1" : "0",
									title: PLACEMENT_LABEL[id],
									onClick: () => prefs.update({ viewBarPlacement: id })
								},
								h("span", { className: "dsv-swatch-name" }, PLACEMENT_LABEL[id])
							)
						)
					)
				),
				p.viewBarPlacement === "off"
					? null
					: h(
							"div",
							{ className: "dsv-card dsv-card-col", key: "viewbar-list" },
							h(
								"div",
								{ className: "dsv-card-text" },
								h("div", { className: "dsv-card-title" }, t("显示哪些视图、什么顺序")),
								h(
									"div",
									{ className: "dsv-card-desc" },
									t("共发现 {0} 个已注册视图。关掉的会被收进「…」按钮，点开还能选；顺序决定它们在条上的先后。", [tabs.length])
								)
							),
							h(
								"div",
								{ className: "dsv-viewlist", role: "list" },
								all.length === 0
									? h("div", { className: "dsv-viewlist-empty" }, t("暂无可用视图。"))
									: all.map((tab, index) =>
											h(
												"div",
												{ className: "dsv-viewrow", role: "listitem", key: tab.id, "data-hidden": isHidden(tab.id) ? "1" : "0" },
												h("button", {
													type: "button",
													className: "dsv-viewcheck",
													role: "switch",
													"aria-checked": isHidden(tab.id) ? "false" : "true",
													"data-on": isHidden(tab.id) ? "0" : "1",
													title: isHidden(tab.id) ? t("点击显示") : t("点击隐藏（收进「…」）"),
													onClick: () => toggle(tab.id),
													"aria-label": t("显示 {0}", [tab.label])
												}),
												h("span", { className: "dsv-viewname" }, tab.label),
												h("span", { className: "dsv-viewid" }, tab.id),
												h("span", { className: "dsv-viewmove" },
													h("button", { type: "button", className: "dsv-viewarrow", disabled: index === 0 ? "disabled" : void 0, title: t("上移"), "aria-label": t("上移 {0}", [tab.label]), onClick: () => move(tab.id, -1) }, "↑"),
													h("button", { type: "button", className: "dsv-viewarrow", disabled: index === all.length - 1 ? "disabled" : void 0, title: t("下移"), "aria-label": t("下移 {0}", [tab.label]), onClick: () => move(tab.id, 1) }, "↓")
												)
											)
										)
							),
							order.length > 0 || hidden.length > 0
								? h("button", { type: "button", className: "dsv-linkbtn", onClick: reset }, t("恢复默认顺序与显示"))
								: null
						)
			];
		}

		/**
		 * 「分割线与焦点线」三项设置的共享渲染器（颜色 / 粗细 / 不透明度）。
		 *
		 * 插件自己的设置页和宿主设置分区都用同一个组件 —— 否则每加一项要在两处
		 * 各写一遍，早晚不同步（这次加不透明度就是）。
		 *
		 * @param props.prefs - 当前 prefs 快照。
		 */
		/* ── 外观设置：五组控件 + 实时预览（2026-11-09）───────────────
		   设计原则：
		   · 默认「跟随全局线色」，需要区分时才给某组单独取色；
		   · 数值即时生效（prefs.update → applyLineVars → CSS 变量 → 预览与真实界面同时变）；
		   · 鼠标移到某组卡片上，预览里对应元素加一圈高亮，解决"我在调的是哪一个"的问题。 */

		/** 一条 0–100 的滑杆（内部存 0–1）。 */
		function AppearanceSlider(props) {
			const pct = Math.round(props.value * 100);
			/* hl / onHl：鼠标移到这一行时让预览把「对应元素」框出来。
			   有些设置（悬停浓度、重排插入线）在静态预览里差异极细，
			   不指出「你正在调的是哪一块」，用户会以为设置没生效。 */
			return h(
				"div",
				{
					className: "dsv-ctl",
					onMouseEnter: () => {
						if (typeof props.onHl === "function" && typeof props.hl === "string") props.onHl(props.hl);
					},
					onMouseLeave: () => {
						if (typeof props.onHl === "function") props.onHl("");
					}
				},
				h(
					"div",
					{ className: "dsv-ctl-head" },
					h("span", { className: "dsv-ctl-label" }, props.label),
					h("span", { className: "dsv-ctl-value" }, `${pct}%`)
				),
				h("input", {
					type: "range",
					className: "dsv-range",
					min: "0",
					max: "100",
					step: "1",
					value: String(pct),
					"aria-label": props.label,
					onChange: (event) => props.onChange(Number(event.target.value) / 100)
				}),
				props.hint !== void 0 ? h("div", { className: "dsv-ctl-hint" }, props.hint) : null
			);
		}

		/** 粗细：默认 1–4px 四个档；传 max 可以放宽（侧栏竖线用 8 档）。 */
		function AppearanceWidth(props) {
			/* 2026-11-10 用户要求：竖线粗细改成**无级**调节（原来是 1..8 的 8 个胶囊按钮）。
			   用原生 range 滑轨，0.5px 一档；持久化值与 CSS 都允许小数（clampWidth 已放宽到 0.5 步进）。 */
			const min = typeof props.min === "number" ? props.min : 1;
			const max = typeof props.max === "number" ? props.max : 8;
			const step = typeof props.step === "number" ? props.step : 0.5;
			const unit = typeof props.unit === "string" ? props.unit : "px";
			const value = Math.round(clampNum(Number(props.value), min, max, max) * 10) / 10;
			return h(
				"div",
				{ className: "dsv-ctl" },
				h(
					"div",
					{ className: "dsv-ctl-head" },
					h("span", { className: "dsv-ctl-label" }, props.label),
					h("span", { className: "dsv-ctl-value" }, `${value}${unit}`)
				),
				h("input", {
					type: "range",
					className: "dsv-range",
					min: String(min),
					max: String(max),
					step: String(step),
					value: String(value),
					"aria-label": props.label,
					onChange: (event) => props.onChange(Number(event.target.value))
				}),
				props.hint !== void 0 ? h("div", { className: "dsv-ctl-hint" }, props.hint) : null
			);
		}

		/** 双端点滑杆：一根轨道上两个滑块（最暗 / 最亮），共用同一刻度，白线=当前底板。 */
		function AppearanceDualRange(props) {
			const pct = (v) => Math.max(0, Math.min(1, (v - props.min) / (props.max - props.min)));
			const a = pct(props.valueMin);
			const b = pct(props.valueMax);
			const at = (p) => ({ left: `calc(6px + (100% - 12px) * ${p})` });
			return h(
				"div",
				{ className: "dsv-ctl" },
				h(
					"div",
					{ className: "dsv-ctl-head" },
					h("span", { className: "dsv-ctl-label" }, props.label),
					h("span", { className: "dsv-ctl-value" }, `${Math.round(props.valueMin)}% ↔ ${Math.round(props.valueMax)}%`)
				),
				h(
					"div",
					{ className: "dsv-dual" },
					h("div", { className: "dsv-dual-rail" }),
					h("div", {
						className: "dsv-dual-fill",
						style: {
							left: `calc(6px + (100% - 12px) * ${Math.min(a, b)})`,
							right: `calc(6px + (100% - 12px) * ${1 - Math.max(a, b)})`
						}
					}),
					typeof props.mark === "number"
						? h("span", { className: "dsv-range-mark", style: at(pct(props.mark)), title: props.markTitle ?? "" })
						: null,
					h("input", {
						type: "range",
						className: "dsv-dual-input",
						min: String(props.min),
						max: String(props.max),
						step: String(props.step ?? 1),
						value: String(props.valueMin),
						"aria-label": t("{0} 最暗", [props.label]),
						onChange: (event) => props.onChange(Number(event.target.value), props.valueMax)
					}),
					h("input", {
						type: "range",
						className: "dsv-dual-input",
						min: String(props.min),
						max: String(props.max),
						step: String(props.step ?? 1),
						value: String(props.valueMax),
						"aria-label": t("{0} 最亮", [props.label]),
						onChange: (event) => props.onChange(props.valueMin, Number(event.target.value))
					})
				),
				props.hint !== void 0 ? h("div", { className: "dsv-ctl-hint" }, props.hint) : null
			);
		}

		/** 无级滑杆：min/max/step 自定义，format 决定显示；mark = 额外画在轨道上的一条标记（如底板亮度）。 */
		function AppearanceRange(props) {
			const markPct =
				typeof props.mark === "number" && props.max > props.min
					? Math.max(0, Math.min(1, (props.mark - props.min) / (props.max - props.min)))
					: null;
			return h(
				"div",
				{ className: "dsv-ctl" },
				h(
					"div",
					{ className: "dsv-ctl-head" },
					h("span", { className: "dsv-ctl-label" }, props.label),
					h("span", { className: "dsv-ctl-value" }, props.format(props.value))
				),
				h(
					"div",
					{ className: "dsv-range-wrap" },
					h("input", {
						type: "range",
						className: "dsv-range",
						min: String(props.min),
						max: String(props.max),
						step: String(props.step ?? 1),
						value: String(props.value),
						"aria-label": props.label,
						onChange: (event) => props.onChange(Number(event.target.value))
					}),
					markPct === null
						? null
						: h("span", {
								className: "dsv-range-mark",
								style: { left: `calc(8px + (100% - 16px) * ${markPct})` },
								title: props.markTitle ?? ""
						  })
				),
				props.hint !== void 0 ? h("div", { className: "dsv-ctl-hint" }, props.hint) : null
			);
		}


		/** 颜色：跟随全局 ↔ 单独取色。 */
		function AppearanceColor(props) {
			const follow = props.value === "";
			const hex = follow ? props.globalHex : lineColorHex(props.value);
			return h(
				"div",
				{ className: "dsv-ctl" },
				h(
					"div",
					{ className: "dsv-ctl-head" },
					h("span", { className: "dsv-ctl-label" }, t("颜色")),
					h("span", { className: "dsv-ctl-value" }, follow ? t("跟随全局") : hex.toUpperCase())
				),
				h(
					"div",
					{ className: "dsv-color-row" },
					h(
						"button",
						{
							type: "button",
							className: "dsv-mini-btn",
							"data-on": follow ? "1" : "0",
							onClick: () => props.onChange(follow ? hex : ""),
							title: follow ? t("当前跟随全局色；点一下改成单独颜色") : t("点一下恢复跟随全局色")
						},
						follow ? t("跟随全局") : t("已单独设置")
					),
					h("input", {
						type: "color",
						className: "dsv-color-input",
						value: hex,
						"aria-label": t("选择颜色"),
						title: t("选一个颜色（选完自动变成单独颜色）"),
						onChange: (event) => props.onChange(event.target.value)
					})
				),
				props.hint !== void 0 ? h("div", { className: "dsv-ctl-hint" }, props.hint) : null
			);
		}

		/** 开关一行。 */
		function AppearanceSwitch(props) {
			return h(
				"div",
				{ className: "dsv-ctl dsv-ctl-inline" },
				h(
					"div",
					{ className: "dsv-ctl-text" },
					h("div", { className: "dsv-ctl-label" }, props.label),
					props.hint !== void 0 ? h("div", { className: "dsv-ctl-hint" }, props.hint) : null
				),
				h("button", {
					type: "button",
					className: "dsv-switch",
					"data-on": props.value === true ? "1" : "0",
					role: "switch",
					"aria-checked": props.value === true ? "true" : "false",
					"aria-label": props.label,
					onClick: () => props.onChange(props.value !== true)
				})
			);
		}

		/**
		 * 实时预览：用真实尺寸画一个迷你工作区。
		 * 所有颜色/浓度/粗细都读同一批 CSS 变量，所以改设置立刻可见；
		 * 鼠标悬停某组时给对应元素加一圈虚线框（data-hl）。
		 */
		/** 备份与恢复：把设置导出成 JSON 文件，或从文件恢复。只碰设置，不动会话/布局。 */
		function PrefsBackupCard() {
			const [note, setNote] = react.useState("");
			const [error, setError] = react.useState("");
			const fileRef = react.useRef(null);

			const doExport = async () => {
				try {
					const name = await exportPrefsToFile();
					setError("");
					setNote(t("已导出：{0}", [name]));
				} catch (err) {
					const msg = String((err && err.message) || err);
					if ((err && err.name) === "AbortError" || msg.indexOf("abort") >= 0) {
						setNote(t("已取消导出"));
						setError("");
						return;
					}
					setNote("");
					setError(t("导出失败：{0}", [msg]));
				}
			};
			const doPick = () => {
				const input = fileRef.current;
				if (input !== null && input !== void 0) input.click();
			};
			const onFile = (event) => {
				const input = event.target;
				const file = input.files && input.files[0];
				try { input.value = ""; } catch {}
				if (!file) return;
				const reader = new FileReader();
				reader.onload = () => {
					try {
						const count = importPrefsFromText(reader.result);
						setError("");
						setNote(t("已恢复 {0} 项设置（来自 {1}）", [count, file.name]));
					} catch (err) {
						setNote("");
						setError(t("恢复失败：{0}", [String((err && err.message) || err)]));
					}
				};
				reader.onerror = () => {
					setNote("");
					setError(t("读取文件失败"));
				};
				reader.readAsText(file);
			};

			return h(
				"div",
				{ className: "dsv-card dsv-card-col" },
				h(
					"div",
					{ className: "dsv-card-text" },
					h("div", { className: "dsv-card-title" }, t("设置备份")),
					h(
						"div",
						{ className: "dsv-card-desc" },
						t("导出一个 JSON 文件，换机器或重装后导回来即可还原全部外观与开关。文件只含本插件设置，不含会话内容。")
					)
				),
				h(
					"div",
					{ className: "dsv-backup-row" },
					h("button", { type: "button", className: "dsv-primary", onClick: doExport }, t("导出设置文件")),
					h("button", { type: "button", className: "dsv-ghost", onClick: doPick }, t("从文件恢复")),
					h("input", {
						ref: fileRef,
						type: "file",
						accept: ".json,application/json",
						className: "dsv-file-input",
						onChange: onFile
					})
				),
				note !== "" ? h("div", { className: "dsv-backup-note" }, note) : null,
				error !== "" ? h("div", { className: "dsv-backup-err" }, error) : null
			);
		}

		function AppearancePreview(props) {
			const hl = typeof props.highlight === "string" && props.highlight !== "" ? props.highlight : "none";
			/* 正在拖任何一根滑杆 → 暂停预览里的呼吸。呼吸一直闪时看不出正在调的底色/亮度；
			   松手（pointerup / pointercancel）立刻恢复，不用再点一次。 */
			const [freeze, setFreeze] = react.useState(false);
			react.useEffect(() => {
				const isRange = (element) => element !== null && element !== void 0 && element.tagName === "INPUT" && element.type === "range";
				const down = (event) => {
					if (isRange(event.target)) setFreeze(true);
				};
				const up = () => setFreeze(false);
				window.addEventListener("pointerdown", down, true);
				window.addEventListener("pointerup", up, true);
				window.addEventListener("pointercancel", up, true);
				return () => {
					window.removeEventListener("pointerdown", down, true);
					window.removeEventListener("pointerup", up, true);
					window.removeEventListener("pointercancel", up, true);
				};
			}, []);
			return h(
				"div",
				{ className: "dsv-preview", "data-hl": hl, "data-freeze": freeze ? "1" : "0" },
				h(
					"div",
					{ className: "dsv-pv-side" },
					h("div", { className: "dsv-pv-row", "data-state": "focus", "data-pulse": (props.prefs?.appearance ?? {})?.pulse?.targets?.active === true ? "1" : "0" }, t("激活会话")),
					h("div", { className: "dsv-pv-row", "data-state": "open", "data-pulse": (props.prefs?.appearance ?? {})?.pulse?.targets?.openShown === true ? "1" : "0" }, t("打开并显示")),
					h("div", { className: "dsv-pv-row", "data-state": "open-hidden", "data-pulse": (props.prefs?.appearance ?? {})?.pulse?.targets?.openHidden === true ? "1" : "0" }, t("打开未显示")),
					h("div", { className: "dsv-pv-row", "data-state": "none", "data-pulse": (props.prefs?.appearance ?? {})?.pulse?.targets?.unopened === true ? "1" : "0" }, t("未打开会话"))
				),
				h(
					"div",
					{ className: "dsv-pv-main" },
					h(
						"div",
						{ className: "dsv-pv-pane" },
						h(
							"div",
							{ className: "dsv-pv-tabs", "data-part": "tabline" },
							h("div", { className: "dsv-pv-tab", "data-active": "1" }, t("会话 A")),
							h("div", { className: "dsv-pv-caret", "data-part": "misc" }),
							h("div", { className: "dsv-pv-tab" }, t("会话 B")),
							h("div", { className: "dsv-pv-tab", "data-hover": "1" }, t("悬停"))
						),
						h("div", { className: "dsv-pv-body" })
					),
					h("div", { className: "dsv-pv-divider", "data-part": "divider" }),
					h(
						"div",
						{ className: "dsv-pv-pane" },
						h(
							"div",
							{ className: "dsv-pv-tabs" },
							h("div", { className: "dsv-pv-tab", "data-active": "1", "data-idle": "1" }, t("会话 C")),
							h("div", { className: "dsv-pv-tab", "data-locked": "1", "data-part": "misc" }, t("锁定"))
						),
						h(
							"div",
							{ className: "dsv-pv-body" },
							h("div", { className: "dsv-pv-drop", "data-part": "drop" }, t("拖文件到这里"))
						)
					)
				),
				h("div", { className: "dsv-preview-tag" }, t("实时预览 · 实际大小"))
			);
		}

		/**
		 * 「外观设置」的共享渲染器：插件设置页与宿主设置分区都用这一份。
		 *
		 * 之前是 LineControls（颜色/不透明度/粗细三张卡，管不到侧栏）。
		 * 现在按元素分五组，每组：颜色（可跟随/可覆盖）+ 浓度滑杆 + 粗细 + 高级项。
		 */
		function AppearanceControls(props) {
			const p = props.prefs;
			const a = p.appearance ?? DEFAULT_APPEARANCE();
			const [expanded, setExpanded] = react.useState({});
			const [advanced, setAdvanced] = react.useState({});
			const [hover, setHover] = react.useState("");
			const globalHex = lineColorHex(p.lineColor);

			/* 用函数式更新：连点多个「展开」时，闭包里的 expanded 会是同一份旧值，
			   后一次点击会把前一次的展开状态覆盖掉（实测连点 6 个只剩 1 个展开）。 */
			const toggle = (key) => setExpanded((prev) => ({ ...prev, [key]: prev[key] !== true }));
			const toggleAdv = (key) => setAdvanced((prev) => ({ ...prev, [key]: prev[key] !== true }));
			const setGroup = (key, patch) => prefs.update({ appearance: { ...a, [key]: { ...a[key], ...patch } } });
			const resetGroup = (key) => {
				const defaults = DEFAULT_APPEARANCE();
				prefs.update({ appearance: { ...a, [key]: defaults[key] } });
			};

			const card = (key, title, desc, primary, more) =>
				h(
					"div",
					{
						key,
						className: "dsv-group-card",
						"data-open": expanded[key] === true ? "1" : "0",
						onMouseEnter: () => setHover(key),
						onMouseLeave: () => setHover("")
					},
					h(
						"div",
						{ className: "dsv-group-head" },
						h(
							"div",
							{ className: "dsv-group-text" },
							h("div", { className: "dsv-group-name" }, title),
							h("div", { className: "dsv-group-desc" }, desc)
						),
						h(
							"button",
							{
								type: "button",
								className: "dsv-mini-btn",
								onClick: () => toggle(key),
								"aria-expanded": expanded[key] === true ? "true" : "false"
							},
							expanded[key] === true ? t("收起") : t("展开")
						)
					),
					expanded[key] === true
						? h(
								"div",
								{ className: "dsv-group-body" },
								...primary,
								more !== void 0 && more.length > 0
									? h(
											"div",
											{ className: "dsv-group-more" },
											h(
												"button",
												{ type: "button", className: "dsv-linkbtn", onClick: () => toggleAdv(key) },
												advanced[key] === true ? t("收起高级项") : t("更多（高级项）")
											),
											advanced[key] === true ? h("div", { className: "dsv-group-adv" }, ...more) : null
										)
									: null,
								h(
									"div",
									{ className: "dsv-group-foot" },
									h("button", { type: "button", className: "dsv-linkbtn", onClick: () => resetGroup(key) }, t("恢复本组默认"))
								)
							)
						: null
				);

			const globalCard = h(
				"div",
				{ className: "dsv-card dsv-card-col", key: "global", onMouseEnter: () => setHover("global"), onMouseLeave: () => setHover("") },
				h(
					"div",
					{ className: "dsv-card-text" },
					h("div", { className: "dsv-card-title" }, t("全局线条颜色")),
					h("div", { className: "dsv-card-desc" }, t("所有线条默认用这个颜色；下面每一组都可以单独换成别的颜色。"))
				),
				h(
					"div",
					{ className: "dsv-swatches", role: "radiogroup", "aria-label": t("全局线条颜色") },
					LINE_COLORS.map((item) =>
						h(
							"button",
							{
								key: item.id,
								type: "button",
								className: "dsv-swatch",
								role: "radio",
								"aria-checked": p.lineColor === item.id ? "true" : "false",
								"data-on": p.lineColor === item.id ? "1" : "0",
								title: `${item.name} ${item.hex}`,
								style: { "--swatch": item.hex },
								onClick: () => prefs.update({ lineColor: item.id })
							},
							h("span", { className: "dsv-swatch-dot", "aria-hidden": "true" }),
							h("span", { className: "dsv-swatch-name" }, item.name)
						)
					)
				),
				h(
					"div",
					{ className: "dsv-color-row" },
					h("span", { className: "dsv-ctl-label" }, t("自定义")),
					h("input", {
						type: "color",
						className: "dsv-color-input",
						value: globalHex,
						"aria-label": t("自定义全局线条颜色"),
						title: t("任意颜色；选完所有「跟随全局」的线都会变"),
						onChange: (event) => prefs.update({ lineColor: event.target.value })
					}),
					h("span", { className: "dsv-ctl-hint" }, t("{0}（正在使用）", [globalHex.toUpperCase()]))
				)
			);

			return [
				h(
					"div",
					{ key: "preview", className: "dsv-preview-sticky" },
					h(AppearancePreview, { highlight: hover, prefs: p })
				),
				globalCard,
				card(
					"divider",
					t("栏间分隔条"),
					t("两栏之间那条竖线；悬停或拖动时自动变实色，方便对准。"),
					[
						h(AppearanceColor, {
							key: "c",
							value: a.divider.color,
							globalHex,
							onChange: (value) => setGroup("divider", { color: value })
						}),
						h(AppearanceSlider, {
							key: "a",
							label: t("平时浓度"),
							hint: t("不悬停、不拖动时有多浓"),
							value: a.divider.alpha,
							onChange: (value) => setGroup("divider", { alpha: value })
						}),
						h(AppearanceWidth, {
							key: "w",
							label: t("粗细"),
							value: a.divider.width,
							onChange: (value) => setGroup("divider", { width: value })
						})
					],
					[]
				),
				card(
					"tabline",
					t("标签页焦点线"),
					t("激活标签底部那条横线；焦点栏最亮，其它栏更淡，悬停居中。"),
					[
						h(AppearanceColor, {
							key: "c",
							value: a.tabline.color,
							globalHex,
							onChange: (value) => setGroup("tabline", { color: value })
						}),
						h(AppearanceSlider, {
							key: "f",
							label: t("焦点栏浓度"),
							hint: t("你正在操作的那一栏"),
							value: a.tabline.focus,
							onChange: (value) => setGroup("tabline", { focus: value })
						}),
						h(AppearanceWidth, {
							key: "w",
							label: t("粗细"),
							value: a.tabline.width,
							onChange: (value) => setGroup("tabline", { width: value })
						})
					],
					[
						h(AppearanceSlider, {
							key: "i",
							label: t("非焦点栏浓度"),
							hint: t("其它栏的激活标签"),
							value: a.tabline.idle,
							onChange: (value) => setGroup("tabline", { idle: value })
						}),
						h(AppearanceSlider, {
							key: "h",
							label: t("悬停时浓度"),
							hint: t("鼠标移到非焦点栏上时，那一栏当前标签的下划线与淡底有多浓（把鼠标移到这一行，预览里会框出「悬停」标签）"),
							value: a.tabline.hover,
							hl: "hovertab",
							onHl: setHover,
							onChange: (value) => setGroup("tabline", { hover: value })
						})
					]
				),
				card(
					"siderow",
					t("侧栏会话行"),
					t("会话列表每一行的左竖线和底色，按四种状态区分：焦点 / 已打开并显示 / 已打开未显示 / 未打开。"),
					[
						h(AppearanceColor, {
							key: "c",
							value: a.siderow.color,
							globalHex,
							onChange: (value) => setGroup("siderow", { color: value })
						}),
						h(AppearanceSlider, {
							key: "f",
							label: t("焦点行竖线浓度"),
							hint: t("你正在看的那个会话"),
							value: a.siderow.barFocus,
							onChange: (value) => setGroup("siderow", { barFocus: value })
						}),
						h(AppearanceSlider, {
							key: "fb",
							label: t("焦点行底色浓度"),
							value: a.siderow.bgFocus,
							onChange: (value) => setGroup("siderow", { bgFocus: value })
						}),
						h(AppearanceWidth, {
							key: "wf",
							label: t("焦点行竖线粗细"),
							hint: t("拖动滑轨，0.5% 一档，最大 30%（占会话行宽度）"),
							min: 0.5,
							max: 30,
							unit: "%",
							value: a.siderow.widthFocus,
							onChange: (value) => setGroup("siderow", { widthFocus: value })
						}),
						h(AppearanceSwitch, {
							key: "bold",
							label: t("焦点行文字加粗"),
							hint: t("默认不加粗（本机中文字体只有常规/粗两档，加粗会明显变重）"),
							value: a.siderow.bold === true,
							onChange: (value) => setGroup("siderow", { bold: value })
						})
					],
					[
						h(AppearanceSlider, {
							key: "o",
							label: t("打开显示行竖线浓度"),
							hint: t("已打开、并且是某一栏当前标签"),
							value: a.siderow.barOpen,
							onChange: (value) => setGroup("siderow", { barOpen: value })
						}),
						h(AppearanceSlider, {
							key: "ob",
							label: t("打开行底色浓度"),
							hint: t("「打开显示」和「打开未显示」共用"),
							value: a.siderow.bgOpen,
							onChange: (value) => setGroup("siderow", { bgOpen: value })
						}),
						h(AppearanceWidth, {
							key: "wo",
							label: t("打开行竖线粗细"),
							hint: t("拖动滑轨，0.5% 一档，最大 30%（占会话行宽度）"),
							min: 0.5,
							max: 30,
							unit: "%",
							value: a.siderow.widthOpen,
							onChange: (value) => setGroup("siderow", { widthOpen: value })
						}),
						h(AppearanceSwitch, {
							key: "hiddenBar",
							label: t("「打开未显示」也画竖线"),
							hint: t("默认不画：开过但没显示在屏幕上的会话，只保留底色"),
							value: a.siderow.hiddenBar === true,
							onChange: (value) => setGroup("siderow", { hiddenBar: value })
						}),
					]
				),
				card(
					"drop",
					t("拖放提示"),
					t("拖文件进窗口时的目标栏边框，拖标签时的虚线框、半屏预览、虚位标签，统一在这一组调。"),
					[
						h(AppearanceColor, {
							key: "c",
							value: a.drop.color,
							globalHex,
							onChange: (value) => setGroup("drop", { color: value })
						}),
						h(AppearanceSlider, {
							key: "a",
							label: t("边框浓度"),
							hint: t("边框、虚线、边缘线都用它"),
							value: a.drop.alpha,
							onChange: (value) => setGroup("drop", { alpha: value })
						}),
						h(AppearanceSlider, {
							key: "bg",
							label: t("目标栏蒙层浓度"),
							hint: t("拖文件时整栏那层淡色"),
							value: a.drop.bg,
							onChange: (value) => setGroup("drop", { bg: value })
						})
					],
					[
						h(AppearanceWidth, {
							key: "w",
							label: t("线条粗细"),
							value: a.drop.width,
							onChange: (value) => setGroup("drop", { width: value })
						}),
						h(AppearanceSlider, {
							key: "pb",
							label: t("半屏预览底色"),
							hint: t("拖到栏边缘「新开一栏」时那块半屏"),
							value: a.drop.previewBg,
							onChange: (value) => setGroup("drop", { previewBg: value })
						}),
						h(AppearanceSlider, {
							key: "gb",
							label: t("虚位标签底色"),
							hint: t("拖到标签条时「松手：加到这一栏」那块"),
							value: a.drop.ghostBg,
							onChange: (value) => setGroup("drop", { ghostBg: value })
						})
					]
				),
				card(
					"misc",
					t("其它细节"),
					t("锁定标签的底色、标签重排时的插入竖线。"),
					[
						h(AppearanceColor, {
							key: "c",
							value: a.misc.color,
							globalHex,
							onChange: (value) => setGroup("misc", { color: value })
						}),
						h(AppearanceSlider, {
							key: "l",
							label: t("锁定标签底色浓度"),
							value: a.misc.lockedBg,
							onChange: (value) => setGroup("misc", { lockedBg: value })
						}),
						h(AppearanceSlider, {
							key: "c2",
							label: t("重排插入线浓度"),
							hint: t("拖动标签换位时，标出「将插到这里」的那条细竖线（平时不存在；把鼠标移到这一行才在预览里显示）"),
							value: a.misc.caret,
							hl: "caret",
							onHl: setHover,
							onChange: (value) => setGroup("misc", { caret: value })
						})
					],
					[]
				),
				card(
					"pulse",
					t("运行中呼吸"),
					t("会话在执行任务时，它在侧栏那一行的底色会一浓一淡地「呼吸」，一眼就能看出哪个还在干活。按任务真实的运行状态判断，不是估的。"),
					[
						h(AppearanceSwitch, {
							key: "on",
							label: t("开启呼吸"),
							hint: t("关掉后静默，不占资源"),
							value: a.pulse.enabled,
							onChange: (value) => setGroup("pulse", { enabled: value })
						}),
						h("div", { key: "tg-h", className: "dsv-ctl-hint" }, t("哪几类「正在跑」的会话要呼吸（可多选）：")),
						h(AppearanceSwitch, {
							key: "t1",
							label: t("已激活"),
							hint: t("你现在正在看的那一行"),
							value: a.pulse.targets.active,
							onChange: (value) => setGroup("pulse", { targets: { ...a.pulse.targets, active: value } })
						}),
						h(AppearanceSwitch, {
							key: "t2",
							label: t("已打开且显示"),
							hint: t("已经拖进某一栏、并且是那一栏当前标签"),
							value: a.pulse.targets.openShown,
							onChange: (value) => setGroup("pulse", { targets: { ...a.pulse.targets, openShown: value } })
						}),
						h(AppearanceSwitch, {
							key: "t3",
							label: t("已打开未显示"),
							hint: t("打开了、但在后台标签里"),
							value: a.pulse.targets.openHidden,
							onChange: (value) => setGroup("pulse", { targets: { ...a.pulse.targets, openHidden: value } })
						}),
						h(AppearanceSwitch, {
							key: "t4",
							label: t("未打开"),
							hint: t("还在侧栏列表里、没拖进多栏的会话"),
							value: a.pulse.targets.unopened,
							onChange: (value) => setGroup("pulse", { targets: { ...a.pulse.targets, unopened: value } })
						}),
						...[
							{ key: "active", label: t("已激活"), plate: a.siderow.bgFocus },
							{ key: "openShown", label: t("已打开且显示"), plate: a.siderow.bgOpen },
							{ key: "openHidden", label: t("已打开未显示"), plate: a.siderow.bgOpen },
							{ key: "unopened", label: t("未打开"), plate: null }
						].map((item) => {
							const st = a.pulse.states[item.key];
							const following = item.key !== "openShown" && st.follow === true;
							const eff = following ? a.pulse.states.openShown : st;
							const patch = (p) => setGroup("pulse", { states: { ...a.pulse.states, [item.key]: { ...st, ...p } } });
							return h(
								"div",
								{ key: `st-${item.key}`, className: "dsv-pulse-block" },
								h(
									"div",
									{ className: "dsv-pulse-title" },
									item.label
								),
								item.key === "openShown" || item.key === "active"
									? null
									: h(AppearanceSwitch, {
											key: "follow",
											label: t("跟随「已打开且显示」"),
											value: st.follow === true,
											onChange: (v) => patch({ follow: v })
									  }),
								following
									? h("div", { className: "dsv-ctl-hint" }, t("低点 / 高点 / 节奏都用「已打开且显示」那一组"))
									: [
											h(AppearanceDualRange, {
												key: "range",
												label: t("亮度范围（最暗 ↔ 最亮）"),
												min: 0,
												max: 100,
												step: 1,
												valueMin: Math.round(eff.min * 100),
												valueMax: Math.round(eff.max * 100),
												mark: item.plate === null ? void 0 : item.plate * 100,
												markTitle: item.plate === null ? "" : t("当前底板 {0}%", [Math.round(item.plate * 100)]),
												hint:
													item.plate === null
														? t("两个滑块之间就是呼吸范围")
														: t("两个滑块之间就是呼吸范围；白线 = 当前底板 {0}%", [Math.round(item.plate * 100)]),
												onChange: (minV, maxV) =>
													patch({
														min: Math.min(minV, maxV) / 100,
														max: Math.max(minV, maxV) / 100
													})
											}),
											h(AppearanceRange, {
												key: "period",
												label: t("节奏"),
												min: 5,
												max: 60,
												step: 1,
												value: Math.round(eff.period * 10),
												format: (v) => `${(v / 10).toFixed(1)}s`,
												onChange: (v) => patch({ period: v / 10 })
											})
									  ]
							);
						})
					],
					[]
				)
			];
		}


		/**
		 * 「当前版本 / 检查更新 / 一键更新」卡片。
		 *
		 * 插件自己的完整设置页（SettingsPage）和宿主设置对话框里的分区
		 * （SettingsSection）都渲染这一个组件 —— 两处内容必须保持一致，
		 * 检查/下载/进度/弹窗只维护这一份。
		 */
		function UpdatePanel() {
			/* 检查更新 + 一键更新。
			   首选插件市场的公开更新 API（GET/POST /dsh-market/api/v1/updates）：
			   它自己负责装包、校验版本、保留回滚点，并且明确返回 refreshRequired / restartRequired。
			   市场没装或接口不可用时，回退成「直接查 npm registry + 提示手动安装」。
			   注意：**不要自己跑 npm install** —— 会覆盖正在运行的插件文件，破坏市场的一致性校验。 */
			/* phase: idle | checking | latest | available | updating | done | error
			   modal: 是否显示弹窗；forceHint: 市场还在观察期，可强制更新；progress: 0-100 */
			const [update, setUpdate] = react.useState({
				phase: "idle",
				text: "",
				canUpdate: false,
				opId: "",
				modal: false,
				installed: PLUGIN_VERSION,
				latest: "",
				forceHint: "",
				progress: null,
				/* 市场因「有会话正在运行」拒绝时，进入待确认：用户再点一次即带 confirmAgentsRunning 强制继续 */
				agentsBusy: false,
				busyAgents: [],
				/* 上次检查的时刻：市场对新版本有缓存，显示出来用户才知道是查过旧的 */
				checkedAt: ""
			});
			const closeModal = () => setUpdate((prev) => ({ ...prev, modal: false }));
			/* 嵌入式市场面板：打开后由市场自己处理安装/更新，包括「有会话在跑」的确认与回滚 */
			const [marketOpen, setMarketOpen] = react.useState(false);
			const openMarket = () => {
				setUpdate((prev) => ({ ...prev, modal: false }));
				setMarketOpen(true);
			};
			const renderMarketPanel = () => {
				const svc = getMarketService();
				if (svc === null) {
					return h(
						"div",
						{ className: "dsv-market-fallback" },
						t("没有找到插件市场。请关闭这个窗口，改从左侧「插件市场」→「已安装」里更新本插件。")
					);
				}
				try {
					return svc.render({ preferredSubsectionId: "installed" });
				} catch (err) {
					return h(
						"div",
						{ className: "dsv-market-fallback" },
						t("打开插件市场面板失败：") + String((err && err.message) || err) + t("。请改从左侧「插件市场」更新。")
					);
				}
			};
			const checkUpdate = async (silent) => {
				const quiet = silent === true;
				const stampNow = () => new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
				setUpdate({
					phase: "checking",
					text: t("正在检查…"),
					canUpdate: false,
					opId: "",
					modal: false,
					installed: PLUGIN_VERSION,
					latest: "",
					forceHint: "",
					progress: null
				});
				try {
					/* ── 走自己的通道（用户要求的 npm 源）──────────────────────────
					   版本以 npm registry 为准，本地版本以 host 侧读到的真实 package.json 为准；
					   不经过 pnpm 的版本等待期，也不经过第三方插件市场的同步。 */
					const [regRes, statusRes] = await Promise.all([
						fetch(`${NPM_LATEST_URL}?t=${Date.now()}`, { cache: "no-store" }),
						fetch(`${SELF_STATUS_URL}?t=${Date.now()}`, { cache: "no-store" }).catch(() => null)
					]);
					if (regRes.ok === true) {
						const regData = await regRes.json();
						const regLatest = String((regData && regData.version) || "");
						let installedNow = PLUGIN_VERSION;
						if (statusRes !== null && statusRes.ok === true) {
							try {
								const st = await statusRes.json();
								if (st !== null && st !== void 0 && typeof st.version === "string" && st.version !== "") installedNow = st.version;
							} catch {
								/* 用常量兜底 */
							}
						}
						if (regLatest !== "") {
							if (compareVersion(regLatest, installedNow) > 0) {
								setUpdate({
									phase: "available",
									text: t("发现新版本 {0}", [regLatest]),
									canUpdate: true,
									opId: "",
									modal: quiet !== true,
									installed: installedNow,
									latest: regLatest,
									forceHint: "",
									progress: null,
									agentsBusy: false,
									busyAgents: [],
									checkedAt: stampNow()
								});
							} else {
								setUpdate({
									phase: "latest",
									text: t("已是最新版本（{0}，{1} 检查）", [installedNow, stampNow()]),
									canUpdate: false,
									opId: "",
									modal: false,
									installed: installedNow,
									latest: regLatest,
									forceHint: "",
									progress: null
								});
							}
							return;
						}
					}
					/* 下面保留原有「插件市场」的检查逻辑，作为 npm 直连失败时的兜底 */
					const capsRes = await fetch(`${MARKET_CAPS_URL}?t=${Date.now()}`, { cache: "no-store" });
					if (capsRes.ok === true) {
						const caps = await capsRes.json();
						if ((caps && caps.features && caps.features.check) !== true) throw new Error(t("插件市场未启用更新检查"));
						/* 必须带时间戳：市场对相同 URL 有服务端缓存，只写 force=1 仍会拿到旧结果，
						   表现就是「明明有新版本却显示已是最新」（2026-11-10 实测：带与不带 t= 返回不同 latest）。 */
						const res = await fetch(`${MARKET_UPDATES_URL}?name=${PKG_NAME}&force=1&t=${Date.now()}`, { cache: "no-store" });
						if (res.ok !== true) throw new Error(`HTTP ${res.status}`);
						const data = await res.json();
						const info = data === null || data === void 0 ? void 0 : data.package;
						if (info === void 0 || info === null) throw new Error(t("返回里没有版本信息"));
						const installed = String(info.installedVersion ?? PLUGIN_VERSION);
						const latest = String(info.latestVersion ?? installed);
						if (info.updateAvailable === true) {
							setUpdate({
								phase: "available",
								text: t("发现新版本 {0}", [latest]),
								canUpdate: true,
								opId: "",
								modal: quiet !== true,
								installed,
								latest,
								forceHint: "",
								progress: null,
								checkedAt: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
							});
						} else if (compareVersion(latest, installed) > 0) {
							/* 市场看到了更新的版本但暂不放行（新版本观察期，防供应链投毒）。
							   这种情况照样弹窗，但把「强制更新」摆出来——否则用户只能干等。 */
							/* 市场还没放行这个版本时，界面**和正常有新版本长得一模一样**：
							   「观察期 / 防供应链投毒」这种解释对用户没意义，等真正失败再给一句人话。 */
							setUpdate({
								phase: "available",
								text: t("发现新版本 {0}", [latest]),
								canUpdate: true,
								opId: "",
								modal: true,
								installed,
								latest,
								forceHint: "",
								progress: null,
								checkedAt: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
							});
						} else {
							/* 市场说「已最新」不代表真的没新版：它自己的同步比 npm registry 慢，
							   而且对同一 URL 有服务端缓存。这里先问 registry，如果那边确实更新，
							   **当场再查一次市场**（换时间戳绕过缓存）—— 拿到了就直接弹更新框，
							   省掉「用户点两次」；拿不到才提示「市场还没同步」。 */
							const stamp = () => new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
							let regLatest = "";
							try {
								const regRes = await fetch(`${NPM_LATEST_URL}?t=${Date.now()}`, { cache: "no-store" });
								if (regRes.ok === true) {
									const regData = await regRes.json();
									regLatest = String((regData && regData.version) || "");
								}
							} catch {
								/* 忽略：查不到 registry 就只报市场的结果 */
							}
							if (regLatest !== "" && compareVersion(regLatest, installed) > 0) {
								let retryInfo = null;
								try {
									const retry = await fetch(
										`${MARKET_UPDATES_URL}?name=${PKG_NAME}&force=1&t=${Date.now()}-retry`,
										{ cache: "no-store" }
									);
									if (retry.ok === true) {
										const retryData = await retry.json();
										retryInfo = retryData === null || retryData === void 0 ? null : retryData.package;
									}
								} catch {
									/* 忽略 */
								}
								if (retryInfo !== null && retryInfo.updateAvailable === true) {
									/* 第二次查到了：直接给可更新状态（不用用户再点一遍） */
									const retryLatest = String(retryInfo.latestVersion ?? regLatest);
									setUpdate({
										phase: "available",
										text: t("发现新版本 {0}", [retryLatest]),
										canUpdate: true,
										opId: "",
										modal: true,
										installed,
										latest: retryLatest,
										forceHint: "",
										progress: null,
										agentsBusy: false,
										busyAgents: [],
										checkedAt: stamp()
									});
									return;
								}
								setUpdate({
									phase: "latest",
									text: t("已是最新版本（{0}，{1} 检查）；npm 上已有 {2}，插件市场还没放行，稍后再点一次", [installed, stamp(), regLatest]),
									canUpdate: false,
									opId: "",
									modal: false,
									installed,
									latest,
									forceHint: "",
									progress: null
								});
								return;
							}
							setUpdate({
								phase: "latest",
								text: t("已是最新版本（{0}，{1} 检查）", [installed, stamp()]),
								canUpdate: false,
								opId: "",
								modal: false,
								installed,
								latest,
								forceHint: "",
								progress: null
							});
						}
						return;
					}
					const res = await fetch(`${NPM_LATEST_URL}?t=${Date.now()}`, { cache: "no-store" });
					if (res.ok !== true) throw new Error(`HTTP ${res.status}`);
					const data = await res.json();
					const latest = String((data && data.version) || "");
					if (latest === "") throw new Error(t("返回里没有版本号"));
					const newer = compareVersion(latest, PLUGIN_VERSION) > 0;
					setUpdate({
						phase: newer ? "available" : "latest",
						text: newer ? t("发现新版本 {0}", [latest]) : t("已是最新版本（{0}）", [PLUGIN_VERSION]),
						canUpdate: false,
						opId: "",
						modal: newer && quiet !== true,
						installed: PLUGIN_VERSION,
						latest,
						forceHint: newer ? t("本机没有可用的插件市场（dshmarket），无法在这里自动安装。到「插件」页填 ") + PKG_NAME + "@" + latest + t(" 安装。") : "",
						progress: null
					});
				} catch (err) {
					setUpdate({ phase: "error", text: t("检查失败：{0}", [String((err && err.message) || err)]), canUpdate: false, opId: "" });
				}
			};
			/* 一进设置页就静默查一次（不弹窗）：省得每次都要手动点，也避免「点了没反应」的错觉。
			   必须放在 checkUpdate 之后 —— const 不提升，提前引用会踩 TDZ。 */
			const autoChecked = react.useRef(false);
			react.useEffect(() => {
				if (autoChecked.current === true) return;
				autoChecked.current = true;
				checkUpdate(true);
			}, []);
			const runUpdate = async () => {
				const target = update.latest !== "" ? update.latest : PLUGIN_VERSION;
				setUpdate((prev) => ({ ...prev, phase: "updating", text: t("正在从 npm 下载…"), canUpdate: false, progress: 25 }));
				try {
					const res = await fetch(`${SELF_UPDATE_URL}?t=${Date.now()}`, {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ version: target })
					});
					let body = null;
					try {
						body = await res.json();
					} catch {
						/* 忽略 */
					}
					const ok = res.ok === true && body !== null && body.ok === true;
					if (ok !== true) {
						const why = body === null || body === void 0 ? `HTTP ${res.status}` : hostMessage(String(body.message ?? ""));
						throw new Error(why === "" ? `HTTP ${res.status}` : why);
					}
					/* 宿主会在 warn 里说明「文件装好了，但 profile 的 package.json / pnpm-lock
					   没改成功」。这种情况不能报成功就完事：下一次装别的插件还是会把它退回旧版，
					   用户会再看到一模一样的「发现新版本」。 */
					const warn = body !== null && typeof body.warn === "string" ? body.warn.trim() : "";
					setUpdate((prev) => ({
						...prev,
						phase: "done",
						text: warn === "" ? t("已更新到 {0}，重启 App 后生效", [target]) : t("已更新到 {0}，但依赖登记没同步（{1}）：下次装/卸别的插件可能把它退回旧版", [target, hostMessage(warn)]),
						canUpdate: false,
						progress: 100,
						forceHint: ""
					}));
					return;
				} catch (err) {
					setUpdate((prev) => ({
						...prev,
						phase: "error",
						text: t("更新失败：{0}", [String((err && err.message) || err)]),
						progress: null,
						modal: true
					}));
					return;
				}
			};
			const runUpdateLegacyUnused = async (force, confirmAgents) => {
				setUpdate((prev) => ({ ...prev, phase: "updating", text: t("正在更新…"), canUpdate: false, progress: 0, agentsBusy: false }));
				try {
					const payload = { packageName: PKG_NAME };
					if (force === true) payload.force = true;
					if (confirmAgents === true) payload.confirmAgentsRunning = true;
					const res = await fetch(MARKET_UPDATES_URL, {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify(payload)
					});
					if (res.status === 409) {
						/* 市场自己的规矩：有会话在跑时改插件文件会让那个会话中途出错。
						   它留了「明确同意就放行」的口子（confirmAgentsRunning），
						   所以这里不是死路——转成待确认，用户再点一次就带同意标记重发。 */
						let busy = null;
						try {
							busy = await res.json();
						} catch {
							/* 忽略 */
						}
						if (busy !== null && busy !== void 0 && busy.agentsBusy === true) {
							const list = Array.isArray(busy.runningAgents) ? busy.runningAgents : [];
							setUpdate((prev) => ({
								...prev,
								phase: "available",
								canUpdate: true,
								progress: null,
								agentsBusy: true,
								busyAgents: list,
								forceHint: t("现在有 {0} 个会话正在运行。更新会替换插件文件，那个会话可能在半路读到新旧混着的代码而报错。确定要继续，就再点一次「仍然更新」。", [list.length || 1])
							}));
							return;
						}
						throw new Error("HTTP 409");
					}
					if (res.status !== 202) {
						let detail = "";
						try {
							const body = await res.json();
							detail = hostMessage(String(body.message ?? body.error ?? ""));
						} catch {
							/* 忽略 */
						}
						throw new Error(t("HTTP {0}{1}", [res.status, detail === "" ? "" : t("：") + detail]));
					}
					const created = await res.json();
					/* 实测返回形状：{ schema, operation: { operationId, state, ... } } —— id 在 operation 里，不在顶层 */
					const createdOp = created === null || created === void 0 ? {} : created.operation ?? created;
					const opId = String((createdOp && createdOp.operationId) || (created && created.operationId) || "");
					if (opId === "") throw new Error(t("没有返回操作 id"));
					setUpdate((prev) => ({ ...prev, opId }));
					for (let step = 0; step < 80; step += 1) {
						await new Promise((resolve) => setTimeout(resolve, 1500));
						const poll = await fetch(`${MARKET_OPS_URL}?operationId=${encodeURIComponent(opId)}`, { cache: "no-store" });
						if (poll.ok !== true) continue;
						const body = await poll.json();
						const op = body === null || body === void 0 ? void 0 : body.operation ?? body;
						if (op === null || op === void 0) continue;
						const state = String(op.state ?? "");
						if (state === "succeeded") {
							const got = String(op.installedVersion ?? "");
							/* restartRequired / refreshRequired 都在 outcome 里（实测 2026-11-10），不在顶层 */
							const outcome = op.outcome === null || op.outcome === void 0 ? {} : op.outcome;
							const needRestart = outcome.restartRequired === true;
							setUpdate((prev) => ({
								...prev,
								phase: "done",
								text: t("已更新{0}{1}", [got === "" ? "" : t("到 ") + got, needRestart ? t("，重启 App 后生效") : t("，刷新页面即可生效")]),
								canUpdate: false,
								opId,
								modal: true,
								progress: 100,
								forceHint: ""
							}));
							return;
						}
						if (state === "failed" || state === "cancelled" || state === "rolled-back") {
							/* 失败详情在 failure: {code, message, retryable}（实测 2026-11-10） */
							const fail = op.failure === null || op.failure === void 0 ? {} : op.failure;
							const code = String(fail.code ?? "");
							/* 这三种都是「市场还在观察这个版本」而不是真失败 —— 给「强制更新」而不是报错 */
							if (code === "RELEASE_TOO_FRESH" || code === "VERSION_UNCHANGED" || code === "OPERATION_BUSY") {
								setUpdate((prev) => ({
									...prev,
									phase: "available",
									text: t("发现新版本 {0}", [prev.latest]),
									canUpdate: true,
									progress: null,
									forceHint: t("这个版本刚发布，市场还要等几分钟才能装。过会儿再点一次「立即更新」就行。")
								}));
								return;
							}
							throw new Error(String(fail.message ?? fail.code ?? state));
						}
						const pct = op.progress === null || op.progress === void 0 ? void 0 : op.progress.percent;
						setUpdate((prev) => ({
							...prev,
							text: typeof pct === "number" ? t("正在更新… {0}%", [Math.round(pct)]) : t("正在更新…"),
							progress: typeof pct === "number" ? pct : prev.progress
						}));
					}
					throw new Error(t("等待超时，请到插件市场查看结果"));
				} catch (err) {
					setUpdate((prev) => ({
						...prev,
						phase: "error",
						text: t("更新失败：{0}", [String((err && err.message) || err)]),
						opId: "",
						modal: true,
						progress: null
					}));
				}
			};
			return h(
				react.Fragment,
				null,
					/* 版本行：当前版本 + 检查更新 + 有新版本时的一键更新（走插件市场 API） */
					h(
						"div",
						{ className: "dsv-update-row" },
						h(
							"span",
							{ className: "dsv-update-text", "data-phase": update.phase },
							update.text === "" ? t("当前版本 {0}", [PLUGIN_VERSION]) : update.text
						),
						h(
							"button",
							{
								type: "button",
								className: "dsv-mini-btn",
								disabled: update.phase === "checking" || update.phase === "updating",
								onClick: checkUpdate
							},
							update.phase === "checking" ? t("检查中…") : t("检查更新")
						),
						h(
							"button",
							{ type: "button", className: "dsv-mini-btn", onClick: openMarket },
							t("插件市场")
						)
					),
				/* 更新弹窗：发现新版本时弹出来，版本对比 + 进度 + 一键更新/刷新，全程不用离开设置页 */
				update.modal === true
					? h(
							"div",
							{ className: "dsv-modal-mask", onClick: closeModal },
							h(
								"div",
								{
									className: "dsv-modal",
									onClick: (event) => {
										event.stopPropagation();
									}
								},
								h(
									"div",
									{ className: "dsv-modal-title" },
									update.phase === "done" ? t("更新完成") : update.phase === "error" ? t("更新没有完成") : t("发现新版本 {0}", [update.latest])
								),
								h(
									"div",
									{ className: "dsv-modal-body" },
									h(
										"div",
										{ className: "dsv-modal-row" },
										h("span", null, t("当前版本")),
										h("b", null, update.installed)
									),
									update.phase === "done" || update.phase === "error"
										? null
										: h(
												"div",
												{ className: "dsv-modal-row" },
												h("span", null, t("新版本")),
												h("b", null, update.latest)
											),
									update.checkedAt !== "" ? h("div", { className: "dsv-modal-row" }, h("span", null, t("检查时间")), h("b", null, update.checkedAt)) : null,
									update.progress === null || update.progress === void 0
										? null
										: h(
												"div",
												{ className: "dsv-modal-bar" },
												h("i", { style: { width: `${Math.max(4, Math.min(100, update.progress))}%` } })
											),
									update.forceHint !== ""
										? h("div", { className: "dsv-modal-note" }, update.forceHint)
										: null,
									update.phase === "done" ? h("div", null, update.text) : null,
									update.phase === "error" ? h("div", { className: "dsv-modal-err" }, update.text) : null
								),
								h(
									"div",
									{ className: "dsv-modal-actions" },
									update.phase === "done"
										? h(
												"button",
												{
													type: "button",
													"data-primary": "1",
													onClick: () => {
														try {
															window.location.reload();
														} catch {
															/* 忽略 */
														}
													}
												},
												t("刷新页面")
											)
										: [
												h(
													"button",
													{ key: "later", type: "button", onClick: closeModal },
													t("稍后")
												),
												h(
													"button",
													{
														key: "go",
														type: "button",
														"data-primary": "1",
														onClick: update.canUpdate === true ? () => runUpdate() : () => checkUpdate()
													},
													update.canUpdate === true ? t("立即更新") : t("重新检查")
												)
											]
								)
							)
						)
					: null,
				marketOpen === true
					? h(
							"div",
							{
								className: "dsv-market-shell",
								onClick: () => {
									setMarketOpen(false);
								}
							},
							h(
								"div",
								{
									className: "dsv-market-box",
									onClick: (event) => {
										event.stopPropagation();
									}
								},
								h(
									"div",
									{ className: "dsv-market-head" },
									h("span", { className: "dsv-market-title" }, t("插件市场 · 已安装")),
									h(
										"button",
										{
											type: "button",
											className: "dsv-mini-btn",
											onClick: () => {
												setMarketOpen(false);
											}
										},
										t("关闭")
									)
								),
								h("div", { className: "dsv-market-body" }, renderMarketPanel())
							)
						)
					: null
			);
		}

		function SettingsPage(props) {
			const { onEnter, onExit } = props;
			const p = usePrefs();
			/* 用户口径 2026-11-08：在**这个**设置页里拨主开关，只改状态，**不要退出设置页**。
			   之前是 `if (next) onEnter(); else onExit();` —— 开也走、关也走，
			   拨一下页面就跳走（用户原话「开 关插件，都会立刻退出设置，这不对」）。
			   参照物是宿主系统设置里那个「多栏插件」分区：拨开关只改状态、页面留着。
			   `onEnter`/`onExit` 仍保留给页面底部「进入会话」按钮（那是明确的离开动作）。 */
			const toggle = () => {
				prefs.update({ enabled: !p.enabled });
			};
			return h(
				"div",
				{ className: "dsv-settings" },
				h(
					"div",
					{ className: "dsv-settings-inner" },
					/* 页头：标题 + 状态徽章 + 一句话说明（2026-11-10 排版重做，逻辑不动） */
					h(
						"div",
						{ className: "dsv-page-head" },
						h(
							"div",
							{ className: "dsv-page-title-row" },
							h("h2", { className: "dsv-page-title" }, pluginTitle()),
							h(
								"span",
								{ className: "dsv-badge", "data-on": p.enabled ? "1" : "0" },
								h("span", { className: "dsv-badge-dot", "aria-hidden": "true" }),
								p.enabled ? t("已启用") : t("已停用")
							)
						),
						h(
							"p",
							{ className: "dsv-page-sub" },
							t("把对话区变成可分栏的工作区：多个会话并排，各自有输入框、工具调用和插件面板。")
						)
					),
						h(UpdatePanel, { key: "update" }),
										/* ── 区块一：基本 ── */
					h(
						"div",
						{ className: "dsv-section-head", key: "sec-basic" },
						h("span", { className: "dsv-section-bar", "aria-hidden": "true" }),
						h("span", { className: "dsv-section-name" }, t("基本")),
						h("span", { className: "dsv-section-desc" }, t("总开关与入口"))
					),
					h(
						"div",
						{ className: "dsv-card" },
						h(
							"div",
							{ className: "dsv-card-text" },
							h("div", { className: "dsv-card-title" }, t("启用{0}", [pluginName()])),
							h(
								"div",
								{ className: "dsv-card-desc" },
								p.enabled ? t("已启用：打开 App 直接进入工作区，点左侧会话替换当前标签。") : t("未启用：保持原生单栏对话界面。")
							)
						),
						h("button", {
							type: "button",
							className: "dsv-switch",
							"data-on": p.enabled ? "1" : "0",
							role: "switch",
							"aria-checked": p.enabled ? "true" : "false",
							"aria-label": t("启用{0}", [pluginName()]),
							onClick: toggle
						})
					),
					/* ── 区块二：界面元素 ── */
					h(
						"div",
						{ className: "dsv-section-head", key: "sec-ui", style: { marginTop: "12px" } },
						h("span", { className: "dsv-section-bar", "aria-hidden": "true" }),
						h("span", { className: "dsv-section-name" }, t("界面元素")),
						h("span", { className: "dsv-section-desc" }, t("每一栏里显示什么"))
					),
					/* 会话头开关（用户口径 2026-11-08）：标准模式 / 费用明细 / 子智能体 /
					   右侧那组按钮，可以整条关掉，给窄栏腾空间。 */
					h(
						"div",
						{ className: "dsv-card" },
						h(
							"div",
							{ className: "dsv-card-text" },
							h("div", { className: "dsv-card-title" }, t("显示会话头")),
							h(
								"div",
								{ className: "dsv-card-desc" },
								p.hostBar === false
									? t("已关闭：每栏不显示标题 / 标准模式 / 子智能体 / 右侧按钮那一行。")
									: t("已开启：每栏顶部显示标题、标准模式、子智能体、右侧按钮那一行。")
							)
						),
						h("button", {
							type: "button",
							className: "dsv-switch",
							"data-on": p.hostBar === false ? "0" : "1",
							role: "switch",
							"aria-checked": p.hostBar === false ? "false" : "true",
							"aria-label": t("显示会话头"),
							onClick: () => prefs.update({ hostBar: p.hostBar === false })
						})
					),
					/* 轮次导航条（会话右侧那列短横线）：栏窄到放不下时隐藏。
					   阈值用户可调（1.0.51），0 = 永不隐藏。 */
					h(
						"div",
						{ className: "dsv-card dsv-card-col", key: "rail-threshold" },
						h(
							"div",
							{ className: "dsv-card-text" },
							h("div", { className: "dsv-card-title" }, t("窄栏隐藏轮次导航条")),
							h(
								"div",
								{ className: "dsv-card-desc" },
								clampRailHide(p.railHideBelow) > 0
									? t("栏宽不超过 {0}px 时隐藏这条导航；每栏按自己的宽度判断。", [
											String(clampRailHide(p.railHideBelow))
										])
									: t("已关闭：无论栏多窄都显示这条导航。")
							)
						),
						h(AppearanceWidth, {
							label: t("隐藏阈值"),
							hint: t("0 = 永不隐藏；默认 240px"),
							min: RAIL_HIDE_MIN,
							max: RAIL_HIDE_MAX,
							step: 10,
							value: clampRailHide(p.railHideBelow),
							onChange: (value) => prefs.update({ railHideBelow: clampRailHide(value) })
						})
					),
					/* 视图切换条：开关 + 位置 + 逐项列表，三块连在一起
					   （用户口径 2026-11-08：开关和它的具体设置必须挨着，原来中间隔着别的卡）。 */
					h(
						"div",
						{ className: "dsv-card", key: "viewbar-switch" },
						h(
							"div",
							{ className: "dsv-card-text" },
							h("div", { className: "dsv-card-title" }, t("显示视图切换条")),
							h(
								"div",
								{ className: "dsv-card-desc" },
								p.viewBarPlacement === "off"
									? t("已关闭：每栏不显示「对话 / 轨迹 / 上下文 …」那一行。")
									: t("已开启：每栏显示「对话 / 轨迹 / 上下文 …」那一行。位置与显示哪些视图，见下面两项。")
							)
						),
						h("button", {
							type: "button",
							className: "dsv-switch",
							"data-on": p.viewBarPlacement === "off" ? "0" : "1",
							role: "switch",
							"aria-checked": p.viewBarPlacement === "off" ? "false" : "true",
							"aria-label": t("显示视图切换条"),
							onClick: () =>
								prefs.update({ viewBarPlacement: p.viewBarPlacement === "off" ? "top" : "off" })
						})
					),
					...ViewBarControls({ prefs: p }),
					/* 双击关闭标签开关 */
					h(
						"div",
						{ className: "dsv-card" },
						h(
							"div",
							{ className: "dsv-card-text" },
							h("div", { className: "dsv-card-title" }, t("双击关闭标签")),
							h(
								"div",
								{ className: "dsv-card-desc" },
								p.dblclickClose === false
									? t("已关闭：双击标签不关闭（中键、× 仍然可用）。")
									: t("已开启：双击标签直接关闭（中键、× 也可用）。")
							)
						),
						h("button", {
							type: "button",
							className: "dsv-switch",
							"data-on": p.dblclickClose === false ? "0" : "1",
							role: "switch",
							"aria-checked": p.dblclickClose === false ? "false" : "true",
							"aria-label": t("双击关闭标签"),
							onClick: () => prefs.update({ dblclickClose: p.dblclickClose === false })
						})
					),
					/* ── Ctrl+W 两个开关（用户 2026-11-11 要求）──
					   开关一：Ctrl+W 关标签（总开关）
					   开关二：只剩最后一个标签时，Ctrl+W 关整个窗口（依赖开关一） */
					h(
						"div",
						{ className: "dsv-card", key: "ctrlw-tab" },
						h(
							"div",
							{ className: "dsv-card-text" },
							h("div", { className: "dsv-card-title" }, t("Ctrl+W 关闭标签")),
							h(
								"div",
								{ className: "dsv-card-desc" },
								p.ctrlWCloseTab === false
									? t("已关闭：Ctrl+W 按应用默认行为处理（关闭窗口）。")
									: t("已开启：Ctrl+W 关闭当前栏的当前标签。")
							)
						),
						h("button", {
							type: "button",
							className: "dsv-switch",
							"data-on": p.ctrlWCloseTab === false ? "0" : "1",
							role: "switch",
							"aria-checked": p.ctrlWCloseTab === false ? "false" : "true",
							"aria-label": t("Ctrl+W 关闭标签"),
							onClick: () => prefs.update({ ctrlWCloseTab: p.ctrlWCloseTab === false })
						})
					),
					h(
						"div",
						{ className: "dsv-card", key: "ctrlw-window", "data-muted": p.ctrlWCloseTab === false ? "1" : "0" },
						h(
							"div",
							{ className: "dsv-card-text" },
							h("div", { className: "dsv-card-title" }, t("最后一个标签时关闭窗口")),
							h(
								"div",
								{ className: "dsv-card-desc" },
								p.ctrlWCloseTab === false
									? t("需要先打开上面的「Ctrl+W 关闭标签」。")
									: p.ctrlWCloseWindowOnLast === false
										? t("已关闭：只剩一个标签时 Ctrl+W 不动作，标签保留。")
										: t("已开启：只剩一个标签时再按 Ctrl+W 直接关闭窗口。")
							)
						),
						h("button", {
							type: "button",
							className: "dsv-switch",
							"data-on": p.ctrlWCloseTab === false ? "0" : p.ctrlWCloseWindowOnLast === false ? "0" : "1",
							role: "switch",
							"aria-checked": p.ctrlWCloseTab === false ? "false" : p.ctrlWCloseWindowOnLast === false ? "false" : "true",
							disabled: p.ctrlWCloseTab === false,
							"aria-disabled": p.ctrlWCloseTab === false ? "true" : "false",
							"aria-label": t("最后一个标签时关闭窗口"),
							onClick: () => {
								if (p.ctrlWCloseTab === false) return;
								prefs.update({ ctrlWCloseWindowOnLast: p.ctrlWCloseWindowOnLast === false });
							}
						})
					),
					/* 侧边栏入口开关：默认显示。关掉后侧栏不再出现本插件入口，
					   但设置页仍在（从宿主设置里进来），不会把自己锁死。 */
					h(
						"div",
						{ className: "dsv-card" },
						h(
							"div",
							{ className: "dsv-card-text" },
							h("div", { className: "dsv-card-title" }, t("在侧边栏显示入口")),
							h(
								"div",
								{ className: "dsv-card-desc" },
								p.showInSidebar === false
									? t("已关闭：侧边栏不显示本插件入口。")
									: t("已开启：侧边栏显示本插件入口（默认）。")
							)
						),
						h("button", {
							type: "button",
							className: "dsv-switch",
							"data-on": p.showInSidebar === false ? "0" : "1",
							role: "switch",
							"aria-checked": p.showInSidebar === false ? "false" : "true",
							"aria-label": t("在侧边栏显示入口"),
							onClick: () => prefs.update({ showInSidebar: p.showInSidebar === false })
						})
					),
					/* 外观一组单独起标题：8 张卡平铺时分不清哪几张是一组 */
					h(
						"div",
						{ className: "dsv-section-head", key: "grp-line", style: { marginTop: "16px" } },
						h("span", { className: "dsv-section-bar", "aria-hidden": "true" }),
						h("span", { className: "dsv-section-name" }, t("外观")),
						h("span", { className: "dsv-section-desc" }, t("颜色、粗细、呼吸"))
					),
					h(
						"p",
						{ className: "dsv-hint", key: "grp-line-hint" },
						t("鼠标移到任一组上，上方预览会高亮对应元素；每组可单独换色，也可全部跟随全局色。")
					),
					...AppearanceControls({ prefs: p }),
					/* ── 交互说明（2026-11-10）：只加一条备注，不改任何逻辑 ──
					   呼吸/骨架/转圈这些动效都由 CSS 动画驱动，而 CSS 动画是否播放跟着 Windows 的
					   「动画效果」系统设置走（prefers-reduced-motion）。系统关掉动画时本应用会
					   自动静止 —— 这是设计行为，不是坏了，所以在这里跟用户说明白。 */
					h(
						"div",
						{ className: "dsv-section-head", key: "sec-motion", style: { marginTop: "16px" } },
						h("span", { className: "dsv-section-bar", "aria-hidden": "true" }),
						h("span", { className: "dsv-section-name" }, t("交互")),
						h("span", { className: "dsv-section-desc" }, t("动效说明"))
					),
					h("p", { className: "dsv-hint", key: "sec-motion-hint" }, t("动效依赖系统动画设置，系统关闭动画时 DSH 会自动静止，属设计行为。")),
					/* 用法提示收进虚线框，避免正文里散落一堆长句（纯排版） */
					h(
						"div",
						{ className: "dsv-tips", key: "tips" },
						h("div", { className: "dsv-tips-title" }, t("怎么用")),
						h(
							"div",
							{ className: "dsv-tip" },
							h("span", { className: "dsv-tip-dot", "aria-hidden": "true" }),
							h("span", null, t("点左侧会话，替换当前标签；把会话拖进标签栏可新开标签。"))
						),
						h(
							"div",
							{ className: "dsv-tip" },
							h("span", { className: "dsv-tip-dot", "aria-hidden": "true" }),
							h("span", null, t("把会话拖到两栏之间的分隔条上，会在那里拆出一栏。"))
						),
						h(
							"div",
							{ className: "dsv-tip" },
							h("span", { className: "dsv-tip-dot", "aria-hidden": "true" }),
							h("span", null, t("标签支持中键关闭、双击关闭；右键可锁定，锁定后要先解锁才能关。"))
						),
						h(
							"div",
							{ className: "dsv-tip" },
							h("span", { className: "dsv-tip-dot", "aria-hidden": "true" }),
							h("span", null, t("布局和启用状态存在本机，升级插件或重启 App 后自动恢复。"))
						)
					),
					/* ── 最后一块：备份与恢复（用户要求放在页面最末） ── */
					h(
						"div",
						{ className: "dsv-section-head", key: "sec-backup", style: { marginTop: "18px" } },
						h("span", { className: "dsv-section-bar", "aria-hidden": "true" }),
						h("span", { className: "dsv-section-name" }, t("备份与恢复")),
						h("span", { className: "dsv-section-desc" }, t("导出 / 导入设置文件"))
					),
					h(PrefsBackupCard, { key: "backup" }),
					/* 底部「进入会话」：最面一个，和顶部那个同义。 */
					h(
						"div",
						{
							/* 用 div + role=button 而不是原生 button：对照实验证明同样的盒子
							   换成 div（fixed 放 body 下）就完全正常，而 button 在设置页容器里
							   只被绘制了 38% 宽度、文字一个像素都没画。Chromium 对表单控件
							   有独立渲染路径，绕开它最省事。 */
							role: "button",
							tabIndex: 0,
							className: "dsv-enter dsv-enter-bottom",
							title: t("回到会话（退出设置）"),
							onClick: onEnter,
							onKeyDown: (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onEnter(); } }
						},
						h("span", { className: "dsv-enter-label" }, t("进入会话"))
					)
				),

			);
		}

		/**
		 * The same switch, rendered as a section inside the host settings dialog.
		 */
		function SettingsSection() {
			const p = usePrefs();
			const toggle = () => {
				const next = !p.enabled;
				prefs.update({ enabled: next, showSettings: false });
				if (next) selectPanel(NATIVE_PANEL);
				else selectPanel(null);
			};
			/* 宿主设置对话框里的这个分区要和插件自己的设置页**内容一致** ——
			   曾只放一个「启用」开关，用户在系统设置里根本看不到颜色/线宽这些项，
			   以为设置不全（2026-11-07 反馈）。这里补齐主开关 + 侧栏入口 + 双击关闭
			   + 颜色 + 线宽，另外给一个跳转到完整设置页的按钮。 */
			const switchCard = (title, desc, on, ariaLabel, onClick) =>
				h(
					"div",
					{ className: "dsv-card" },
					h(
						"div",
						{ className: "dsv-card-text" },
						h("div", { className: "dsv-card-title" }, title),
						h("div", { className: "dsv-card-desc" }, desc)
					),
					h("button", {
						type: "button",
						className: "dsv-switch",
						"data-on": on ? "1" : "0",
						role: "switch",
						"aria-checked": on ? "true" : "false",
						"aria-label": ariaLabel,
						onClick
					})
				);
			return h(
				"div",
				{ style: { display: "flex", flexDirection: "column", gap: "16px" } },
				h(
					"p",
					{ style: { margin: 0, fontSize: "13px", lineHeight: 1.65, opacity: 0.72 } },
					t("启用后，对话区会变成 Hermes 式工作区：顶部一条标签栏，可并排多个会话，每个会话都有独立输入框。")
				),
				h(UpdatePanel, { key: "update" }),
				switchCard(t("启用{0}", [pluginName()]), p.enabled ? t("已启用") : t("未启用（保持原生单栏对话）"), p.enabled === true, t("启用{0}", [pluginName()]), toggle),
				switchCard(
					t("在侧边栏显示入口"),
					p.showInSidebar === false ? t("已关闭：侧边栏不显示本插件入口。") : t("已开启：侧边栏显示本插件入口（默认）。"),
					p.showInSidebar !== false,
					t("在侧边栏显示入口"),
					() => prefs.update({ showInSidebar: p.showInSidebar === false })
				),
				switchCard(
					t("双击关闭标签"),
					p.dblclickClose === false ? t("已关闭：双击标签不关闭（中键、× 仍然可用）。") : t("已开启：双击标签直接关闭（中键、× 也可用）。"),
					p.dblclickClose !== false,
					t("双击关闭标签"),
					() => prefs.update({ dblclickClose: p.dblclickClose === false })
				),
				...ViewBarControls({ prefs: p }),
				/* 颜色 / 不透明度 / 粗细：与插件设置页共用一个渲染器 */
				...AppearanceControls({ prefs: p }),
				/* 宿主设置分区到这里结束（原来的「进入会话」按钮见上，已移除）。 */
				/* 宿主设置里的「进入会话」按钮已移除（2026-11-10 用户实测：点了没反应）。
				   原因：宿主的设置是独立视图，从里面切主面板不会把它关掉，视觉上等于没反应；
				   而多栏视图自己的设置页底部那个「进入会话」是好的。这里只留一行指路。 */
				h(
					"p",
					{ style: { margin: 0, fontSize: "12.5px", lineHeight: 1.7, opacity: 0.55 } },
					t("要回到会话：点左侧栏的「多栏视图」，或直接关掉本设置页。完整的外观设置在「多栏视图」里。")
				)
			);
		}

		/**
		 * The workspace itself: a row of panes, draggable dividers between them, and
		 * document-level bridges for dragging sessions in from the sidebar tree.
		 */
		function WorkspacePanel(props) {
			const { renderFactorySlot, SessionProvider, renderSlot } = props;
			/* 订阅 prefs：设置页换分割线颜色后，这里要立刻重渲染把 --dsv-line 换掉。 */
			const prefsSnapshot = usePrefs();
			const sessions = resolveSessions();
			const rowMap = useRowMap(sessions);

			// A service can still be materialising when apply() runs; re-render once it
			// shows up instead of being stuck with an empty session list forever.
			const [, retry] = react.useReducer((n) => n + 1, 0);
			react.useEffect(() => {
				if (sessions !== void 0) return;
				let tries = 0;
				const timer = setInterval(() => {
					tries += 1;
					if (resolveSessions() !== void 0) {
						clearInterval(timer);
						retry();
					} else if (tries > 40) clearInterval(timer);
				}, 250);
				return () => clearInterval(timer);
			}, [sessions]);

			const [state, setState] = react.useState(readState);
			/* 会话状态（running / unreadDone）变化的触发器。
			   statusStore 是普通对象，直接改它 React 不知道 → 标签圆点不刷新。
			   每次 compute 里状态真的变了就 bump 一次，强制重渲染。 */
			const [statusTick, setStatusTick] = react.useState(0);
			/* 侧栏行标记：焦点会话 / 已打开会话 / 运行中。必须在 state 之后调用。 */
			useSidebarRowMarks(state, sessions, () => setStatusTick((n) => n + 1));
			/* 把当前分栏状态暴露到 window，供 apply 层的常驻标记循环使用 ——
			   进设置页后 WorkspaceRoot 会卸载，这个引用必须留在外面。 */
			react.useEffect(() => {
				window.__dsvState = state;
			}, [state]);
			/* ── 焦点标签 = 宿主的「当前会话」───────────────────────────────
			 * 规则（2026-11-08 定案）：多栏里"当前会话"永远指焦点栏的激活标签。
			 *
			 * 为什么必须走 replaceMain，不能写 sidebarRight.mounted：
			 *   实测 mounted.set(sid) 只改了镜像值 —— mounted 快照变了，但右栏
			 *   页签条完全不重渲（tabs 仍是 4 个、内容长度不变）；
			 *   换成 replaceMain(sid) 之后页签条立刻按新会话重建（实测 2→4 个）。
			 *
			 * 一处对齐，处处正确：宿主所有「按当前会话取数」的东西都跟着对 ——
			 * 右侧栏（上下文诊断 / 子智能体 / 引导页，openTabs 里每项都带
			 * sessionId，本身就是 per-session）、底部面板（betterSidebar 的
			 * getSnapshot 也带 sessionId）、以及以后任何读 uiSession.adapter.current
			 * 的功能。这就是用户要的「举一反三」。
			 */
			const focusSessionOf = (snapshot) => {
				const fp = snapshot.panes.find((pane) => pane.id === snapshot.focusPaneId) ?? snapshot.panes[0];
				if (fp === void 0) return "";
				const ft = fp.tabs.find((tab) => tab.id === fp.activeTabId) ?? fp.tabs[0];
				return ft !== void 0 && typeof ft.sessionId === "string" ? ft.sessionId : "";
			};
			const focusKey = focusSessionOf(state);
			const syncRef = react.useRef({ done: "", focus: "", timer: 0, verify: 0 });
			/* 用 useLayoutEffect（不是 useEffect）：要在同一帧、浏览器绘制之前就把宿主的「当前会话」
			   切到 focusKey —— 宿主的右侧边栏视图跟着 uiSession.current 走，晚一帧切，用户看到的
			   就是「切到没展开右栏的标签后，旧标签的侧边栏还停一下才收起」。 */
			react.useLayoutEffect(() => {
				if (prefs.state.enabled !== true) return;
				const st = syncRef.current;
				st.focus = focusKey;
				const readCur = () => {
					try {
						return SERVICES.ctx?.get?.("uiSession")?.adapter?.current?.getSnapshot?.()?.key;
					} catch {
						return void 0;
					}
				};
				const stopPending = () => {
					window.clearTimeout(st.timer);
					window.clearTimeout(st.verify);
				};
				if (focusKey === "") {
					/* 焦点在空白占位标签（还没绑定会话）上：宿主的「当前会话」不能还停在上一个会话，
					   否则宿主右栏（每会话一份）会继续显示上一个会话的侧边栏，叠在空白新会话页旁边。
					   启动时 st.done 还是空的，不动宿主（它自己还在恢复选中）。 */
					stopPending();
					if (st.done === "") return;
					st.done = "";
					clearMainCompat();
					return;
				}
				/* 核验宿主的「当前会话」有没有真的跟到 focusKey；没跟上就重发（最多 3 次）。
				   第 2 次起先 clearMain 再重设：绕开宿主侧「选过一次就早退」的卡死状态。 */
				const verifyMain = (attempt) => {
					window.clearTimeout(st.verify);
					st.verify = window.setTimeout(() => {
						if (st.focus !== focusKey) return;
						const cur = readCur();
						if (cur === focusKey) {
							st.done = focusKey;
							return;
						}
						if (attempt >= 3) {
							console.warn("[split-view] 宿主当前会话没有跟上焦点:", focusKey, cur);
							return;
						}
						try {
							if (attempt >= 1) clearMainCompat();
							openMainCompat(focusKey);
						} catch {
							/* 忽略 */
						}
						verifyMain(attempt + 1);
					}, attempt === 0 ? 90 : 240);
				};
				const run = () => {
					try {
						const workspace = resolveWorkspaceService();
						if (workspace === void 0 || workspace === null) return;
						if (typeof workspace.replaceMain !== "function" && typeof workspace.openSession !== "function") return;
						const cur = readCur();
						if (cur !== void 0 && cur !== null && cur === focusKey) {
							st.done = focusKey;
							return;
						}
						/* 0.2.2 replaceMain / 0.2.3 openSession，兼容层自己选路。 */
						if (openMainCompat(focusKey) !== true) {
							/* 没成功：不记 done，稍后由核验链自动再试。 */
							verifyMain(1);
							return;
						}
						st.done = focusKey;
						verifyMain(0);
					} catch (error) {
						console.warn("[split-view] 同步焦点会话失败:", error);
					}
				};
				if (st.done === focusKey) {
					/* 已经同步过：轻量核对一次；宿主若被别处改回旧会话，就重新跟。 */
					if (readCur() === focusKey) return;
					st.done = "";
				}
				stopPending();
				/* 立即同步（不再防抖 120ms）。以前这里等 120ms 才调 openMainCompat，用户看到的就是
				   「切到没展开右栏的标签后，侧边栏还在原地停一下、过会儿才收起」。这里同步调，
				   和标签切换同一次提交、绘制前就把宿主主会话切好，宿主右栏的收起/展开当帧开始。
				   只改 state 不改 focusKey 的高频变化（拖分隔条）会被上面的 done/readCur 早退挡掉。 */
				run();
			}, [focusKey, state]);
			react.useEffect(() => () => {
				window.clearTimeout(syncRef.current.timer);
				window.clearTimeout(syncRef.current.verify);
			}, []);

			/* statusTick 本身不直接渲染，但必须出现在渲染路径里，
			   否则 React 可能跳过本次更新的下游（见下面 panes 的依赖）。 */
			void statusTick;
			const [dragging, setDragging] = react.useState(false);
			/* What would happen if the pointer were released right now. `null` while no
			   drag is over anything; `{paneId, side}` for a pane (side null = add a tab),
			   `{index, kind:"divider"}` for a divider. Drives the drop preview only. */
			const [hover, setHover] = react.useState(null);
			const setHoverDrop = react.useCallback((next) => {
				setHover((prev) => {
					if (prev === next) return prev;
					if (prev !== null && next !== null && prev.paneId === next.paneId && prev.index === next.index && prev.side === next.side && prev.kind === next.kind) return prev;
					return next;
				});
			}, []);
			const [narrow, setNarrow] = react.useState(false);
			const rootRef = react.useRef(null);
			/* Read by the panel hook, which fires outside React's render cycle. */
			const stateRef = react.useRef(state);
			stateRef.current = state;
			LIVE_STATE = state;

			const apply = react.useCallback((mutate) => {
				setState((prev) => {
					const next = mutate(prev);
					return next === prev ? prev : next;
				});
			}, []);
			LIVE_APPLY = apply;

			// Persist on a short debounce: a divider drag produces a state change per
			// pointer move and localStorage is synchronous.
			react.useEffect(() => {
				const timer = setTimeout(() => writeState(state), 200);
				return () => clearTimeout(timer);
			}, [state]);

			// First paint: pick up a session click that arrived while this panel was
			// not mounted, otherwise start on the session the host already selected so
			// enabling the workspace lands on a single real tab, not a blank one.
			react.useEffect(() => {
				const queued = pendingOpen.sessionId;
				const queuedMode = pendingOpen.mode;
				pendingOpen.sessionId = null;
				pendingOpen.mode = null;
				let current = null;
				try {
					current = resolveWorkspaceService()?.selection?.getSnapshot?.()?.sessionId ?? null;
				} catch {
					current = null;
				}
				const seed = typeof queued === "string" && queued !== "" ? queued : current;
				if (typeof seed !== "string" || seed === "") return;
				setState((prev) => {
					const showsSomething = prev.panes.some((pane) => pane.tabs.some((tab) => tab.sessionId !== null));
					if (showsSomething && queued === null) return prev;
					/* 「新建会话」挂起的用 tab；普通会话点击仍用 replace */
					return openSession(prev, seed, queuedMode === "tab" ? "tab" : "replace");
				});
			}, []);

			// The desktop app runs a hidden title bar and lets Windows paint the window
			// buttons straight onto the page (titleBarOverlay). Those pixels are not
			// part of the DOM, so they win every click: the last tab strip has to stop
			// short of them. Measured rather than assumed, because the host pads the
			// frame below the title bar on some builds and not on others.
			const [captionInset, setCaptionInset] = react.useState(0);
			react.useEffect(() => {
				const measure = () => {
					const node = rootRef.current;
					const overlay = typeof navigator !== "undefined" ? navigator.windowControlsOverlay : void 0;
					if (node === null || overlay === void 0 || overlay === null || overlay.visible !== true) {
						setCaptionInset(0);
						return;
					}
					let area = null;
					try {
						area = typeof overlay.getTitlebarAreaRect === "function" ? overlay.getTitlebarAreaRect() : null;
					} catch {
						area = null;
					}
					if (area === null || !(area.height > 0)) {
						setCaptionInset(0);
						return;
					}
					// 标签条现在固定在窗口顶端（position:fixed, top:0），所以**总是**与
					// 系统窗口按钮同一条带，必须一直让位。以前那句“frame 已经在标题栏
					// 下方就不用让位”的判断已经不成立，删掉，否则最右一栏的按钮会被
					// 最小化/关闭盖住。
					// The titlebar area is the zone the app may paint in; the window
					// buttons sit to the RIGHT of it, so the strip has to give up
					// `innerWidth - (x + width)` pixels. Subtracting `x` alone measures
					// the whole window, which then trips the half-width guard below and
					// leaves the inset at 0 forever — the exact bug that had the last
					// pane's ⊞/⊟/⚙ sitting under the minimise/close buttons.
					const right = typeof area.width === "number" ? area.x + area.width : area.x;
					const inset = Math.round(window.innerWidth - right);
					setCaptionInset(inset > 0 && inset < window.innerWidth / 2 ? inset : 0);
				};
				measure();
				window.addEventListener("resize", measure);
				return () => window.removeEventListener("resize", measure);
			}, []);

			/* 宿主标题栏让出的高度（桌面版实测 40px，web 端 0）。标签条固定在窗口顶端后，
			   每栏正文要给它留位置，留多少 = 45 - 这段偏移。 */
			const [hostOffset, setHostOffset] = react.useState(0);
			react.useEffect(() => {
				const measure = () => {
					const node = rootRef.current;
					if (node === null) return;
					const top = Math.round(node.getBoundingClientRect().top);
					setHostOffset(top > 0 && top <= 60 ? top : 0);
				};
				measure();
				const timer = setTimeout(measure, 400);
				window.addEventListener("resize", measure);
				return () => {
					clearTimeout(timer);
					window.removeEventListener("resize", measure);
				};
			}, []);

			react.useEffect(() => {
				bridge.open = (sessionId) => {
					bridge.routing = true;
					try {
						setState((prev) => openSession(prev, sessionId, "replace"));
					} finally {
						bridge.routing = false;
					}
				};
				/* A freshly created session belongs in a NEW tab next to what the user
				   already had — replacing their conversation with a blank one is not
				   what 「新建会话」 means. */
				bridge.openTab = (sessionId, requestedWorkspace, hasDraft) => {
					bridge.routing = true;
					try {
						setState((prev) => {
							/* 任何新会话落地都先取消上一个「合并后切回原空白」的 80ms 定时器，
							   否则它会把刚绑定的新会话主视图又拽走。 */
							if (pendingMainRevert !== 0) {
								window.clearTimeout(pendingMainRevert);
								pendingMainRevert = 0;
							}
							/* 空白新会话「每栏、每个工作区最多一个」：同一工作区的空白才合并；
							   不同工作区的空白是两个独立会话，合并会让另一个工作区的
							   「新建会话」看起来没反应。判不出工作区时保持旧行为。 */
							const pane = prev.panes.find((candidate) => candidate.id === prev.focusPaneId) ?? prev.panes[0];
							let incomingWorkspace = null;
							if (pane !== void 0) {
								let byId = {};
								try {
									byId = resolveSessions()?.list?.getSnapshot?.()?.byId ?? {};
								} catch {
									byId = {};
								}
								/* 只有「新进来的也是空白会话」才可能合并/绑定；
							   带 prompt 的新建即使列表里还是 blank=true，也由 hasDraft 拦下。 */
								const incoming = byId[sessionId];
								const incomingBlank = incoming === void 0 || incoming === null || isPaneBlankRow(incoming, sessionId);
								incomingWorkspace = (typeof requestedWorkspace === "string" && requestedWorkspace !== "")
									? requestedWorkspace
									: (incomingBlank === true ? workspaceIdOfSession(sessionId) : null);
								if (incomingBlank === true) {
									const plan = planBlankArrival(pane, byId, sessionId, incomingWorkspace, hasDraft);
									if (plan !== null && plan.kind === "merge") {
										const same = pane.tabs.find((tab) => tab.sessionId === sessionId);
										const target = same ?? plan.tab;
										/* 宿主刚把 main 切到新建/复用的那个会话上；我们没给它开标签，
										   那一行会以「原生空白行」留在侧栏。把主会话切回本栏原有的
										   空白会话，那一行就会随宿主规则消失。 */
										const keepSession = target.sessionId;
										if (typeof keepSession === "string" && keepSession !== "") {
											pendingMainRevert = window.setTimeout(() => {
												pendingMainRevert = 0;
												try {
													/* 0.2.3 已删 replaceMain，兼容层走 openSession。 */
													openMainCompat(keepSession);
												} catch {
													/* 忽略 */
												}
											}, 80);
										}
										return {
											...prev,
											focusPaneId: pane.id,
											panes: prev.panes.map((item) => (item.id === pane.id
												? {
													...item,
													tabs: item.tabs.map((tab) => (tab.id === target.id && typeof tab.workspaceId !== "string" && incomingWorkspace !== null
														? { ...tab, workspaceId: incomingWorkspace }
														: tab)),
													activeTabId: target.id
												}
												: item))
										};
									}
									if (plan !== null && plan.kind === "bind") {
										/* 没有同工作区的空白，但有 sessionId===null 的占位标签：
										   把占位标签直接接上这个新会话，别另开一个标签把它晾在一边。 */
										const placeholder = plan.tab;
										return {
											...prev,
											focusPaneId: pane.id,
											panes: prev.panes.map((item) => (item.id === pane.id
												? {
													...item,
													tabs: item.tabs.map((tab) => (tab.id === placeholder.id
														? { ...tab, sessionId, ...(incomingWorkspace !== null ? { workspaceId: incomingWorkspace } : {}) }
														: tab)),
													activeTabId: placeholder.id
												}
												: item))
										};
									}
								}
							}
							return openSession(prev, sessionId, "tab", void 0, incomingWorkspace);
						});
					} finally {
						bridge.routing = false;
					}
				};
				/* A brand-new session has no id the plugin can rely on yet, and a blank
				   tab is what the native view would have shown anyway. */
				bridge.blank = () => {
					bridge.routing = true;
					try {
						setState((prev) => addBlankTab(prev, prev.focusPaneId));
					} finally {
						bridge.routing = false;
					}
				};
				/* 把「当前标签」的会话换成新会话 id（不新增标签）。
				   用于「关掉最后一个标签」→ 应该是干净的新会话，而不是空白标签 + 旧内容残留。 */
				bridge.replaceTab = (sessionId) => {
					if (typeof sessionId !== "string" || sessionId === "") return;
					bridge.routing = true;
					try {
						setState((prev) => {
							/* 同 openTab：新会话替换当前标签时，取消上一次合并留下的回切定时器。 */
							if (pendingMainRevert !== 0) {
								window.clearTimeout(pendingMainRevert);
								pendingMainRevert = 0;
							}
							const pane = prev.panes.find((candidate) => candidate.id === prev.focusPaneId) ?? prev.panes[0];
							if (pane === void 0) return prev;
							const target = pane.tabs.find((tab) => tab.id === pane.activeTabId) ?? pane.tabs[0];
							if (target === void 0) return prev;
							return {
								...prev,
								panes: prev.panes.map((item) =>
									item.id === pane.id
										? { ...item, tabs: item.tabs.map((tab) => (tab.id === target.id ? { ...tab, sessionId } : tab)), activeTabId: target.id }
										: item
								)
							};
						});
					} finally {
						bridge.routing = false;
					}
				};
				bridge.focusedSession = () => {
					const current = stateRef.current;
					const pane = current.panes.find((candidate) => candidate.id === current.focusPaneId) ?? current.panes[0];
					const tab = pane?.tabs.find((candidate) => candidate.id === pane.activeTabId) ?? pane?.tabs[0];
					return tab?.sessionId ?? null;
				};
				return () => {
					bridge.open = null;
					bridge.openTab = null;
					bridge.blank = null;
					bridge.replaceTab = null;
					bridge.focusedSession = null;
				};
			}, []);

			// Drag-in from the sidebar tree: the rows carry data-row-key but the host
			// puts nothing into dataTransfer, so the id is captured here instead.
			react.useEffect(() => {
				const onDragStart = (event) => {
					const target = event.target;
					if (!(target instanceof Element)) return;
					if (target.closest(".dsv-tab") !== null) return;
					const row = target.closest('[data-row-key^="session:"]');
					if (row === null) return;
					const key = row.getAttribute("data-row-key") ?? "";
					drag.sessionId = key.slice("session:".length); if (window.__dsvDiagOn === true) console.warn("[split-view:diag] dragstart 识别到会话", drag.sessionId);
					drag.tab = null;
					drag.fromPointer = false;
					setDragging(true);
					markSessionDrag(true);
				};
				const onDragEnd = () => {
					drag.sessionId = null;
					drag.tab = null;
					drag.fromPointer = false;
					setDragging(false);
					setHoverDrop(null);
				};
				/* ⚠️ 兜底（0.2.3）：别的插件/官方可能在**捕获阶段**先截走 dragstart
				   （stopImmediatePropagation），我们收不到信号 → 这次拖拽被当成"外部拖拽"
				   原样放行给官方，用户看到的就是「官方那个『在侧边栏打开』把落点抢了」。
				   这里改成鼠标按下的那一刻就记下按的是哪一行会话，识别不再依赖 dragstart。 */
				const onPointerDown = (event) => {
					try {
						if (event.button !== 0) return;
						const target = event.target;
						if (!(target instanceof Element)) return;
						if (target.closest(".dsv-tab") !== null) return;
						const row = target.closest('[data-row-key^="session:"]');
						if (row === null) return;
						const key = row.getAttribute("data-row-key") ?? "";
						const id = key.slice("session:".length);
						if (id === "" || drag.sessionId !== null) return;
						drag.sessionId = id; if (window.__dsvDiagOn === true) console.warn("[split-view:diag] pointerdown 记住会话", id);
						drag.tab = null;
						drag.fromPointer = true;
						markSessionDrag(true);
					} catch {
						/* 忽略 */
					}
				};
				/* 只是单击（没有真的拖起来）就把标记清掉，别让下一次无关的拖拽误判。 */
				const onPointerUp = () => {
					if (drag.fromPointer !== true) return;
					drag.fromPointer = false;
					drag.sessionId = null;
					drag.tab = null;
					/* 只是单击了侧栏会话行（没有拖起来）也要把拖拽标记撤掉：残留的
					   html[data-dsv-session-drag] 会让「拖拽期间隐藏宿主 DropZone」的 CSS 一直生效，
					   把宿主自己的「在侧边栏打开」也藏掉。 */
					markSessionDrag(false);
				};
				/* ⚠️ 0.2.3：官方在拖会话时盖一层「在侧边栏打开」的预览，并在 document 上听事件，
				   把我们的落点挡住、最后自己接手。这里在 **window 捕获阶段**（比 document 更早）
				   截下整段拖拽：官方连事件都收不到（预览不出现），再往我们的栏补发同坐标的合成
				   事件，让已有的 React 落点逻辑（边缘分栏 / 中间加标签）照原样跑。 */
				const synth = (type, paneEl, source) => {
					try {
						const echo = new DragEvent(type, {
							bubbles: true,
							cancelable: true,
							composed: true,
							clientX: source.clientX,
							clientY: source.clientY,
							dataTransfer: source.dataTransfer
						});
						Object.defineProperty(echo, "__dsvSynth", { value: true });
						paneEl.dispatchEvent(echo);
					} catch {
						/* 忽略 */
					}
				};
				const paneAt = (event) => {
					try {
						/* ⚠️ 0.3.0：宿主 DropZone（[data-drop-zone]，fixed、z-index 72、pointer-events:auto）会盖住半边屏，
						   document.elementFromPoint 只能拿到它 → closest(".dsv-pane") 落空 → 合成事件一条都发不出去
						   （悬停没预览、松手没动作）。elementsFromPoint 从顶往下找，跳过 DropZone 自己，再找它下面的栏。 */
						const stack = typeof document.elementsFromPoint === "function"
							? document.elementsFromPoint(event.clientX, event.clientY)
							: [document.elementFromPoint(event.clientX, event.clientY)];
						for (const el of stack) {
							if (!(el instanceof Element)) continue;
							if (el.closest("[data-drop-zone]") !== null) continue;
							const pane = el.closest(".dsv-pane[data-pane-id]");
							if (pane !== null) return pane;
						}
						return null;
					} catch {
						return null;
					}
				};
				/* [diag-overlay] 抓「官方那层预览」的现行：拖拽经过时，找出页面上
				   带虚线描边、且尺寸够大的元素，把它的 class / data 属性 / 文本打出来。
				   一次拖拽只打一次，避免刷屏。 */
				let overlayProbed = false;
				const probeOverlay = () => {
					if (overlayProbed === true) return;
					try {
						const hits = [];
						for (const el of document.body.querySelectorAll("*")) {
							const cs = getComputedStyle(el);
							const dashed = cs.outlineStyle === "dashed" || cs.borderStyle.indexOf("dashed") >= 0;
							if (dashed === false) continue;
							const rect = el.getBoundingClientRect();
							if (rect.width < 300 || rect.height < 200) continue;
							const attrs = [];
							for (const attr of el.attributes) {
								if (attr.name.indexOf("data-") === 0 || attr.name === "class" || attr.name === "id") attrs.push(attr.name + "=" + String(attr.value).slice(0, 120));
							}
							hits.push({ tag: el.tagName, attrs: attrs.slice(0, 8), text: String(el.innerText ?? "").slice(0, 40) });
							if (hits.length >= 3) break;
						}
						if (hits.length > 0) {
							overlayProbed = true;
							/* 宿主 0.2.3 的会话拖放区（SessionDropZone，position:fixed / z-index:72）
							   在 dragenter 就把「在侧边栏打开」卡片挂出来，盖住我们的落点提示。
							   我们接管这次拖拽时直接把它藏掉；dragend 之后宿主自己会卸掉。 */

							if (window.__dsvDiagOn === true) console.warn("[split-view:diag] overlay " + JSON.stringify(hits).slice(0, 1200));
						}
					} catch {
						/* 忽略 */
					}
				};				/* 府主 0.2.3 的会话拖放区（SessionDropZone）是 React 每帧重画出来的，
				   藏一次不够 —— 每次 dragover 都要再藏一次。同时把我们自己的拖拽视觉
				   （分隔符高亮/加宽、栏的落点描边）在拖拽结束时清干净，避免"分隔符一直是
				   高亮而且很宽"这种残留。 */
				const hideHostZone = () => {
					try {
						/* 0.2.3 宿主 DropZone 是 CSS Modules 哈希类名 fLOeka_；0.3.0 换成公共原语 DropZone，
						   稳定标识是 data-drop-zone 属性（类名仍是哈希，旧选择器全落空 → 虚线卡片又冒出来）。 */
						for (const node of document.querySelectorAll("[class*=fLOeka_], .fLOeka_zone, [data-drop-zone]")) {
							if (node.style.display !== "none") node.style.display = "none";
						}
					} catch {
						/* 忽略 */
					}
				};
				const clearDragVisuals = () => {
					try {
						for (const node of document.querySelectorAll(".dsv-divider, .dsv-pane")) {
							try {
								node.dispatchEvent(new DragEvent("dragleave", { bubbles: true, cancelable: true }));
							} catch {
								/* 忽略 */
							}
							node.removeAttribute("data-drop");
							node.removeAttribute("data-drop-target");
							node.removeAttribute("data-drop-side");
							node.style.removeProperty("--dsv-drop-w");
						}
						const root = document.querySelector(".dsv-root");
						if (root !== null) root.removeAttribute("data-drop-armed");
					} catch {
						/* 忽略 */
					}
				};				const onWinOver = (event) => {
					if (drag.sessionId === null || event.__dsvSynth === true) return;
					/* ⚠️ 只要是我们认出的会话拖拽，就**整窗**拦下：用户在"还没进入栏里"
					   那一段（侧栏边缘、栏间空隙）时官方也会挂上它那层蒙版 —— 只拦栏内
					   不够。这里先无条件 preventDefault + stopPropagation，官方收不到
					   事件自然不会武装；指针在栏上时再补发合成事件给我们的落点逻辑。 */
					/* ⚠️ 探针很重：要全量扫 DOM 并逐个算 computedStyle。它只能在显式打开
					   诊断时跑（Console 里 window.__dsvDiagOn = true），否则第一次拖拽会明显卡顿
					   ——「刚开始拖像卡死」就是这个原因。隐藏官方那层已经由 CSS 负责，不需要它。 */
					if (typeof window !== "undefined" && window.__dsvDiagOn === true) probeOverlay();
					hideHostZone();
					event.preventDefault();
					event.stopPropagation();
					const paneEl = paneAt(event);
					if (paneEl === null) return;
					synth("dragover", paneEl, event);
				};
				const onWinDrop = (event) => {
					if (drag.sessionId === null || event.__dsvSynth === true) return;
					event.preventDefault();
					event.stopPropagation();
					const paneEl = paneAt(event);
					if (paneEl === null) {
						clearDragVisuals();
						return;
					}
					synth("drop", paneEl, event);
					clearDragVisuals();
				};				/* 官方那层是 React 在 dragstart 那一刻就挂出来的，靠 JS 每帧去藏总要慢一帧
				   （用户看到"闪一下"）。改成一条**在渲染前就生效**的 CSS：只要我们还处在
				   会话拖拽中（<html data-dsv-session-drag="1">），宿主 SessioDropZone 一律不显示。
				   类名是宿主构建哈希（fLOeka），换了版本会失效 —— 失效时只是退回"闪一下"，
				   不会变坏。 */
				const ensureDragHideStyle = () => {
					if (hostPurged === true) return;
					try {
						if (document.getElementById("dsv-drag-hide") !== null) return;
						const style = document.createElement("style");
						style.id = "dsv-drag-hide";
						style.textContent = 'html[data-dsv-session-drag="1"] [class*="fLOeka_"],html[data-dsv-session-drag="1"] .fLOeka_zone,html[data-dsv-session-drag="1"] [data-drop-zone]{display:none!important}';
						document.head.appendChild(style);
					} catch {
						/* 忽略 */
					}
				};
				const markSessionDrag = (on) => {
					try {
						if (on === true) document.documentElement.setAttribute("data-dsv-session-drag", "1");
						else document.documentElement.removeAttribute("data-dsv-session-drag");
					} catch {
						/* 忽略 */
					}
				};				/* 我们补发的合成事件是给 React 的（React 在 #root 上监听）。它冒泡到 body
				   之后还会继续上传给宿主的 document 级监听器 —— 宿主收到就闪一下它那层
				   蒙版，这就是「进入显示区时突然闪一下」。在 body 的**冒泡阶段**（React 已
				   处理完、document 还没收到）把它截住。 */
				const guardSynth = (event) => {
					if (event.__dsvSynth === true) event.stopPropagation();
				};
				document.body.addEventListener("dragover", guardSynth, false);
				document.body.addEventListener("drop", guardSynth, false);				ensureDragHideStyle();
				/* 挂载时先清一次：上一次拖拽留下的分隔符高亮/加宽不会自己消失。 */
				hideHostZone();
				clearDragVisuals();
				document.addEventListener("dragstart", onDragStart, true);
				document.addEventListener("dragend", onDragEnd, true);
				document.addEventListener("pointerdown", onPointerDown, true);
				document.addEventListener("pointerup", onPointerUp, true);
				const clearMark = () => markSessionDrag(false);
				window.addEventListener("dragend", clearMark, true);
				window.addEventListener("drop", clearMark, true);
				window.addEventListener("dragenter", onWinOver, true);
				/* 自愈看门狗：拖拽如果在窗口外结束（或 dragend 没发），分隔条的「预览中」
				   状态会一直留在 React 里，表现就是「高亮 + 很宽」再也不消失。
				   这里在**没有拖拽进行中**时定期检查，一旦发现残留就清一次 ——
				   React 状态没变就不会重新画回来，所以清掉即稳定。 */
				const healStuckDragUi = () => {
					try {
						if (drag.sessionId !== null || drag.tab !== null) return;
						const stuck = document.querySelector('.dsv-divider[data-drop="1"], .dsv-pane[data-drop="1"], .dsv-pane[data-drop-target="1"], .dsv-pane[data-drop-side]');
						if (stuck === null) return;
						markSessionDrag(false);
						clearDragVisuals();
					} catch {
						/* 忽略 */
					}
				};
				const healTimer = window.setInterval(healStuckDragUi, 500);				window.addEventListener("dragover", onWinOver, true);
				window.addEventListener("drop", onWinDrop, true);
				return () => {
					document.removeEventListener("dragstart", onDragStart, true);
					document.removeEventListener("dragend", onDragEnd, true);
					document.removeEventListener("pointerdown", onPointerDown, true);
					document.removeEventListener("pointerup", onPointerUp, true);
					document.body.removeEventListener("dragover", guardSynth, false);
					document.body.removeEventListener("drop", guardSynth, false);
					window.removeEventListener("dragend", clearMark, true);
					window.removeEventListener("drop", clearMark, true);
					window.removeEventListener("dragenter", onWinOver, true);
					window.clearInterval(healTimer);
					window.removeEventListener("dragover", onWinOver, true);
					window.removeEventListener("drop", onWinDrop, true);
				};
			}, []);

			/* 拖拽期间把标签条那块像素从「系统标题栏带」借给网页：
			   闲时整条 app-region:drag（拖窗口/双击最大化），有拖拽在飞就切 no-drag（能接投放）。
			   复位三重 + 超时兜底：drop / dragend / dragleave(离开窗口) / 1500ms 无 dragover。 */
			react.useEffect(() => {
				const root = rootRef.current;
				if (root === null) return undefined;
				let armTimer = 0;
				let settleFrame = 0;
				/* ⚠️ 实测（2026-11-07）：只改 -webkit-app-region 不会让 Chromium 重算窗口的可拖动区，
				   系统那边照样报 HTCAPTION，dragover 依旧进不来。必须同时制造一次真实重排
				   （改 padding-right ±1px 最省，肉眼不可见）才会触发 DraggableRegionsChanged。
				   证据：arm 后 app-region 的 computed 已是 no-drag，但 WM_NCHITTEST 仍 HTCAPTION；
				   随手改一下 header 高度/left/padding-right，立刻变 HTCLIENT。 */
				const nudge = () => {
					/* 用 padding-LEFT 制造 1px 重排：不碰 padding-right，
					   因为最右栏的 padding-right 由 CSS 里的 :last-child 规则负责让位，
					   在这里覆盖会把让位弄丢（窗口按钮又会盖住 + 号）。 */
					const heads = root.querySelectorAll(".dsv-paneheader");
					for (const head of heads) {
						head.style.paddingLeft =
							root.getAttribute("data-drop-armed") === null ? "" : "calc(8px + 1px)";
					}
				};
				const disarm = () => {
					if (armTimer !== 0) {
						window.clearTimeout(armTimer);
						armTimer = 0;
					}
					if (root.getAttribute("data-drop-armed") !== null) root.removeAttribute("data-drop-armed");
					nudge();
				};
				const arm = () => {
					const fresh = root.getAttribute("data-drop-armed") === null;
					if (fresh) root.setAttribute("data-drop-armed", "1");
					nudge();
					if (armTimer !== 0) window.clearTimeout(armTimer);
					// Esc 取消拖拽在 Windows 上不保证有 dragend，只能靠这个兜底复位。
					// 4s：拖拽期间 dragover 约每 350ms 重发一次，正常拖拽远不会走到这里；
					// 只有指针静止在非投放区时才靠它复位，留长一点避免拖到一半又变回标题栏。
					armTimer = window.setTimeout(disarm, 4000);
				};
				// drop 之后等两帧再复位：同一帧里可能还有后续 dragenter 打进来，
				// 立刻复位会让它重新撞回标题栏带。
				const disarmAfterFrame = () => {
					if (settleFrame !== 0) window.cancelAnimationFrame(settleFrame);
					settleFrame = window.requestAnimationFrame(() => {
						settleFrame = window.requestAnimationFrame(disarm);
					});
				};
				const onDragStart = () => arm();
				const onDragEnter = () => arm();
				const onDragOver = () => arm();
				const onDrop = () => {
					clearAllDropMarks();
					disarmAfterFrame();
				};
				const onDragEnd = () => {
					disarm();
					clearAllDropMarks();
				};
				const onDragLeave = (event) => {
					if (event.relatedTarget === null) disarm();
				};
				const onWindowBlur = () => disarm();
				/* ⚠️ 0.2.3：官方在拖会话时盖一层「在侧边栏打开」的预览，并在 document 上听事件，
				   把我们的落点挡住、最后自己接手。这里在 **window 捕获阶段**（比 document 更早）
				   截下整段拖拽：官方连事件都收不到（预览不出现），再往我们的栏补发同坐标的合成
				   事件，让已有的 React 落点逻辑（边缘分栏 / 中间加标签）照原样跑。 */
				const synth = (type, paneEl, source) => {
					try {
						const echo = new DragEvent(type, {
							bubbles: true,
							cancelable: true,
							composed: true,
							clientX: source.clientX,
							clientY: source.clientY,
							dataTransfer: source.dataTransfer
						});
						Object.defineProperty(echo, "__dsvSynth", { value: true });
						paneEl.dispatchEvent(echo);
					} catch {
						/* 忽略 */
					}
				};
				const paneAt = (event) => {
					try {
						/* ⚠️ 0.3.0：宿主 DropZone（[data-drop-zone]，fixed、z-index 72、pointer-events:auto）会盖住半边屏，
						   document.elementFromPoint 只能拿到它 → closest(".dsv-pane") 落空 → 合成事件一条都发不出去
						   （悬停没预览、松手没动作）。elementsFromPoint 从顶往下找，跳过 DropZone 自己，再找它下面的栏。 */
						const stack = typeof document.elementsFromPoint === "function"
							? document.elementsFromPoint(event.clientX, event.clientY)
							: [document.elementFromPoint(event.clientX, event.clientY)];
						for (const el of stack) {
							if (!(el instanceof Element)) continue;
							if (el.closest("[data-drop-zone]") !== null) continue;
							const pane = el.closest(".dsv-pane[data-pane-id]");
							if (pane !== null) return pane;
						}
						return null;
					} catch {
						return null;
					}
				};
				/* [diag-overlay] 抓「官方那层预览」的现行：拖拽经过时，找出页面上
				   带虚线描边、且尺寸够大的元素，把它的 class / data 属性 / 文本打出来。
				   一次拖拽只打一次，避免刷屏。 */
				let overlayProbed = false;
				const probeOverlay = () => {
					if (overlayProbed === true) return;
					try {
						const hits = [];
						for (const el of document.body.querySelectorAll("*")) {
							const cs = getComputedStyle(el);
							const dashed = cs.outlineStyle === "dashed" || cs.borderStyle.indexOf("dashed") >= 0;
							if (dashed === false) continue;
							const rect = el.getBoundingClientRect();
							if (rect.width < 300 || rect.height < 200) continue;
							const attrs = [];
							for (const attr of el.attributes) {
								if (attr.name.indexOf("data-") === 0 || attr.name === "class" || attr.name === "id") attrs.push(attr.name + "=" + String(attr.value).slice(0, 120));
							}
							hits.push({ tag: el.tagName, attrs: attrs.slice(0, 8), text: String(el.innerText ?? "").slice(0, 40) });
							if (hits.length >= 3) break;
						}
						if (hits.length > 0) {
							overlayProbed = true;
							/* 宿主 0.2.3 的会话拖放区（SessionDropZone，position:fixed / z-index:72）
							   在 dragenter 就把「在侧边栏打开」卡片挂出来，盖住我们的落点提示。
							   我们接管这次拖拽时直接把它藏掉；dragend 之后宿主自己会卸掉。 */

							if (window.__dsvDiagOn === true) console.warn("[split-view:diag] overlay " + JSON.stringify(hits).slice(0, 1200));
						}
					} catch {
						/* 忽略 */
					}
				};				/* 府主 0.2.3 的会话拖放区（SessionDropZone）是 React 每帧重画出来的，
				   藏一次不够 —— 每次 dragover 都要再藏一次。同时把我们自己的拖拽视觉
				   （分隔符高亮/加宽、栏的落点描边）在拖拽结束时清干净，避免"分隔符一直是
				   高亮而且很宽"这种残留。 */
				const hideHostZone = () => {
					try {
						/* 0.2.3 宿主 DropZone 是 CSS Modules 哈希类名 fLOeka_；0.3.0 换成公共原语 DropZone，
						   稳定标识是 data-drop-zone 属性（类名仍是哈希，旧选择器全落空 → 虚线卡片又冒出来）。 */
						for (const node of document.querySelectorAll("[class*=fLOeka_], .fLOeka_zone, [data-drop-zone]")) {
							if (node.style.display !== "none") node.style.display = "none";
						}
					} catch {
						/* 忽略 */
					}
				};
				const clearDragVisuals = () => {
					try {
						for (const node of document.querySelectorAll(".dsv-divider, .dsv-pane")) {
							try {
								node.dispatchEvent(new DragEvent("dragleave", { bubbles: true, cancelable: true }));
							} catch {
								/* 忽略 */
							}
							node.removeAttribute("data-drop");
							node.removeAttribute("data-drop-target");
							node.removeAttribute("data-drop-side");
							node.style.removeProperty("--dsv-drop-w");
						}
						const root = document.querySelector(".dsv-root");
						if (root !== null) root.removeAttribute("data-drop-armed");
					} catch {
						/* 忽略 */
					}
				};				const onWinOver = (event) => {
					if (drag.sessionId === null || event.__dsvSynth === true) return;
					/* ⚠️ 只要是我们认出的会话拖拽，就**整窗**拦下：用户在"还没进入栏里"
					   那一段（侧栏边缘、栏间空隙）时官方也会挂上它那层蒙版 —— 只拦栏内
					   不够。这里先无条件 preventDefault + stopPropagation，官方收不到
					   事件自然不会武装；指针在栏上时再补发合成事件给我们的落点逻辑。 */
					/* ⚠️ 探针很重：要全量扫 DOM 并逐个算 computedStyle。它只能在显式打开
					   诊断时跑（Console 里 window.__dsvDiagOn = true），否则第一次拖拽会明显卡顿
					   ——「刚开始拖像卡死」就是这个原因。隐藏官方那层已经由 CSS 负责，不需要它。 */
					if (typeof window !== "undefined" && window.__dsvDiagOn === true) probeOverlay();
					hideHostZone();
					event.preventDefault();
					event.stopPropagation();
					const paneEl = paneAt(event);
					if (paneEl === null) return;
					synth("dragover", paneEl, event);
				};
				const onWinDrop = (event) => {
					if (drag.sessionId === null || event.__dsvSynth === true) return;
					event.preventDefault();
					event.stopPropagation();
					const paneEl = paneAt(event);
					if (paneEl === null) {
						clearDragVisuals();
						return;
					}
					synth("drop", paneEl, event);
					clearDragVisuals();
				};				/* 官方那层是 React 在 dragstart 那一刻就挂出来的，靠 JS 每帧去藏总要慢一帧
				   （用户看到"闪一下"）。改成一条**在渲染前就生效**的 CSS：只要我们还处在
				   会话拖拽中（<html data-dsv-session-drag="1">），宿主 SessioDropZone 一律不显示。
				   类名是宿主构建哈希（fLOeka），换了版本会失效 —— 失效时只是退回"闪一下"，
				   不会变坏。 */
				const ensureDragHideStyle = () => {
					if (hostPurged === true) return;
					try {
						if (document.getElementById("dsv-drag-hide") !== null) return;
						const style = document.createElement("style");
						style.id = "dsv-drag-hide";
						style.textContent = 'html[data-dsv-session-drag="1"] [class*="fLOeka_"],html[data-dsv-session-drag="1"] .fLOeka_zone,html[data-dsv-session-drag="1"] [data-drop-zone]{display:none!important}';
						document.head.appendChild(style);
					} catch {
						/* 忽略 */
					}
				};
				const markSessionDrag = (on) => {
					try {
						if (on === true) document.documentElement.setAttribute("data-dsv-session-drag", "1");
						else document.documentElement.removeAttribute("data-dsv-session-drag");
					} catch {
						/* 忽略 */
					}
				};				/* 我们补发的合成事件是给 React 的（React 在 #root 上监听）。它冒泡到 body
				   之后还会继续上传给宿主的 document 级监听器 —— 宿主收到就闪一下它那层
				   蒙版，这就是「进入显示区时突然闪一下」。在 body 的**冒泡阶段**（React 已
				   处理完、document 还没收到）把它截住。 */
				const guardSynth = (event) => {
					if (event.__dsvSynth === true) event.stopPropagation();
				};
				document.body.addEventListener("dragover", guardSynth, false);
				document.body.addEventListener("drop", guardSynth, false);				ensureDragHideStyle();
				/* 挂载时先清一次：上一次拖拽留下的分隔符高亮/加宽不会自己消失。 */
				hideHostZone();
				clearDragVisuals();
				document.addEventListener("dragstart", onDragStart, true);
				document.addEventListener("dragenter", onDragEnter, true);
				document.addEventListener("dragover", onDragOver, true);
				document.addEventListener("drop", onDrop, true);
				document.addEventListener("dragend", onDragEnd, true);
				document.addEventListener("dragleave", onDragLeave, true);
				window.addEventListener("blur", onWindowBlur);
				return () => {
					document.removeEventListener("dragstart", onDragStart, true);
					document.removeEventListener("dragenter", onDragEnter, true);
					document.removeEventListener("dragover", onDragOver, true);
					document.removeEventListener("drop", onDrop, true);
					document.removeEventListener("dragend", onDragEnd, true);
					document.removeEventListener("dragleave", onDragLeave, true);
					window.removeEventListener("blur", onWindowBlur);
					if (settleFrame !== 0) window.cancelAnimationFrame(settleFrame);
					disarm();
				};
			}, []);

			// Narrow layout switches from side-by-side to stacked.
			react.useEffect(() => {
				const node = rootRef.current;
				if (node === null || typeof ResizeObserver === "undefined") return;
				const observer = new ResizeObserver((entries) => {
					const width = entries[0]?.contentRect?.width ?? node.getBoundingClientRect().width;
					/* 用窗口内宽而不是工作区宽度：工作区宽度会随栏数变化，
					   以前把某一栏拖窄会让整体宽度变小 → 误判成竖排。 */
					const viewport = window.innerWidth;
					const basis = viewport > 0 ? viewport : width;
					setNarrow(basis > 0 && basis < STACK_BREAKPOINT_PX);
				});
				observer.observe(node);
				return () => observer.disconnect();
			}, []);

			const actions = react.useMemo(
				() => ({
					setHover: setHoverDrop,
					/* 拖标签也要进入“拖拽中”状态：标签条空白区平时是系统标题栏带（可拖窗口），
					   只有拖拽期间切成 no-drag 才能接住投放。 */
					tabDragStart: (paneId, tabId) => {
						drag.sessionId = null;
						drag.tab = { paneId, tabId };
						setDragging(true);
					},
					tabDragEnd: () => {
						drag.tab = null;
						setDragging(false);
						setHoverDrop(null);
					},
					/* 同栏内拖动标签：按插入位把标签挪到新位置（不新建栏、不换栏）。 */
					reorderTab: (paneId, tabId, index) => {
						drag.tab = null;
						drag.sessionId = null;
						setDragging(false);
						setHoverDrop(null);
						apply((prev) => reorderTab(prev, paneId, tabId, index));
					},
					focusPane: (paneId) => apply((prev) => (prev.focusPaneId === paneId ? prev : { ...prev, focusPaneId: paneId })),
					activateTab: (paneId, tabId) =>
						apply((prev) => ({
							...prev,
							focusPaneId: paneId,
							panes: prev.panes.map((pane) => (pane.id === paneId ? { ...pane, activeTabId: tabId } : pane))
						})),
					/* 关最后一个标签（唯一栏）时不能留 sessionId=null 的空白标签 ——
					   宿主会把焦点会话的内容渲染进空白标签，看起来是旧内容残留。
					   改为：走宿主新建会话流程，拿到新 id 后替换这个标签。
					   注意顺序：先 apply 一个占位（避免空白标签闪现），
					   但占位本身也会残留 —— 所以干脆不 apply，
					   直接触发新建；新会话到达后 replaceTab 换掉当前标签。 */
					closeTab: (paneId, tabId) => {
						const current = stateRef.current;
						const pane = current.panes.find((item) => item.id === paneId);
						const tab = pane?.tabs.find((item) => item.id === tabId);
						const isOnlyLastTab = current.panes.length === 1 && pane !== void 0 && pane.tabs.length === 1;
						if (isOnlyLastTab === true && tab !== void 0 && tab.locked !== true) {
							/* 最后一步再确认宿主可用，否则退回原来的空白标签行为。 */
							const workspace = resolveWorkspaceService();
							if (workspace !== void 0 && typeof workspace.startSession === "function") {
								pendingReplace.on = true;
								try {
									const result = workspace.startSession(void 0, {});
									if (result !== null && typeof result === "object" && typeof result.then === "function") {
										result.then(null, (error) => {
											console.warn("[split-view] last-tab new session rejected:", error);
											pendingReplace.on = false;
											apply((prev) => closeTab(prev, paneId, tabId));
										});
									}
									return;
								} catch (error) {
									pendingReplace.on = false;
									console.warn("[split-view] last-tab new session threw:", error);
								}
							}
						}
						apply((prev) => closeTab(prev, paneId, tabId));
					},
					toggleLock: (paneId, tabId) => apply((prev) => toggleLockTab(prev, paneId, tabId)),
					splitPane: (paneId) =>
						apply((prev) => {
							const index = prev.panes.findIndex((pane) => pane.id === paneId);
							/* 拆 paneId 自己，新栏放它右边。 */
							return index < 0 ? prev : insertPane(prev, index + 1, null, paneId);
						}),
					closePane: (paneId) => apply((prev) => closePane(prev, paneId)),
					openSettings: () => panelSelect(PANEL_ID),
					/* Deliberate exit: go through the helper so `selfSelect` is raised and
					   the panel hook lets the native switch through. */
					/* 「回到原生单栏」= 关掉插件（隐藏 WorkspaceRoot 即可） */
					exitToSingle: () => {
						prefs.update({ enabled: false });
						panelSelect(NATIVE_PANEL);
					},
					addBlankTab: (paneId) => apply((prev) => addBlankTab(prev, paneId)),
					/* 标签条上的「+」不能开一个 sessionId=null 的空白标签：那种标签
					   没有会话绑定，宿主的 conversation.content 会把**当前焦点会话**
					   的内容渲染进来（看得见内容、但没有输入框），2026-11-07 用户实测。
					   改成走宿主的「新建会话」流程（侧栏那个入口走的就是它：
					   uiWorkspace.startSession → … → layout.selectPanel(null)），
					   新会话的 id 由 installCreateHook 捕获、再由 selectPanel 钩子
					   foldNewSession 开成新标签 —— 与侧栏新建完全同一条路径。 */
					newTab: (paneId) => {
						/* 这一栏的「新建会话」应该落在该栏当前标签所属的工作区。
						   只有判不出来时才退回旧行为（交给宿主按当前/最近工作区决定）。
						   过滤空白标签时用同一个目标工作区：别的工作区的空白
						   不能当成这一栏的新会话。 */
						const state = window.__dsvState ?? readState();
						const pane = state.panes.find((candidate) => candidate.id === paneId);
						const activeTab = pane === void 0 ? void 0 : (pane.tabs.find((tab) => tab.id === pane.activeTabId) ?? pane.tabs[0]);
						const target = activeTab !== void 0 ? tabWorkspaceId(activeTab) : null;
						/* 每栏最多一个新会话（按工作区各算一个）：已有同工作区空白标签就直接激活。 */
						const existing = blankTabInPane(paneId, target);
						if (existing !== null) {
							apply((prev) => ({
								...prev,
								focusPaneId: paneId,
								panes: prev.panes.map((pane) => (pane.id === paneId ? { ...pane, activeTabId: existing.id } : pane))
							}));
							return;
						}
						apply((prev) => ({ ...prev, focusPaneId: paneId }));
						const workspace = resolveWorkspaceService();
						if (workspace !== void 0 && typeof workspace.startSession === "function") {
							try {
								const result = target === null ? workspace.startSession(void 0, {}) : workspace.startSession(target, {});
								if (result !== null && typeof result === "object" && typeof result.then === "function") {
									result.then(null, (error) => {
										console.warn("[split-view] startSession rejected, falling back to a blank tab:", error);
										apply((prev) => addBlankTab(prev, paneId));
									});
								}
								return;
							} catch (error) {
								console.warn("[split-view] startSession threw, falling back to a blank tab:", error);
							}
						}
						apply((prev) => addBlankTab(prev, paneId));
					},
					dropOnPane: (paneId, side) => {
						// Capture before apply(): the state updater runs later, by which
						// time the drag bookkeeping has already been cleared.
						const sessionId = drag.sessionId;
						const tab = drag.tab;
						drag.sessionId = null;
						drag.tab = null;
						setDragging(false);
						if (tab !== null) {
							/* A tab dragged onto a pane's left/right edge becomes its own
							   pane on that side; dropped anywhere else it just joins. */
							apply((prev) => dropTab(prev, tab.paneId, tab.tabId, paneId, side));
						} else if (sessionId !== null && (side === "left" || side === "right")) {
							apply((prev) => {
								const index = prev.panes.findIndex((pane) => pane.id === paneId);
								if (index < 0) return prev;
								if (findSession(prev, sessionId) !== void 0) return prev;
								/* 左右都是在拆**目标栏自己**（paneId），不是拆它的邻居。 */
								return insertPane(prev, side === "left" ? index : index + 1, sessionId, paneId);
							});
						} else if (sessionId !== null) {
							apply((prev) => openSession(prev, sessionId, "tab", paneId));
						}
					},
					dropOnDivider: (index) => {
						const sessionId = drag.sessionId;
						const tab = drag.tab;
						if (tab !== null) {
							apply((prev) => {
								const from = prev.panes.find((pane) => pane.id === tab.paneId);
								const moved = from?.tabs.find((candidate) => candidate.id === tab.tabId);
								if (moved === void 0) return prev;
								const without = prev.panes.map((pane) =>
									pane.id === tab.paneId
										? { ...pane, tabs: pane.tabs.filter((candidate) => candidate.id !== tab.tabId), activeTabId: pane.activeTabId === tab.tabId ? null : pane.activeTabId }
										: pane
								);
								/* 源栏被拖空了 → 先把它的宽度交给邻居，再插新栏；直接 filter 会丢权重。 */
								const goneSource = without.some((pane) => pane.tabs.length === 0);
								const base = goneSource
									? removePaneGivingWeight(
											prev.panes.map((pane) =>
												pane.id === tab.paneId
													? { ...pane, tabs: pane.tabs.filter((candidate) => candidate.id !== tab.tabId) }
													: pane
											),
											tab.paneId
										)
									: normaliseWeights(without);
								const at = Math.min(index, base.length);
								const split = insertPaneWithTab(base, at, moved);
								return { panes: split.panes, focusPaneId: split.pane.id };
							});
						} else if (sessionId !== null) {
							apply((prev) => {
								const existing = findSession(prev, sessionId);
								if (existing !== void 0) return prev;
								return insertPane(prev, index, sessionId);
							});
						}
						drag.sessionId = null;
						drag.tab = null;
						setDragging(false);
					},
					/* index = 分隔线左边那一栏；startLeft/pairWeight 是按下时的快照，
					   ratio 是鼠标相对起点的总位移占比。目标权重 = startLeft + ratio，
					   所以分隔线永远跟着鼠标走（旧实现把总位移当增量累加，会越跑越远）。 */
					dividerDrag: (index, startLeft, pairWeight, ratio, spanPx) =>
						apply((prev) => {
							const left = prev.panes[index];
							const right = prev.panes[index + 1];
							if (left === void 0 || right === void 0) return prev;
							const pair = pairWeight > 0 ? pairWeight : left.weight + right.weight;
							/* 权重下限之外再按像素卡一道：保证两侧都不窄于 MIN_PANE_PX。 */
							let minW = MIN_WEIGHT;
							let maxW = pair - MIN_WEIGHT;
							if (typeof spanPx === "number" && spanPx > 0) {
								const pxFloor = MIN_PANE_PX / spanPx;
								if (pxFloor * 2 < pair) {
									minW = Math.max(minW, pxFloor);
									maxW = Math.min(maxW, pair - pxFloor);
								}
							}
							if (minW > maxW) { minW = pair / 2; maxW = pair / 2; }
							const nextLeft = Math.min(maxW, Math.max(minW, startLeft + ratio * pair));
							const panes = prev.panes.map((pane, position) => {
								if (position === index) return { ...pane, weight: nextLeft };
								if (position === index + 1) return { ...pane, weight: pair - nextLeft };
								return pane;
							});
							return { ...prev, panes };
						})
				}),
				[apply]
			);

			const children = [];
			state.panes.forEach((pane, index) => {
				if (index > 0) {
					children.push(
						h(Divider, {
							key: `divider-${pane.id}`,
							index,
							narrow,
							dragging,
							// 拖动要“绝对定位”：按下时记住左栏权重与两栏合计，
							// 之后每次 pointermove 都按「起点 + 总位移」算目标权重。
							// 以前是把「离起点的总位移」当增量反复加到当前权重上，
							// 每移动一次就把整段位移再叠一遍 —— 分隔线越跑越远，不跟手。
							startLeft: state.panes[index - 1]?.weight ?? 1,
							pairWeight: pane.weight + (state.panes[index - 1]?.weight ?? 0),
							preview: hover !== null && hover.kind === "divider" && hover.index === index,
							onHover: actions.setHover,
							onDropAt: actions.dropOnDivider,
							onResize: actions.dividerDrag
						})
					);
				}
				children.push(
					h(PaneMemo, {
						key: pane.id,
						pane,
						focused: state.focusPaneId === pane.id,
						isLast: index === state.panes.length - 1,
						paneCount: state.panes.length,
						rowMap,
						sessions,
						renderFactorySlot,
						SessionProvider,
						renderSlot,
						actions,
						dragging,
						hover: hover !== null && hover.paneId === pane.id ? hover : null,
						narrow,
						/* 状态版本号：让 React.memo 知道「会话状态变了」，
						   否则 props 全等会跳过渲染，标签圆点不更新。 */
						statusTick,
						/* 视图条配置一次性打包传入：Pane 内部据此决定
						   要不要覆盖宿主 views、以及把切换条画在顶部还是底部。
						   placement=off 时 enabled=false，Pane 完全走宿主原路。 */
						viewBar: {
							enabled: prefsSnapshot.viewBarPlacement !== "off",
							placement: prefsSnapshot.viewBarPlacement,
							hostBar: prefsSnapshot.hostBar !== false,
							state: prefsSnapshot
						}
					})
				);
			});

			return h(
				"div",
				{ className: "dsv-root", ref: rootRef, "data-narrow": narrow ? "1" : "0", "data-shell": DESKTOP_SHELL ? "desktop" : "web", "data-dragging": dragging === true ? "1" : "0", style: { "--dsv-caption-inset": `${captionInset}px`, "--dsv-host-offset": `${hostOffset}px`, "--dsv-head-h": "45px", "--dsv-line": lineColorHex(prefsSnapshot.lineColor), "--dsv-line-soft": withAlpha(lineColorHex(prefsSnapshot.lineColor), lineAlpha(prefsSnapshot.lineOpacity)), "--dsv-line-w": `${lineWidthPx(prefsSnapshot.lineWidth)}px` } },
				h("div", { className: "dsv-panes", "data-narrow": narrow ? "1" : "0" }, children),
				/* viewBar 配置就地构造（Pane 那份是内联在它自己的 props 里，

				   这个作用域没有同名变量 —— 直接引用会 "viewBar is not defined"）。 */

				h(StatusBar, {

					state,

					sessions,

					viewBar: {

						enabled: prefsSnapshot.viewBarPlacement !== "off",

						placement: prefsSnapshot.viewBarPlacement,

						state: prefsSnapshot

					}

				}),
				/* 感应带必须在 DOM 末尾：app-region 的区域归属按绘制顺序覆盖，放前面会被标签条的 drag 盖掉。 */
				h("div", { className: "dsv-dropband", "aria-hidden": "true" })
			);
		}

		/**
		 * A resize handle that doubles as "drop here to split into a new pane".
		 */
		function Divider(props) {
			const { index, narrow, dragging, preview, onDropAt, onResize, onHover, startLeft, pairWeight } = props;
			const [active, setActive] = react.useState(false);
			/* 拖动标签时的「落区」高亮只给鼠标真正指着的那一条分割线。
			   2026-11-10 用户反馈：以前用 dragging 直接点亮全部 split 线，拖标签时所有栏间线一起亮，
			   看着像整排都被选中。改成由 onDragOver / onDragLeave 自己维护。 */
			const [dropHover, setDropHover] = react.useState(false);
			const ref = react.useRef(null);

			const onPointerDown = react.useCallback(
				(event) => {
					event.preventDefault();
					const node = ref.current;
					const root = node?.parentElement ?? null;
					if (node === null || root === null) return;
					setActive(true);
					const rootRect = root.getBoundingClientRect();
					const startX = event.clientX;
					const startY = event.clientY;
					const move = (moveEvent) => {
						const span = narrow ? rootRect.height : rootRect.width;
						if (span <= 0) return;
						const delta = narrow ? moveEvent.clientY - startY : moveEvent.clientX - startX;
						// 传“绝对目标”：起点权重 + 本次总位移占比。不是增量。
						onResize(index - 1, startLeft, pairWeight, delta / span, span);
					};
					const up = () => {
						setActive(false);
						window.removeEventListener("pointermove", move);
						window.removeEventListener("pointerup", up);
					};
					window.addEventListener("pointermove", move);
					window.addEventListener("pointerup", up);
				},
				[index, narrow, onResize, startLeft, pairWeight]
			);

			return h("div", {
				className: "dsv-divider",
				ref,
				"data-dragging": active ? "1" : "0",
				"data-drop": dropHover ? "1" : "0",
				"data-preview": preview ? "1" : "0",
				role: "separator",
				"aria-orientation": narrow ? "horizontal" : "vertical",
				onPointerDown,
				onDragOver: (event) => {
					if (!dragging) return;
					event.preventDefault();
					event.stopPropagation();
					if (dropHover !== true) setDropHover(true);
					onHover?.({ index, kind: "divider" });
				},
				onDragLeave: () => {
					if (dropHover === true) setDropHover(false);
					onHover?.(null);
				},
				onDrop: (event) => {
					event.preventDefault();
					event.stopPropagation();
					if (dropHover === true) setDropHover(false);
					onHover?.(null);
					onDropAt(index);
				}
			});
		}

		/** React's useState without pulling it out of the require shim twice. */

		/**
		 * The sidebar row icon: two panes.
		 */
		function PanelIcon() {
			return h(
				"svg",
				{ width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" },
				h("rect", { x: 1.5, y: 2.5, width: 13, height: 11, rx: 2, stroke: "currentColor", strokeWidth: 1.3 }),
				h("line", { x1: 8, y1: 2.5, x2: 8, y2: 13.5, stroke: "currentColor", strokeWidth: 1.3 })
			);
		}
		//#endregion

		//#region plugin
		function isWorkspaceActive() {
			try {
				return SERVICES.layout?.panelInfo?.getSnapshot()?.activePanelId === PANEL_ID;
			} catch {
				return false;
			}
		}

		/**
		 * Original descriptors of the host methods this plugin wraps.
		 *
		 * Both wrapped methods are called by the host itself — `openSession` by the
		 * sidebar when a session row is clicked, `selectPanel` by the workspace view
		 * when it reveals a session — so the wrapper has to be removable without a
		 * trace. A restore path that deletes the property instead of putting the
		 * original back leaves the running app unable to switch sessions at all
		 * ("clicking a session does nothing"), and because the client hot reloads on
		 * every file change that damage outlives the plugin. The stash therefore
		 * lives on globalThis, keyed by service and method, so a later load can put
		 * back a method an older revision removed.
		 */
		const HOOK_STASH = (globalThis.__dshSplitViewHooks ??= Object.create(null));

		/**
		 * Wrap one host method and return an undo that restores the exact original
		 * descriptor. Returns null when the method is not there yet, so callers can
		 * retry once the service has resolved.
		 *
		 * @param options - service, method name and the wrapper body.
		 * @returns undo function, or null when nothing was hooked.
		 */
		function installMethodHook(options) {
			const { service: target, name, wrap } = options;
			if (target === void 0 || target === null) return null;
			const proto = Object.getPrototypeOf(target);
			let holder = target;
			let own = Object.getOwnPropertyDescriptor(target, name);
			if (own === void 0) {
				holder = proto;
				own = proto === null ? void 0 : Object.getOwnPropertyDescriptor(proto, name);
			}
			const key = `${target.constructor?.name ?? "service"}.${name}`;
			if (own === void 0) {
				const stashed = HOOK_STASH[key];
				if (stashed === void 0) return null;
				try {
					Object.defineProperty(holder, name, stashed);
				} catch {
					return null;
				}
				own = stashed;
			}
			if (typeof own.value !== "function") return null;
			let base = own.value;
			let original = own;
			if (base.__dshSplitViewWrapped === true && typeof base.__dshSplitViewBase === "function") {
				base = base.__dshSplitViewBase;
				original = { ...own, value: base };
			}
			HOOK_STASH[key] = original;
			const patched = function (...args) {
				return wrap(base, this, args);
			};
			patched.__dshSplitViewWrapped = true;
			patched.__dshSplitViewBase = base;
			try {
				Object.defineProperty(holder, name, {
					value: patched,
					writable: true,
					configurable: true,
					enumerable: own.enumerable
				});
			} catch (error) {
				console.warn(`[split-view] could not hook ${name}:`, error);
				return null;
			}
			return () => {
				if (holder[name] !== patched) return;
				try {
					Object.defineProperty(holder, name, original);
				} catch {
					/* leave the wrapper in place rather than breaking the host */
				}
			};
		}

		/**
		 * Route "open this session" into the workspace instead of the native panel.
		 * The host funnels every session click through `uiWorkspace.openSession`, so
		 * patching it once catches clicks, keyboard navigation and programmatic opens.
		 * The service may still be resolving when apply() runs, so this retries.
		 */
		function installOpenSessionHook(ctx) {
			return ctx.effect(() => {
				let disposed = false;
				let timer = null;
				let restore = null;

				const tryInstall = () => {
					if (disposed || restore !== null) return;
					const workspace = resolveWorkspaceService();
					if (workspace === void 0) {
						timer = setTimeout(tryInstall, 150);
						return;
					}
					restore = installMethodHook({
						service: workspace,
						name: "openSession",
						wrap: (base, self, args) => {
							const id = args[0];
							// With the workspace switched on, every session open belongs
							// to it — including opens that arrive while the settings page
							// or the native panel is showing, which used to fall through
							// to the host.
							if (prefs.state.enabled === true && typeof id === "string" && bridge.routing !== true) {
								requestOpen(id, () => base.apply(self, args));
								return void 0;
							}
							return base.apply(self, args);
						}
					});
					// A method the host removed in an earlier revision is restored from
					// the stash above; when it is genuinely absent, retry for a while so
					// a late-defined service still gets hooked.
					if (restore === null) timer = setTimeout(tryInstall, 300);
				};

				tryInstall();

				return () => {
					disposed = true;
					if (timer !== null) clearTimeout(timer);
					restore?.();
				};
			});
		}

		/**
		 * Capture the id of a session the host creates, before it switches panels.
		 *
		 * `createNamed` receives the id as a plain string; `createInWorkspace`
		 * hands back a thenable whose payload carries `sessionId` (or `id`). Both
		 * keep their original return value so the host flow is untouched.
		 */
		function installCreateHook(ctx) {
			return ctx.effect(() => {
				let disposed = false;
				let timer = null;
				let tries = 0;
				const undos = [];

				const capture = (value) => {
					if (typeof value === "string") {
						rememberNewSession(value);
						return value;
					}
					if (value !== null && typeof value === "object") {
						if (typeof value.then === "function") {
							Promise.resolve(value).then(
								(settled) => capture(settled),
								() => void 0
							);
						} else {
							rememberNewSession(value.sessionId ?? value.id);
						}
					}
					return value;
				};

				/* 哪些方法的第一个参数是「新会话 id」、哪个是「目标工作区」：
				   · createNamed / replaceMain：会话 id
				   · sessions.create：请求对象，带 workspaceId / cwd（新会话的归属）
				   · createInWorkspace：工作区对象
				   · connectWorkspace / startSession：第一个参数是 workspaceId，绝不能当会话 id 记，
				     否则 pendingNew.id 会被写成工作区 id，foldNewSession 会去开一个不存在的会话。 */
				const captureArgs = (name, args) => {
					const [first] = args;
					if (name === "startSession") {
						/* 与宿主 initializeDraft 同一判据：带 prompt / replace 草稿的新会话
						   即使列表里仍是 blank=true，也绝不能并进别的空白标签，否则草稿被晾在
						   一个没有标签的会话里。 */
						const options = args[1];
						const draft = options !== undefined && options !== null && typeof options === "object"
							&& (options.prompt !== undefined
								|| (options.whenDraftExists ?? (options.clearPreviousDraft === true ? "replace" : "keep")) === "replace");
						pendingNew.hasDraft = draft === true;
						rememberNewWorkspace(typeof first === "string" && first !== "" ? first : hostTargetWorkspaceId());
						return;
					}
					if (name === "connectWorkspace") {
						pendingNew.hasDraft = false;
						rememberNewWorkspace(typeof first === "string" && first !== "" ? first : hostTargetWorkspaceId());
						return;
					}
					if (name === "createInWorkspace") {
						if (first !== null && typeof first === "object" && typeof first.workspaceId === "string") rememberNewWorkspace(first.workspaceId);
						return;
					}
					if (name === "create") {
						if (first !== null && typeof first === "object") {
							/* 新会话的归属必须在 create 发生的同一拍记下来：
							   列表里的 placeholder 没有 cwd，工作区快照也可能晚一拍。 */
							const workspaceId = first.workspaceId ?? workspaceIdOfPath(first.cwd);
							if (typeof workspaceId === "string" && workspaceId !== "") rememberNewWorkspace(workspaceId);
							/* 复用已有空白时，请求里直接带着会话 id。 */
							rememberNewSession(first.sessionId ?? first.id);
						}
						return;
					}
					if (typeof first === "string") rememberNewSession(first);
					else if (first !== null && typeof first === "object") rememberNewSession(first.sessionId ?? first.id);
				};

				const hookInto = (service, name, undos, counter) => {
					const undo = installMethodHook({
						service,
						name,
						wrap: (base, self, args) => {
							/* 插件自己同步主会话触发的 replaceMain(openMainCompat) 不是「新建会话」，别记进 pendingNew。 */
							if (bridge.mainSync === true) return base.apply(self, args);
							captureArgs(name, args);
							return capture(base.apply(self, args));
						}
					});
					if (undo === null) counter.missing += 1;
					else undos.push(undo);
				};

				const tryInstall = () => {
					if (disposed) return;
					const workspace = resolveWorkspaceService();
					const sessions = resolveSessions();
					if (workspace === void 0) {
						timer = setTimeout(tryInstall, 150);
						return;
					}
					const counter = { missing: 0 };
					/* 0.2.3 把建会话入口换成了 connectWorkspace / startSession（createNamed、
					   createInWorkspace、replaceMain 三个都删了）。名字一起挂上：哪一代有就钩哪一代。
					   connectWorkspace 返回 Promise<SessionId>，capture() 会解 thenable 拿到 id。 */
					for (const name of ["createNamed", "createInWorkspace", "replaceMain", "connectWorkspace", "startSession"]) {
						hookInto(workspace, name, undos, counter);
					}
					if (sessions !== void 0) hookInto(sessions, "create", undos, counter);
					/* ⚠️ 以前是「缺一个就一直重试」，宿主删接口之后变成每 300ms 重试到天荒地老。
					   改成最多 20 次（约 6s）：够等宿主服务就绪，又不会常驻空转。 */
					if (counter.missing > 0 && tries < 20) {
						tries += 1;
						timer = setTimeout(tryInstall, 300);
					}
				};

				tryInstall();

				return () => {
					disposed = true;
					if (timer !== null) clearTimeout(timer);
					undos.forEach((undo) => undo());
				};
			});
		}

		/**
		 * Bring the workspace up as the main view once the panel is registered.
		 * The registration lands on the next slot reconciliation, so this retries
		 * briefly instead of racing it.
		 */
		function activateWorkspace(ctx) {
			return ctx.effect(() => {
				let disposed = false;
				let attempts = 0;
				let done = false;
				const tick = () => {
					if (disposed || done) return;
					// Only take over the main view when the user switched it on.
					if (prefs.state.enabled !== true) return;
					const layout = SERVICES.layout ?? service("layout");
					SERVICES.layout = layout;
					if (layout === void 0) {
						attempts += 1;
						if (attempts < 40) setTimeout(tick, 150);
						return;
					}
					try {
						/* 我们已是 `conversation` 本体（priority -1 影子），
						   所以「进工作区」= activePanelId 为 null，不需要切面板。
						   只有历史状态把它留在旧的 PANEL_ID 上时才复位。 */
						const current = layout.panelInfo?.getSnapshot?.()?.activePanelId ?? null;
						/* 启动即进工作区：设置页是临时页面，不该是启动落点。
						   panelInfo 会被恢复成上次的值，所以这里要复位。 */
						if (current === PANEL_ID) selectPanel(NATIVE_PANEL);
						/* 保险：activePanelId 指向 main 注册表里不存在的面板时，
						   main 槽会渲染成空 → 整页空白。这种情况必须复位到会话。 */
						if (current !== null && current !== void 0) {
							let exists = true;
							try {
								const slots = service("slots");
								const entries = slots?.entries?.("main") ?? [];
								exists = entries.some((entry) => entry.options !== void 0 && entry.options !== null && entry.options.key === current);
							} catch {
								exists = true;
							}
							if (exists === false) selectPanel(NATIVE_PANEL);
						}
						done = true;
						return;
					} catch {
						attempts += 1;
						if (attempts < 20) setTimeout(tick, 150);
					}
				};
				tick();
				/* panelInfo 的持久化恢复可能晚于首次 tick（实测启动会停在设置页），
				   所以过一会儿再复查一次：还在设置页就切回工作区。 */
				const recheck = setTimeout(() => {
					if (disposed || prefs.state.enabled !== true) return;
					try {
						const layout = SERVICES.layout ?? service("layout");
						if (layout === void 0) return;
						if ((layout.panelInfo?.getSnapshot?.()?.activePanelId ?? null) === PANEL_ID) selectPanel(NATIVE_PANEL);
					} catch {
						/* 忽略 */
					}
				}, 1800);
				return () => {
					disposed = true;
					clearTimeout(recheck);
				};
			});
		}

		/** 工作区（会话本体）。只在 activePanelId === null 时由宿主渲染。 */
		function WorkspaceRoot(props) {
			try {
				if (typeof window !== "undefined" && window.__dsvProps === undefined) window.__dsvProps = Object.keys(props);
			} catch {
				/* ignore */
			}
			// The host hands every slot entry a set of hook props (useSession*,
			// useWorkspaceAccess, …). The native header is one such entry, so the only
			// way to make it usable inside a pane is to hand it the same props.
			HOST_SLOT_PROPS = props;
			const p = usePrefs();
			/* 插件关掉时把主区还回宿主：这条条目只是 priority -1 的影子，
			   卸载不掉，但可以渲染空 —— 用户点「回到原生」后由
			   prefs.enabled=false 触发，此时 selectPanel(null) 已经生效，
			   宿主会渲染它自己的 conversation 条目（我们优先级低，被盖住）。
			   为了不挡住它，这里在关闭时返回 null 并主动退让。 */
			if (p.enabled !== true) return null;
			return h(WorkspaceBoundary, null, h(WorkspacePanel, props));
		}

		/** 设置页（真实面板 key=PANEL_ID）。宿主靠它给侧栏图标上选中态。 */
		function SettingsRoot(props) {
			try {
				HOST_SLOT_PROPS = props;
			} catch {
				/* ignore */
			}
			const p = usePrefs();
			return h(
				WorkspaceBoundary,
				null,
				h(SettingsPage, {
					onEnter: () => selectPanel(NATIVE_PANEL),
					onExit: () => {
						prefs.update({ enabled: false });
						selectPanel(NATIVE_PANEL);
					}
				})
			);
		}

		/**
		 * The sidebar row is rendered by the host and always calls
		 * layout.selectPanel(id), so wrap that to land on the settings page instead
		 * of jumping straight into the workspace. Our own selectPanel calls set
		 * `selfSelect` so they are not turned into a settings visit.
		 */
		function installPanelHook(ctx) {
			return ctx.effect(() => {
				let disposed = false;
				let restore = null;
				let attempts = 0;

				const tryInstall = () => {
					if (disposed || restore !== null) return;
					const layout = service("layout");
					SERVICES.layout = layout;
					if (layout === void 0) {
						attempts += 1;
						if (attempts < 40) setTimeout(tryInstall, 150);
						return;
					}
					restore = installMethodHook({
						service: layout,
						name: "selectPanel",
						wrap: (base, self, args) => {
							const wanted = args[0];
							/* 侧栏「多栏视图」入口：宿主固定调 layout.selectPanel(我们的 id)。
							 * 我们已经是 conversation 本体，这个 id 在 main 注册表里不存在，
							 * 透传会抛 "no entry for key"。
							 * 也不能简单重定向到 selectPanel(null) —— 那本来就是当前值，
							 * 点了等于什么都没发生（用户实测「点不进去」）。
							 * 正确语义：这个入口 = 多栏视图自己的设置页，点一下打开、
							 * 再点一下回工作区，每次都有可见反馈。 */
							/* 侧栏入口：正常透传给宿主 —— 现在 main 里真的有 key=PANEL_ID
							   这条（设置页），宿主会把 activePanelId 设成它，
							   侧栏图标自动获得选中态（和其他插件一样）。
							   之前重定向成 selectPanel(null) 就是因为没有这条，
							   结果点了没反应、也没有高亮。 */
							if (wanted === PANEL_ID) {
								/* ⚠️ 这里**不要**自动启用插件。
								   用户实测：「开关关着的时候，从侧边栏一点多栏视图，进到插件里
								   就默认给我打开了，我还没点开关呢。」
								   进设置页 ≠ 启用：设置页是独立注册的表项（key=PANEL_ID），
								   enabled 为 false 时也能正常显示。 */
								return base.apply(self, args);
							}
							/* 新建会话 (and Ctrl+Alt+N, and the login flow) create a session and
							   then ask for the native panel. Follow along and the workspace is
							   replaced by the single-pane view; adopt the session instead. */
							/* 插件自己在同步主会话（openMainCompat → 宿主 replaceMain('reveal') → selectPanel(null)）：
							   只把「没在看全局面板」这件事落回面板本身，**不能**走 base —— base 会 navigation.abort()，
							   把正在进行的宿主导航（新建会话的 connectWorkspace 等）打断；更不能掉进下面的
							   foldNewSession —— 那是把「用户点了新建会话」当成新标签来收。 */
							if (wanted === NATIVE_PANEL && bridge.mainSync === true) {
								try {
									const layout = self ?? SERVICES.layout;
									const panelsFace = layout?.panels;
									if (panelsFace !== null && panelsFace !== void 0 && typeof panelsFace.selectPanel === "function") panelsFace.selectPanel(null);
								} catch {
									/* 忽略 */
								}
								return void 0;
							}
							if (wanted === NATIVE_PANEL && bridge.selfSelect !== true && prefs.state.enabled === true) {
								foldNewSession(0);
								return void 0;
							}
							return base.apply(self, args);
						}
					});
					/* ⚠️ 还要拦住 `layout.panels.selectPanel`：
					   宿主自己走的是 `ctx.layout.selectPanel`（上面拦了），
					   但任何直接读 `layout.panels` 的代码路径可以绕过它，
					   把 activePanelId 设成 `"split-view"` —— 而那个 key 在 main
					   注册表里已经不存在（我们改用 key="conversation" 影子了），
					   结果就是 main 槽渲染成空、整页空白（用户实测「点两下就空白」）。
					   这里把它也接到同一个判定上。 */
					try {
						const panelsFace = layout.panels;
						if (panelsFace !== null && panelsFace !== void 0 && typeof panelsFace.selectPanel === "function") {
							const basePanelsSelect = panelsFace.selectPanel;
							panelsFace.selectPanel = function (...args) {
								/* 同上：进设置页不自动启用。 */
								return basePanelsSelect.apply(this, args);
							};
							const previousRestore = restore;
							restore = () => {
								panelsFace.selectPanel = basePanelsSelect;
								if (typeof previousRestore === "function") previousRestore();
							};
						}
					} catch (error) {
						console.warn("[split-view] 无法包装 layout.panels.selectPanel:", error);
					}
					if (restore === null) {
						attempts += 1;
						if (attempts < 40) setTimeout(tryInstall, 150);
					}
				};

				tryInstall();
				return () => {
					disposed = true;
					restore?.();
				};
			});
		}

		function apply(ctx) {
			installStyles();
			syncSettingsFlag();
			SERVICES.ctx = ctx;
			/* 语言跟随宿主：DSH 设置里切中/英，本插件所有文案立刻跟着变（无需 reload）。 */
			ctx.effect(() => {
				I18N.ctx = ctx;
				syncLang();
				let off = null;
				try {
					const locale = ctx.get?.("locale");
					if (locale !== void 0 && locale !== null && typeof locale.subscribe === "function") {
						off = locale.subscribe(() => syncLang());
					}
				} catch {
					off = null;
				}
				return () => {
					if (typeof off === "function") off();
				};
			}, "dsh-split-view: follow host locale");
			/* 卸载时把写在 <html> 上的线条变量清掉（应用退出 / 插件重载）。 */
			ctx.effect(() => {
				applyLineVars();
				return () => clearAllDsvState();
			}, "dsh-split-view: line color vars");
			/* 侧栏样式的「存活心跳」。
			   插件被宿主插件管理禁用时，客户端模块不一定走卸载清理，标记会留在宿主会话行上
			   （用户实测：竖条还在）。这里每 700ms 给 <html> 打一次 data-dsv-alive，
			   并挂一个 1.6s 的定时器把它摘掉 —— 插件一停就没有代码续期，属性自然消失，
			   CSS 里 html:not([data-dsv-alive]) 那组规则随即把行样式还原成官方外观。
			   ⚠️ 不要用「工作区是否可见」判断插件死活：打开插件管理页时工作区本来就被切走，
			   那样会误清，实测把侧栏的整套渲染都清没了。 */
			ctx.effect(() => {
				let expire = 0;
				const beat = () => {
					/* 已判定禁用：不要再续期存活标记，否则 purge 摘掉后 700ms 又被打回来。 */
					if (hostPurged === true) return;
					try {
						document.documentElement.setAttribute("data-dsv-alive", "1");
						if (expire !== 0) window.clearTimeout(expire);
						expire = window.setTimeout(() => {
							try {
								document.documentElement.removeAttribute("data-dsv-alive");
							} catch {
								/* 忽略 */
							}
						}, 1600);
					} catch {
						/* 忽略 */
					}
				};
				beat();
				const interval = window.setInterval(beat, 700);
				return () => {
					window.clearInterval(interval);
					if (expire !== 0) window.clearTimeout(expire);
					try {
						document.documentElement.removeAttribute("data-dsv-alive");
					} catch {
						/* 忽略 */
					}
				};
			}, "dsh-split-view: sidebar styling heartbeat");

			/* 宿主插件管理里「禁用」→ 页面痕迹立刻自清（不等用户 Ctrl+R）。
			   0.2.3 实测：管理器禁用只停宿主入口，已经注入页面的客户端代码不卸载、也收不到通知。
			   唯一可靠的存活信号是**本插件自己的宿主半身**：lib/index.js 启用时注册
			   /dsh-multipane/status，禁用时随 ctx.effect 一起注销 —— 路由消失就说明被禁用了。
			   先确认它真的答过一次（everSeen）再认失败：没有 webServer 的环境永远不会有第一次成功，
			   也就永远不会误清正常使用中的界面。 */
			ctx.effect(() => {
				/* watch = 还活着、正常监听；purged = 已判定被禁用并清场，只等宿主半身回来。 */
				let phase = "watch";
				let everSeen = false;
				let misses = 0;
				let hits = 0;
				let stopped = false;
				let timer = 0;
				let graphTimer = 0;
				let lastStatus = null;
				try {
					globalThis.__dsvLastStatus = null;
				} catch {
					/* 忽略 */
				}
				const purge = () => {
					/* 先落闸，再清场：700ms 心跳和 prefs 订阅都可能在同一拍里抢着补样式/补标记。 */
					hostPurged = true;
					try {
						console.info("[split-view] host says disabled — purging page traces");
					} catch {
						/* 忽略 */
					}
					try {
						if (globalThis.__dsvHostWatchdog !== void 0) {
							window.clearInterval(globalThis.__dsvHostWatchdog);
							globalThis.__dsvHostWatchdog = void 0;
						}
					} catch {
						/* 忽略 */
					}
					/* 留一份"确实清过场"的取证：宿主 dispose 掉客户端上下文时，诊断心跳也停了，
					   没有这一条，事后只能看到最后一份"还没清"的快照。sendBeacon 不等待响应，
					   上下文正在拆也能发出去。 */
					try {
						const note = JSON.stringify({
							at: new Date().toISOString(),
							seq: -1,
							build: PLUGIN_VERSION,
							purged: true,
							source: "purge",
							href: location.href
						});
						if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
							navigator.sendBeacon("/dsh-multipane/diag", new Blob([note], { type: "application/json" }));
						} else {
							fetch("/dsh-multipane/diag", {
								method: "POST",
								headers: { "content-type": "application/json" },
								body: note,
								keepalive: true
							}).catch(() => {});
						}
					} catch {
						/* 忽略 */
					}
					/* 只删样式不够：main 槽的注册还在，宿主就会继续渲染插件的 React 树。
					   把内存里的 enabled 改成 false 并通知所有订阅者，让 ctx.effect 自己 dispose
					   掉 main / attachments 等槽位注册 —— 宿主随即恢复原生会话面板，React 树真正卸载。
					   不写 localStorage：这是"被宿主禁用"的一次性清场，不是用户的偏好。 */
					try {
						prefs.state = { ...prefs.state, enabled: false, showInSidebar: false };
						prefs.listeners.forEach((listener) => {
							try {
								listener();
							} catch {
								/* 某个订阅者坏了不影响其它 */
							}
						});
					} catch {
						/* 忽略 */
					}
					try {
						clearAllDsvState();
					} catch {
						/* 忽略 */
					}
					try {
						for (const node of document.querySelectorAll(".dsv-root")) node.style.display = "none";
						for (const id of [STYLE_ID, RAIL_STYLE_ID, "dsv-drag-hide"]) {
							const node = document.getElementById(id);
							if (node !== null) node.remove();
						}
						document.documentElement.removeAttribute("data-dsv-settings");
						document.documentElement.removeAttribute("data-dsv-session-drag");
						document.documentElement.removeAttribute("data-dsv-alive");
					} catch {
						/* 忽略 */
					}
				};
				/* 把清场函数挂到页面上：宿主 dispose 客户端上下文时，这个 ctx.effect 自己的心跳
				   也会被一起清掉；只有挂在 globalThis 上的定时器能活下来，看到禁用后调用它。 */
				try {
					globalThis.__dsvPurge = purge;
				} catch {
					/* 忽略 */
				}
				try {
					globalThis.__dsvRevive = () => {
						revive();
					};
				} catch {
					/* 忽略 */
				}
				/* 反向：被禁用后又重新启用时，尽量原地复活，别让用户看一段"裸渲染"再等重载。
				   清场时只是撤了槽位注册、没销毁这些 effect，所以把 enabled 改回 true 并通知订阅者，
				   main / attachments / 侧栏入口会自己重新注册，样式表也会重新装上。 */
				const revive = () => {
					if (stopped === true) return;
					hostPurged = false;
					try {
						prefs.state = { ...prefs.state, enabled: true, showInSidebar: true };
						prefs.listeners.forEach((listener) => {
							try {
								listener();
							} catch {
								/* 忽略 */
							}
						});
					} catch {
						/* 忽略 */
					}
					try {
						applyLineVars();
					} catch {
						/* 忽略 */
					}
					/* purge 时给旧根写过 style.display="none"；宿主重挂载如果复用同一个 DOM 节点，
					   这条内联样式会留着，插件看起来"完全没有工作"。复活时把它摘掉。 */
					try {
						for (const node of document.querySelectorAll(".dsv-root")) node.style.removeProperty("display");
					} catch {
						/* 忽略 */
					}
					phase = "watch";
					hits = 0;
					misses = 0;
				};
				/* 路由消失只能说明「可能被禁用了」：宿主在管理器里禁用时不一定会 dispose 插件，路由反而
				   一直健在（实测禁用后照样答 200），拿它单独判死会永远不动手。权威判据是宿主发给页面的
				   **插件清单**：每次加载首页宿主都把启用中的插件写进 __DSH_BOOT__，禁用后清单里就没有本插件。
				   所以这里重拉一次首页 HTML 做二次确认，清单里还有我们就不动手。 */
				let confirming = false;
				let graphSeenAlive = false;
				const confirmGone = () => {
					if (confirming === true || stopped === true || phase !== "watch") return;
					confirming = true;
					let request = null;
					try {
						request = fetch(`/?dsvProbe=${Date.now()}`, { cache: "no-store" });
					} catch {
						confirming = false;
						return;
					}
					if (request === null || typeof request.then !== "function") {
						confirming = false;
						return;
					}
					request
						.then((response) => (response.ok === true ? response.text() : ""))
						.then((text) => {
							confirming = false;
							if (stopped === true || phase !== "watch") return;
							if (typeof text !== "string" || text === "") return;
							const alive = text.indexOf("dsh-multipane") >= 0 || text.indexOf("dsh-split-view") >= 0;
							try {
								window.__dsvGraph = { alive: alive, at: Date.now(), length: text.length };
							} catch {
								/* 忽略 */
							}
							if (alive === true) {
								graphSeenAlive = true;
								misses = 0;
								return;
							}
							if (graphSeenAlive !== true) return;
							phase = "purged";
							purge();
						})
						.catch(() => {
							confirming = false;
						});
				};
				const probe = () => {
					if (stopped === true) return;
					let request = null;
					try {
						request = fetch(`${SELF_STATUS_URL}?probe=${Date.now()}`, { cache: "no-store" });
					} catch {
						request = null;
					}
					if (request === null || typeof request.then !== "function") return;
					request
						.then((response) => (response.ok === true ? response.json() : null))
						.then((data) => {
							lastStatus = data;
							try {
								globalThis.__dsvLastStatus = data;
							} catch {
								/* 忽略 */
							}
							/* 宿主自己说被禁用了 → 立刻清场（不再等路由消失）。 */
							if (data !== null && typeof data === "object" && data.enabled === false) {
								if (stopped !== true && phase === "watch") {
									phase = "purged";
									purge();
								}
								return;
							}
							if (data !== null && typeof data === "object" && typeof data.version === "string") {
								hits += 1;
								misses = 0;
								/* 被禁用之后又答上了 = 用户刚在管理器里重新启用。 */
								if (phase === "purged") {
									/* 宿主明确说 enabled:true → 原地复活，避免"裸渲染"那几秒。 */
									if (data.enabled === true) {
										revive();
										return;
									}
									/* 旧版宿主不给 enabled：两次确认后整页重载，最干净。 */
									if (hits >= 2) {
										stopped = true;
										try {
											window.clearInterval(timer);
										} catch {
											/* 忽略 */
										}
										try {
											window.location.reload();
										} catch {
											/* 忽略 */
										}
										return;
									}
								}
								everSeen = true;
								return;
							}
							throw new Error("host half answered without version");
						})
						.catch(() => {
							lastStatus = { error: true, at: Date.now() };
							try {
								globalThis.__dsvLastStatus = lastStatus;
							} catch {
								/* 忽略 */
							}
							hits = 0;
							if (stopped === true) return;
							if (everSeen !== true) return;
							misses += 1;
							if (misses < 2) return;
							if (phase !== "watch") return;
							/* 路由整个消失 = 宿主确实 dispose 了插件，这种情况直接清场。 */
							phase = "purged";
							purge();
						});
				};
				timer = window.setInterval(probe, 2500);
				probe();
				return () => {
					stopped = true;
					try {
						window.clearInterval(timer);
					} catch {
						/* 忽略 */
					}
					/* 宿主如果直接 dispose 掉客户端上下文，探针来不及跑最后一轮 ——
					   在 effect 的 cleanup 里补一次清场，否则行标记和样式会留在页面上。 */
					try {
						purge();
					} catch {
						/* 忽略 */
					}
				};
			}, "dsh-split-view: host liveness probe");

			/* 诊断取证：把宿主侧栏会话行的真实几何/计算样式，以及可能盖住侧栏的浮层，
			   一起 POST 给宿主半身（/dsh-multipane/diag → ~/.dsh/.dsv-diag.json）。
			   目的只有一个：侧栏是宿主的 DOM，"竖线和底板有缝"已经靠猜改错过几次，
			   取一次真实像素级数据再动手。控制台里随时可以手动触发 window.__dsvDiag()。 */
			ctx.effect(() => {
				let sent = 0;
				let stopped = false;
				const dump = () => {
					if (stopped === true) return;
					sent += 1;
					let payload;
					try {
						const rows = [];
						for (const row of document.querySelectorAll('[data-row-key^="session:"]')) {
							if (rows.length >= 6) break;
							const cs = getComputedStyle(row);
							const rect = row.getBoundingClientRect();
							const child = row.firstElementChild;
							const childCs = child === null ? null : getComputedStyle(child);
							rows.push({
								key: row.getAttribute("data-row-key"),
								mark: row.getAttribute("data-dsv-row"),
								pulse: row.getAttribute("data-dsv-pulse"),
								cls: String(row.className || "").slice(0, 90),
								rect: [Math.round(rect.x), Math.round(rect.y), Math.round(rect.width), Math.round(rect.height)],
								radius: cs.borderRadius,
								borderLeft: cs.borderLeftWidth,
								bgClip: cs.backgroundClip,
								bgOrigin: cs.backgroundOrigin,
								bgColor: cs.backgroundColor,
								bgImage: cs.backgroundImage.slice(0, 140),
								boxShadow: cs.boxShadow.slice(0, 140),
								child: childCs === null ? null : {
									cls: String(child.className || "").slice(0, 60),
									bg: childCs.backgroundColor,
									radius: childCs.borderRadius
								}
							});
						}
						const overlays = [];
						for (const node of document.querySelectorAll("body *")) {
							if (overlays.length >= 10) break;
							const cs = getComputedStyle(node);
							if (cs.position !== "fixed" && cs.position !== "absolute") continue;
							const rect = node.getBoundingClientRect();
							if (rect.width < 220 || rect.height < 220 || rect.x > 460) continue;
							overlays.push({
								cls: String(node.className || "").slice(0, 90),
								tag: node.tagName,
								rect: [Math.round(rect.x), Math.round(rect.y), Math.round(rect.width), Math.round(rect.height)],
								pos: cs.position,
								z: cs.zIndex,
								opacity: cs.opacity,
								display: cs.display,
								bg: cs.backgroundColor
							});
						}
						payload = {
							at: new Date().toISOString(),
							seq: sent,
							build: PLUGIN_VERSION,
							href: location.href,
							viewport: [window.innerWidth, window.innerHeight],
							htmlAttrs: Array.from(document.documentElement.attributes).map((attr) => attr.name + "=" + attr.value).slice(0, 24),
							rootPresent: document.querySelector(".dsv-root") !== null,
							panel: (() => {
								try {
									const layout = SERVICES.layout ?? service("layout");
									SERVICES.layout = layout;
									const info = layout?.panelInfo?.getSnapshot?.();
									return info === void 0 ? null : { activePanelId: info.activePanelId ?? null };
								} catch {
									return null;
								}
							})(),
							dom: (() => {
								try {
									const root = document.querySelector(".dsv-root");
									if (root === null) return null;
									const rr = root.getBoundingClientRect();
									const panes = Array.from(root.querySelectorAll(".dsv-pane")).slice(0, 8).map((pane) => {
										const pr = pane.getBoundingClientRect();
										return {
											rect: [Math.round(pr.x), Math.round(pr.y), Math.round(pr.width), Math.round(pr.height)],
											display: getComputedStyle(pane).display,
											hidden: pane.hidden === true
										};
									});
									const tabs = Array.from(root.querySelectorAll('.dsv-tab[data-active="1"]')).slice(0, 8).map((tab) => {
										const tcs = getComputedStyle(tab);
										return {
											boxShadow: tcs.boxShadow.slice(0, 120),
											bg: tcs.backgroundColor
										};
									});
									return {
										rect: [Math.round(rr.x), Math.round(rr.y), Math.round(rr.width), Math.round(rr.height)],
										display: getComputedStyle(root).display,
										panes,
										tabs
									};
								} catch {
									return null;
								}
							})(),
							purged: hostPurged === true,
							status: (typeof globalThis.__dsvLastStatus === "object" ? globalThis.__dsvLastStatus : null),
							ctxKeys: (() => {
								try {
									return Object.keys(ctx).slice(0, 40);
								} catch {
									return null;
								}
							})(),
							graph: (typeof window.__dsvGraph === "object" ? window.__dsvGraph : null),
								rows,
							overlays
						,
						};
					} catch (error) {
						payload = { at: new Date().toISOString(), seq: sent, error: String((error && error.message) || error) };
					}
					try {
						fetch("/dsh-multipane/diag", {
							method: "POST",
							headers: { "content-type": "application/json" },
							body: JSON.stringify(payload)
						}).catch(() => {});
					} catch {
						/* 忽略 */
					}
				};
				try {
					window.__dsvDiag = dump;
				} catch {
					/* 忽略 */
				}
				const first = window.setTimeout(dump, 4000);
				const repeat = window.setInterval(() => {
					if (sent >= 24) {
						window.clearInterval(repeat);
						return;
					}
					dump();
				}, 5000);
				/* 从插件管理页回来、或窗口从后台切回来时再拍一次：用户报的「置灰/缝」
				   恰恰出现在这种切换之后。 */
				const onVisible = () => {
					if (document.visibilityState !== "visible") return;
					window.setTimeout(dump, 1500);
				};
				document.addEventListener("visibilitychange", onVisible);
				return () => {
					stopped = true;
					window.clearTimeout(first);
					window.clearInterval(repeat);
					document.removeEventListener("visibilitychange", onVisible);
				};
			}, "dsh-split-view: sidebar diag dump");

			/* 拖放定向：接管宿主的 `conversation.input.attachments` 槽位。
			   **只在总开关打开时接管**：关掉插件后，宿主的附件栏、拖放、加号选文件必须全部原样工作。
			   拿得到宿主原组件才接管；拿不到（宿主升级改了槽位形状）就不注册，
			   行为退回宿主默认（多栏拖文件仍会加到每一栏），不会更差。 */
			ctx.effect(() => {
				let stopTracking = null;
				let disposeSlot = null;
				let sub = null;
				let active = false;
				/* 完全退场：拆监听、注销槽位、断开 inject 订阅、清掉每栏的接收入口。
				   重新打开时 sync() 会把这些原样装回来。 */
				const teardown = () => {
					active = false;
					if (stopTracking !== null) {
						try {
							stopTracking();
						} catch {
							/* 忽略 */
						}
						stopTracking = null;
					}
					if (disposeSlot !== null) {
						try {
							disposeSlot();
						} catch {
							/* 忽略 */
						}
						disposeSlot = null;
					}
					if (typeof sub === "function") {
						try {
							sub();
						} catch {
							/* 忽略 */
						}
						sub = null;
					}
					try {
						PANE_INTAKE.clear();
					} catch {
						/* 忽略 */
					}
					HOST_ATTACHMENTS = null;
					HOST_ATTACH_INJECT = {};
					try {
						setDropPaneTarget(null);
						setDragActiveFlag(false);
					} catch {
						/* 忽略 */
					}
				};
				/* 真正接管。宿主那个槽位可能比本插件晚注册，所以「读 entry + 注册」必须
				   放在 inject 回调里等它就绪，不能在 effect 顶层直接读。 */
				const attach = () => {
					if (active !== true) return;
					if (disposeSlot !== null) return;
					const slots = service("slots");
					const entry = (slots?.entries?.("conversation.input.attachments") ?? [])[0];
					if (entry === void 0 || typeof entry.component !== "function") return;
					HOST_ATTACHMENTS = entry.component;
					/* 宿主那份注册带 inject（readFileDrag 等），直接调它拿到注入值，
					   包一层再传给原组件，免得自己去找这些服务。 */
					try {
						HOST_ATTACH_INJECT = typeof entry.inject === "function" ? entry.inject() ?? {} : {};
					} catch {
						HOST_ATTACH_INJECT = {};
					}
					if (stopTracking === null) stopTracking = installDropPaneTracking();
					/* single 槽必须指定不同的 priority 才能顶掉已有的注册（数值最低者渲染）；
					   宿主那份是 priority 0，所以这里用 -1。 */
					disposeSlot = slots.register(
						{ name: "conversation.input.attachments", priority: -1, locale: "conversation" },
						SplitAttachmentsSlot
					);
				};
				const sync = () => {
					const want = prefs.state.enabled === true;
					if (want === active) {
						if (want === true) {
							try {
								attach();
							} catch {
								/* 忽略 */
							}
						}
						return;
					}
					if (want !== true) {
						teardown();
						return;
					}
					active = true;
					try {
						sub = ctx.slots.inject("conversation.input.attachments", attach);
					} catch (error) {
						console.warn("[split-view] 附件槽位 inject 失败:", error);
					}
					try {
						attach();
					} catch (error) {
						console.warn("[split-view] 接管附件槽位失败，拖放定向未启用:", error);
					}
				};
				const off = prefs.subscribe(sync);
				sync();
				return () => {
					if (typeof off === "function") {
						try {
							off();
						} catch {
							/* 忽略 */
						}
					}
					teardown();
				};
			}, "dsh-split-view: attachments drop routing");

			/* 粘贴定向：跟随总开关装/卸。关掉插件时这条监听必须消失，宿主的原生粘贴路由
			   才能原样工作（与上面的拖放定向同一个纪律：关掉后不许留任何痕迹）。 */
			ctx.effect(() => {
				let stopPaste = null;
				const sync = () => {
					const want = prefs.state.enabled === true;
					if (want === true) {
						if (stopPaste === null) {
							try {
								stopPaste = installPastePaneRouting();
							} catch (error) {
								console.warn("[split-view] 粘贴定向未启用:", error);
								stopPaste = null;
							}
						}
						return;
					}
					if (stopPaste !== null) {
						try {
							stopPaste();
						} catch {
							/* 忽略 */
						}
						stopPaste = null;
					}
				};
				const off = prefs.subscribe(sync);
				sync();
				return () => {
					if (typeof off === "function") {
						try {
							off();
						} catch {
							/* 忽略 */
						}
					}
					if (stopPaste !== null) {
						try {
							stopPaste();
						} catch {
							/* 忽略 */
						}
						stopPaste = null;
					}
				};
			}, "dsh-split-view: paste pane routing");

			/* 跨栏标签切换：Ctrl+Tab / Ctrl+Shift+Tab。设置页没有 .dsv-pane，自然不会触发。 */
			ctx.effect(() => installTabCycling(), "dsh-split-view: tab cycling shortcut");
			ctx.effect(() => installCloseTabShortcut(), "dsh-split-view: ctrl+w closes the tab");
			/* 把宿主的 page.close 绑定交出来，否则 Ctrl+W 在原生层就被吃掉、插件永远收不到。
			   跟随启用状态与「Ctrl+W 关闭标签」开关变化；值没变时不写盘。 */
			ctx.effect(() => {
				syncHostCtrlWBinding();
				/* 宿主的 shortcuts 配置是异步加载的：插件 apply 时它往往还是 loading，
				   只在 prefs 变化时重试会永远错过 → 这里也订阅它，等它 ready 再写一次。 */
				const stops = [prefs.subscribe(syncHostCtrlWBinding)];
				try {
					const shortcuts = service("shortcuts");
					if (shortcuts !== void 0 && typeof shortcuts.config?.subscribe === "function") {
						stops.push(shortcuts.config.subscribe(() => syncHostCtrlWBinding()));
					}
				} catch {
					/* 服务不可用就算了 */
				}
				/* 兜底：异步服务晚到时再补一次（幂等，值没变不写盘）。 */
				const timers = [setTimeout(syncHostCtrlWBinding, 1500), setTimeout(syncHostCtrlWBinding, 4000)];
				return () => {
					for (const stop of stops) {
						try {
							if (typeof stop === "function") stop();
						} catch {
							/* 忽略 */
						}
					}
					for (const timer of timers) clearTimeout(timer);
				};
			}, "dsh-split-view: release host ctrl+w binding");

			/* 把「锁定标签」作为一项贡献进宿主的**会话右键菜单**。
			   标签上右键 → 打开的就是宿主这份菜单（open 见 TabItem），所以标签右键与侧栏会话行右键
			   看到的是同一套项：置顶 / 重命名 / 分叉 / 归档 / 复制会话 ID…（全部由宿主注册表提供，
			   官方以后新增项自动出现，我们只加「锁定标签」这一条）。
			   resolve 在 React 之外被调用 → 只能通过 LIVE_STATE / LIVE_APPLY 读状态、写状态。 */
			ctx.effect(() => {
				let sub = null;
				try {
					/* Cordis 运行时依赖声明：回调里的 inner ctx 才有权访问 contextMenus。
					   顺手把服务引用存 MENUS，供标签右键直接 open 宿主菜单。 */
					sub = ctx.inject(["contextMenus"], (inner) => {
						MENUS = inner.contextMenus;
						try {
							inner.contextMenus.register({
								id: "session.dsv-tab-lock",
								target: "session",
								order: 900,
								resolve: (value) => {
									const sessionId = value !== null && value !== void 0 ? value.sessionId : void 0;
									const state = LIVE_STATE;
									if (typeof sessionId !== "string" || state === null) return [];
									const hit = findSession(state, sessionId);
									if (hit === void 0) return [];
									const locked = hit.tab.locked === true;
									return [
										{
											id: "dsv-tab-lock",
											label: locked ? t("解锁标签") : t("锁定标签"),
											separatorBefore: true,
											run: () => {
												if (typeof LIVE_APPLY !== "function") return;
												LIVE_APPLY((prev) => toggleLockTab(prev, hit.pane.id, hit.tab.id));
											}
										}
									];
								}
							});
						} catch (error) {
							console.warn("[split-view] 注册会话菜单项失败:", error);
						}
					});
				} catch (error) {
					console.warn("[split-view] contextMenus 注入失败:", error);
				}
				return () => {
					MENUS = null;
					try {
						if (sub !== null && typeof sub.dispose === "function") sub.dispose();
					} catch {
						/* 忽略 */
					}
				};
			}, "dsh-split-view: tab lock session menu");
			SERVICES.sessions = service("sessions");
			SERVICES.layout = service("layout");
			SERVICES.uiWorkspace = service("uiWorkspace");

			installOpenSessionHook(ctx);
			installCreateHook(ctx);
			installPanelHook(ctx);

			/* 侧栏入口：受 prefs.showInSidebar 控制（默认显示）。
			   关掉后整条入口不注册，侧栏就没有这一项；设置页仍在，
			   所以不会把自己锁死。
			   prefs 变化时要重新注入/撤销，所以用订阅包一层。 */
			ctx.effect(() => {
				let dispose = null;
				const sync = () => {
					const want = prefs.state.showInSidebar !== false;
					if (want === true && dispose === null) {
						dispose = ctx.slots.inject("sidebar.panellist", () =>
							ctx.slots.register(
								{
									name: "sidebar.panellist",
									id: PANEL_ID,
									order: 55,
									label: () => pluginName()
								},
								PanelIcon
							)
						);
						return;
					}
					if (want === false && dispose !== null) {
						try {
							dispose();
						} catch {
							/* already gone */
						}
						dispose = null;
					}
				};
				sync();
				const unsubscribe = prefs.subscribe(sync);
				return () => {
					unsubscribe();
					if (dispose !== null) {
						try {
							dispose();
						} catch {
							/* already gone */
						}
						dispose = null;
					}
				};
			});

			// Also expose the same switch inside the host settings dialog.
			ctx.effect(() =>
				ctx.slots.inject("settings.section", () =>
					ctx.slots.register(
						{
							name: "settings.section",
							id: PANEL_ID,
							order: 60,
							label: () => pluginName()
						},
						SettingsSection
					)
				)
			);

			// The main panel. `main` is declared by the host root and cannot be
			// redeclared, so this entry only declares its own private child slot —
			// which is also what makes the kit hand us `SessionProvider`.
						/* 工作区 = 覆盖宿主自己的 `conversation` 条目（keyed 槽，低 priority 优先渲染）。
			 *
			 * ⚠️ 必须在 enabled 关闭时**撤销这条注册**，不能只让组件 return null。
			 *    同 key 的槽只会渲染一条 —— 我们 priority -1 那条一直在，宿主自己那条
			 *    就永远轮不到。组件返回 null = 主区域一片空白，而且底部面板因为
			 *    找不到 [data-slot="main.conversation"] 只展开一半。
			 *    （用户实测：「关掉开关之后退出了设置页，面板是空的，下面一个栏只展开一半」）
			 */
			ctx.effect(() => {
				let dispose = null;
				const sync = () => {
					const want = prefs.state.enabled === true;
					if (want && dispose === null) {
						dispose = ctx.slots.inject("main", () =>
							ctx.slots.register(
								{
									name: "main",
									/* 宿主 `main` 是 keyed 槽，同 key 用不同 priority 覆盖（低者渲染）。
									   用 -1 盖掉宿主自己的 `conversation` 条目后，
									   `layout.panelInfo.activePanelId` 恒为 `null`（= 原生会话），
									   宿主的右栏 / 底部面板 / 上下文诊断才全部处于「正常状态」。 */
									key: "conversation",
									priority: -1,
									children: {
										[PANE_SLOT]: { kind: "list", scope: "session-maybe" }
									}
								},
								WorkspaceRoot
							)
						);
					} else if (!want && dispose !== null) {
						try {
							dispose();
						} catch (error) {
							console.warn("[split-view] 撤销 main 注册失败:", error);
						}
						dispose = null;
						/* 关掉插件时把主区还给宿主（否则 activePanelId 还停在 split-view 上，
						   宿主不重渲染自己的 conversation，看起来「面板空、栏只展开一半」）。
						   **但如果用户正站在设置页上拨这个开关，必须留在设置页** ——
						   设置页是 key=PANEL_ID 的真面板，一 selectPanel(null) 就跳走了
						   （用户原话 2026-11-08：「开 关插件，都会立刻退出设置，这不对」）。
						   判断依据用 panelInfo 的当前值（真源），不用 prefs.showSettings（它是镜像）。 */
						let onSettingsPage = false;
						try {
							const layout = SERVICES.layout ?? service("layout");
							SERVICES.layout = layout;
							onSettingsPage = (layout?.panelInfo?.getSnapshot?.()?.activePanelId ?? null) === PANEL_ID;
						} catch {
							onSettingsPage = false;
						}
						/* hostPurged = 在插件管理页里被宿主禁用：只撤销注册，不把用户从当前页面拽走
						   （插件管理页不是 PANEL_ID，onSettingsPage 判不到它）。 */
						if (onSettingsPage === false && hostPurged !== true) selectPanel(NATIVE_PANEL);
					}
				};
				sync();
				const stop = prefs.subscribe(sync);
				return () => {
					if (typeof stop === "function") stop();
					if (dispose !== null) {
						try {
							dispose();
						} catch {
							/* 忽略 */
						}
					}
				};
			}, "dsh-split-view: main entry");

			/* 设置页注册成**真正的面板**（key = PANEL_ID）。
			 *
			 * 为什么必须这么做：侧栏那一列的选中态由宿主判定
			 *     const active = usePanelInfo((info) => info.activePanelId === id);
			 * 它只认 `activePanelId === <你的 id>`。我们工作区是「会话本体」
			 * （activePanelId 恒为 null），所以只要设置页不提一个真实面板 id，
			 * 侧栏图标就永远不会有选中态（用户实测：「多栏视图没有选中状态，
			 * 应该跟其他插件一样」）。
			 *
			 * 分工：
			 *   · activePanelId = null      → 宿主渲染 key="conversation" 的影子 → 工作区
			 *   · activePanelId = "split-view" → 宿主渲染这条 → 设置页（且侧栏高亮）
			 * 两者互斥，所以工作区时宿主那套「在会话上」的判断仍然成立。 */
			ctx.effect(() =>
				ctx.slots.inject("main", () =>
					ctx.slots.register(
						{
							name: "main",
							key: PANEL_ID
						},
						SettingsRoot
					)
				)
			);

			/* 槽位注册表变化轮询：宿主那条订阅通道不推送，只能自己比对。
			   全局一个定时器，2s 一次，只比「条目指纹」，没变就不 bump。 */
			/* 「我们还在不在宿主的登记表里」：插件管理里禁用时宿主会把入口从槽位登记表
			   摘掉，但不卸载已经注入页面的客户端代码（0.2.3 实测：代码还在跑，样式和行标记
			   一直留着）。拿登记表当存活信号：先确认自己登记过，之后一旦发现条目消失，
			   就当作被禁用，立刻清掉页面上的全部痕迹并收起工作区 DOM。 */
			let sawPanel = false;
			let disabledByHost = false;
			const panelStillRegistered = () => {
				try {
					const slots = service("slots");
					if (slots === void 0 || slots === null) return true;
					const list = slots.entriesOfSlot?.("main") ?? slots.entries?.("main") ?? [];
					for (const entry of Array.isArray(list) ? list : []) {
						const options = entry?.options ?? {};
						if (options.key === PANEL_ID || options.id === PANEL_ID) return true;
						if (entry?.key === PANEL_ID) return true;
					}
				} catch {
					return true;
				}
				return false;
			};
			const vanishIfDisabled = () => {
				if (disabledByHost === true) return;
				if (panelStillRegistered() === true) {
					sawPanel = true;
					return;
				}
				if (sawPanel !== true) return;
				disabledByHost = true;
				try {
					clearAllDsvState();
				} catch {
					/* 忽略 */
				}
				try {
					for (const node of document.querySelectorAll(".dsv-root")) node.style.display = "none";
					for (const id of [STYLE_ID, RAIL_STYLE_ID, "dsv-drag-hide"]) {
						const node = document.getElementById(id);
						if (node !== null) node.remove();
					}
					document.documentElement.removeAttribute("data-dsv-settings");
					document.documentElement.removeAttribute("data-dsv-session-drag");
				} catch {
					/* 忽略 */
				}
			};
			let slotFingerprint = "";
			const pollSlots = () => {
				/* 这里原本调用 vanishIfDisabled()：用宿主登记表判断是否被禁用。
				   实测**误判**（打开插件管理页时查询返回空），把我们的样式和行标记一起清掉，
				   用户看到「一进管理页，会话列表渲染就没了」。已停用；是否失效应交给
				   CSS 的 html:not(:has(.dsv-root)) 判定。 */
				const parts = [];
				for (const name of WATCHED_SLOTS) {
					for (const item of readSlotEntries(name)) parts.push(name + ":" + item.key);
				}
				const next = parts.join("|");
				if (next !== slotFingerprint) {
					slotFingerprint = next;
					SLOT_REV.bump();
				}
			};
			pollSlots();
			const slotTimer = setInterval(pollSlots, 2000);
			ctx.effect(() => () => clearInterval(slotTimer), "dsh-split-view: slot registry poll");
			/* 进入别的面板（插件管理 / 设置 / 宿主原生页）时工作区会卸载，
			   侧栏那两件事就没人做了：① 把「还开着的新会话」补进列表，
			   ② 给会话行打焦点/已打开标记。实测表现为「一进插件管理页，
			   会话列表只剩一个会话」。这里在 apply 层常驻一个 900ms 的看护循环，
			   用最后一次已知的分栏状态继续维持这两件事 —— 与工作区是否挂载无关。 */
			const applyRetained = new Set();
			/* 开在栏里的会话的「行快照」：宿主把它藏了就用这份补回去。 */
			const applyRowCache = new Map();
			ctx.effect(() => {
				const timer = window.setInterval(() => {
					try {
						const sessions = resolveSessions();
						if (sessions === void 0 || sessions === null) return;
						const state = window.__dsvState;
						/* 关掉插件：把本层替分栏持有的会话全部放掉。 */
						if (prefs.state.enabled !== true) {
							for (const id of Array.from(applyRetained)) {
								try {
									releaseSession(id);
								} catch {
									/* 忽略 */
								}
								applyRetained.delete(id);
							}
							return;
						}
						if (state === void 0 || state === null) return;
						/* ⚠️ 关键：分栏里的会话原先只由「工作区组件挂载时」持有（retain），
						   一进插件管理页工作区卸载 → 引用被放掉 → 宿主把那个会话从列表里
						   摘掉 → 用户看到「只剩一个会话」。这里把持有提升到**插件生命周期**：
						   只要还开在某一栏里，就一直替它 retain，与工作区挂不挂载无关。 */
						const { open } = paneSessionsOf(state);
						for (const id of open) {
							if (applyRetained.has(id)) continue;
							try {
								retainSession(sessions, id);
								applyRetained.add(id);
							} catch {
								/* 拿不到就先放着，下一拍再试 */
							}
						}
						for (const id of Array.from(applyRetained)) {
							if (open.has(id)) continue;
							try {
								releaseSession(id);
							} catch {
								/* 忽略 */
							}
							applyRetained.delete(id);
						}
						/* ── 会话行保活（不依赖宿主为什么把它藏起来）────────────────
						   只要某个会话还开在某一栏里，它就应该在侧栏里出现。
						   每拍把在册的行缓存一份；一旦发现它从宿主快照里消失了，
						   就用缓存把这一行连同 ids 顺序补回去。这样无论宿主是因为
						   「不在当前面板」「子会话折叠」还是别的规则过滤，行都不会丢。 */
						let snapNow;
						try {
							snapNow = sessions.list.getSnapshot();
						} catch {
							snapNow = void 0;
						}
						const byIdNow = snapNow !== void 0 && snapNow !== null && snapNow.byId !== void 0 ? snapNow.byId : void 0;
						if (byIdNow !== void 0 && byIdNow !== null) {
							for (const id of open) {
								const row = byIdNow[id];
								if (row !== void 0 && row !== null) applyRowCache.set(id, row);
							}
							for (const id of Array.from(applyRowCache.keys())) {
								if (open.has(id) === false) applyRowCache.delete(id);
							}
							const missing = [];
							for (const id of open) {
								if (byIdNow[id] === void 0 && applyRowCache.has(id)) missing.push(id);
							}
							if (missing.length > 0) {
								const nextById = { ...byIdNow };
								const nextIds = Array.isArray(snapNow.ids) ? [...snapNow.ids] : [];
								for (const id of missing) {
									let row = applyRowCache.get(id);
									/* ⚠️ 缓存行的 retainedBy 是旧的。宿主 ui-session 的 publishMain 在「当前会话不是 mainView」时
									   用 list 行里的 retainedBy.mainView 找主会话；旧值写回去会让它认错主会话（或找不到）。
									   补回之前先按 retainInfo 刷新成真值。 */
									try {
										const info = sessions.retainInfo?.(id)?.getSnapshot?.();
										if (row !== void 0 && info !== void 0 && info !== null && info.retainedBy !== void 0 && info.retainedBy !== null && info.retainedBy !== row.retainedBy) {
											row = { ...row, retainedBy: info.retainedBy };
											applyRowCache.set(id, row);
										}
									} catch {
										/* 忽略 */
									}
									nextById[id] = row;
									if (nextIds.indexOf(id) < 0) nextIds.push(id);
								}
								try {
									sessions.list.set({ ...snapNow, ids: nextIds, byId: nextById });
								} catch (error) {
									console.warn("[split-view] 会话行保活失败:", error);
								}
							}
						}
						syncPaneBlankRows(state);
						paintSidebarRows(state);
					} catch {
						/* 忽略 */
					}
				}, 900);
				return () => window.clearInterval(timer);
			}, "dsh-split-view: keep sidebar rows alive while the workspace is hidden");

			/* 持续保险：activePanelId 指向 main 注册表里不存在的面板时，
			   main 槽会渲染成空、整页空白（用户实测「点两下就空白」）。
			   这里订阅 panelInfo，发现这种悬空值立刻复位到会话。
			   之所以不能只放在 activateWorkspace 里：那个函数跑一次就 done 了。 */
			ctx.effect(() => {
				let disposed = false;
				const timed = null;
				const check = () => {
					if (disposed) return;
					try {
						const layout = SERVICES.layout ?? service("layout");
						SERVICES.layout = layout;
						if (layout === void 0 || layout.panelInfo === void 0) return;
						const current = layout.panelInfo.getSnapshot()?.activePanelId ?? null;
						if (current === null || current === void 0) return;
						const slots = service("slots");
						const entries = slots?.entries?.("main") ?? [];
						const exists = entries.some((entry) => entry.options !== void 0 && entry.options !== null && entry.options.key === current);
						if (exists === false) {
							console.warn("[split-view] activePanelId 指向不存在的面板，复位:", current);
							selectPanel(NATIVE_PANEL);
						}
					} catch {
						/* 忽略 */
					}
				};
				/* 用订阅而不是轮询：panelInfo 是 store，有 subscribe。 */
				let stop = null;
				try {
					const layout = SERVICES.layout ?? service("layout");
					if (layout !== void 0 && layout.panelInfo !== void 0 && typeof layout.panelInfo.subscribe === "function") {
						stop = layout.panelInfo.subscribe(() => {
							check();
							mirrorSettingsFromPanel();
							syncRightbarVisibility();
						});
					}
				} catch {
					stop = null;
				}
				check();
				mirrorSettingsFromPanel();
				syncRightbarVisibility();
				return () => {
					disposed = true;
					if (timed !== null) clearInterval(timed);
					if (typeof stop === "function") {
						try {
							stop();
						} catch {
							/* 忽略 */
						}
					}
				};
			}, "dsh-split-view: dangling panel guard");

			/* 兜底：宿主右栏「轨道已收起（列宽≈0）但某个会话的面板还挂着 data-sidebar-right-open」
			   时 —— 0.3.0 实测：双栏间切焦点后，旧会话的侧边栏面板仍以绝对定位压在栏上 ——
			   用一条 CSS 把这种面板整个收掉；轨道恢复或面板换了会话就自动还原。 */
			ctx.effect(() => {
				let hits = 0;
				const tick = () => {
					try {
						const col = rightbarColumn();
						let need = false;
						if (col !== null && col.getBoundingClientRect().width <= 1) {
							let focus = null;
							try { focus = typeof bridge.focusedSession === "function" ? bridge.focusedSession() : null; } catch { focus = null; }
							const panels = document.querySelectorAll("[data-sidebar-right-panel][data-sidebar-right-open]");
							for (const el of panels) {
								if (el.getAttribute("data-sidebar-right-panel") === "fullscreen") continue;
								const sid = el.getAttribute("data-sidebar-right-session");
								if (typeof focus === "string" && focus !== "" && sid === focus) continue;
								need = true;
								break;
							}
						}
						hits = need === true ? hits + 1 : 0;
						const html = document.documentElement;
						if (hits >= 2) html.setAttribute("data-dsv-rb-clamp", "1");
						else if (html.hasAttribute("data-dsv-rb-clamp")) html.removeAttribute("data-dsv-rb-clamp");
					} catch {
						/* 忽略 */
					}
				};
				const timer = window.setInterval(tick, 180);
				tick();
				return () => {
					window.clearInterval(timer);
					try { document.documentElement.removeAttribute("data-dsv-rb-clamp"); } catch { /* 忽略 */ }
				};
			}, "dsh-split-view: rightbar collapsed clamp");

			/* 侧栏「新建会话」按钮走的是宿主 uiWorkspace.startSession；在每栏
			   已经有一个空白会话时拦住它，改为激活那一栏现有的空白标签 ——
			   与标签条「+」同一条规则（每栏最多一个新会话）。
			   只拦「无参数 / 空 options」的普通新建；带 prompt 或指定 workspace
			   的调用原样放行。 */
			/* 侧栏「新建会话」/ Ctrl+N 走的是宿主 uiWorkspace.startSession。
			   它可能比本插件晚就绪，所以不能在 apply 时只试一次 —— 装不上就一直重试
			   （startSidebarMarks 每 700ms 会调一次 installStartSessionGuard）。 */
			ctx.effect(() => {
				installStartSessionGuard();
				const timer = setInterval(() => installStartSessionGuard(), 700);
				return () => {
					clearInterval(timer);
					uninstallStartSessionGuard();
				};
			}, "dsh-split-view: one new session per pane");

			startSidebarMarks();
			startHostWatchdog();
			activateWorkspace(ctx);

			try {
				window.__dsv = { ctx, services: SERVICES, bridge, drag, prefs, pendingNew, statusStore, statusSave, paneBlank: { sync: syncPaneBlankRows, shown: paneBlankShown, originals: paneBlankOriginals } };
			} catch {
				/* no window (non-web host) */
			}
		}

		exports.apply = apply;
		exports.inject = ["slots", "layout"];
		return module.exports;
	}
});
