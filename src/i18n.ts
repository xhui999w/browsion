import { useSyncExternalStore } from 'react';
import { invoke } from '@tauri-apps/api/core';

export type UiLanguage = 'zh-CN' | 'en-US';
const STORAGE_KEY = 'browsion.ui-language';
const ZH_CN: Record<string, string> = {
  "Profiles": "配置列表",
  "Settings": "设置",
  "Browser Profiles": "浏览器配置",
  "+ Add Profile": "+ 新建配置",
  "{name} Copy": "{name} 副本",
  "Cancel": "取消",
  "Confirm": "确认",
  "Performance": "性能",
  "Security": "安全",
  "Window": "窗口",
  "Automation": "自动化",
  "Disable GPU hardware acceleration": "禁用 GPU 硬件加速",
  "Use /tmp instead of /dev/shm (Docker/CI)": "使用 /tmp 替代 /dev/shm（Docker/CI）",
  "Disable software rasterizer": "禁用软件光栅化",
  "Disable sandbox (required in Docker/CI)": "禁用沙箱（仅 Docker/CI 所需）",
  "Disable same-origin policy (testing only)": "禁用同源策略（仅测试）",
  "Ignore SSL certificate errors": "忽略 SSL 证书错误",
  "Start browser maximized": "以最大化窗口启动浏览器",
  "Start browser in fullscreen": "以全屏模式启动浏览器",
  "Set fixed window size 1920×1080": "设置固定窗口大小 1920×1080",
  "Run in headless mode (no visible window)": "无头模式（不显示窗口）",
  "Disable image loading (faster automation)": "禁用图片加载（提高自动化速度）",
  "Hide automation marker (removes navigator.webdriver)": "隐藏自动化标记（移除 navigator.webdriver）",
  "Presets": "预设",
  "Presets ({count} selected)": "预设（已选择 {count} 项）",
  "● Running": "● 运行中",
  "○ Stopped": "○ 已停止",
  "Lang:": "语言：",
  "TZ:": "时区：",
  "Dir:": "目录：",
  "Proxy:": "代理：",
  "Launching…": "正在启动…",
  "Launch": "启动",
  "Activate": "切换到窗口",
  "Kill": "关闭",
  "Edit": "编辑",
  "Clone": "复制配置",
  "Delete": "删除",
  "Browser launched": "浏览器已启动",
  "Failed to launch: {error}": "启动失败：{error}",
  "Failed to activate: {error}": "切换窗口失败：{error}",
  "Kill this browser? Any unsaved data will be lost.": "关闭这个浏览器？未保存的数据将丢失。",
  "Browser stopped": "浏览器已关闭",
  "Failed to kill: {error}": "关闭失败：{error}",
  "Delete this profile? This cannot be undone.": "删除此配置？此操作无法撤销。",
  "Profile deleted": "配置已删除",
  "Failed to delete: {error}": "删除失败：{error}",
  "Loading profiles...": "正在加载配置…",
  "Error:": "错误：",
  "No profiles yet. Click \"Add Profile\" to create one.": "还没有配置，点击「新建配置」创建一个。",
  "Search by name or tags…": "按名称或标签搜索…",
  "No profiles match your filter.": "没有找到符合条件的配置。",
  "Snapshot name: letters, digits, - _ . only": "快照名称只能包含英文字母、数字、-、_ 和 .",
  "Snapshot \"{name}\" created": "已创建快照「{name}」",
  "Restore snapshot \"{name}\"? This will overwrite the current profile data.": "恢复快照「{name}」？这将覆盖当前配置的数据。",
  "Restored snapshot \"{name}\"": "已恢复快照「{name}」",
  "Delete snapshot \"{name}\"?": "删除快照「{name}」？",
  "Snapshots —": "快照 —",
  "Close modal": "关闭弹窗",
  "Snapshot name (e.g. before-login)": "快照名称（例如 before-login）",
  "Creating…": "正在创建…",
  "Create Snapshot": "创建快照",
  "Loading snapshots…": "正在加载快照…",
  "No snapshots yet. Browser must be stopped to create one.": "暂无快照。请先关闭浏览器再创建。",
  "Name": "名称",
  "Created": "创建时间",
  "Size": "大小",
  "Actions": "操作",
  "Restoring…": "正在恢复…",
  "Restore": "恢复",
  "Close notification": "关闭通知",
  "— Default / system —": "— 默认 / 跟随系统 —",
  "Edit Profile": "编辑配置",
  "Add Profile": "新建配置",
  "Name *": "名称 *",
  "Profile 10000": "例如：Google 01",
  "User Data Directory *": "用户数据目录 *",
  "Tags (comma or space separated)": "标签（用逗号或空格分隔）",
  "work, us-proxy, testing": "例如：工作, 个人, 测试",
  "Language": "浏览器语言",
  "Color": "标记颜色",
  "Fingerprint (--fingerprint)": "指纹 (--fingerprint)",
  "e.g. 1000 (32-bit integer seed)": "例如 1000（32 位整数种子）",
  "Timezone (--timezone)": "时区 (--timezone)",
  "Proxy Server": "代理服务器",
  "— Select preset —": "— 选择代理预设 —",
  "Description / Notes": "描述 / 备注",
  "Store JSON configs, account info, notes...": "记录 JSON 配置、账号信息或备注…",
  "Launch Arguments Presets": "启动参数预设",
  "Custom Arguments (one per line)": "自定义参数（每行一项）",
  "Saving...": "正在保存…",
  "Save": "保存",
  "Select Chrome Executable": "选择 Chrome 可执行文件",
  "Custom Chrome path saved": "已保存自定义 Chrome 路径",
  "Now using Chrome for Testing ({channel} {version}). Path updated above.": "已切换至 Chrome for Testing（{channel} {version}），路径已更新。",
  "latest": "最新版",
  "Select a channel and version first": "请先选择通道和版本",
  "Downloaded: {channel} {version}": "下载完成：{channel} {version}",
  "{channel} {version} ready. Click \"Use Chrome for Testing\" to switch.": "{channel} {version} 已就绪，点击「使用 Chrome for Testing」切换。",
  "Local API settings saved": "已保存本地 API 设置",
  "Loading settings...": "正在加载设置…",
  "Browser (Chrome)": "浏览器（Chrome）",
  "Current selection is shown above; choose an option below to change it.": "下方显示当前选择，可通过选项切换浏览器来源。",
  "Current selection": "当前选择",
  "Effective Chrome path": "当前 Chrome 路径",
  "Custom path": "自定义路径",
  "Choose browser source": "选择浏览器来源",
  "Chrome for Testing (official)": "Chrome for Testing（官方）",
  "Channel": "版本通道",
  "Stable": "稳定版",
  "Beta": "测试版",
  "Dev": "开发版",
  "Canary": "金丝雀版",
  "Version": "版本",
  "Loading versions…": "正在加载版本…",
  "Download directory": "下载目录",
  "~/.browsion/cft (default)": "~/.browsion/cft（默认）",
  "Extracting…": "正在解压…",
  "Downloading…": "正在下载…",
  "Download this version": "下载此版本",
  "Switching…": "正在切换…",
  "Use Chrome for Testing": "使用 Chrome for Testing",
  "Custom path (e.g. ungoogled)": "自定义路径（例如 Chromium）",
  "Chrome executable path": "Chrome 可执行文件路径",
  "Browse": "浏览文件",
  "This is adryfish/fingerprint-chromium": "这是 adryfish/fingerprint-chromium",
  "When enabled, profile edit will show fingerprint, timezone and language options per": "启用后，配置编辑页将显示以下浏览器的指纹、时区和语言选项：",
  "Saving…": "正在保存…",
  "Use custom path": "使用自定义路径",
  "Application Settings": "应用设置",
  "Auto-start on system boot": "开机自动启动",
  "Minimize to tray when closing window": "关闭窗口时最小化到托盘",
  "Proxy Presets": "代理预设",
  "Save proxy URLs for quick reuse in profiles.": "保存常用代理地址，方便为不同配置选择。",
  "URL": "地址",
  "Latency": "延迟",
  "✕ fail": "✕ 失败",
  "Test": "测试",
  "Name (e.g. Home)": "名称（例如 家庭）",
  "Add": "添加",
  "Local API": "本地 API",
  "Use curl or agents to control profiles through the local HTTP API.": "通过本地 HTTP API 使用 curl 或 Agent 管理浏览器配置。",
  "Enable local HTTP API": "启用本地 HTTP API",
  "API port": "API 端口",
  "API key": "API 密钥",
  "Optional": "可选",
  "Status": "状态",
  "Listening on 127.0.0.1:{port}": "正在监听 127.0.0.1:{port}",
  "Configured but not reachable": "已配置但无法访问",
  "Disabled": "已禁用",
  "Save Local API": "保存本地 API",
  "Check health": "检测连接",
  "Curl examples": "curl 调用示例",
  "Something went wrong": "发生错误",
  "Try again": "重试",
  "Show Window": "显示窗口",
  "Recent Profiles": "最近配置",
  "Quit": "退出"
};

const ERROR_PREFIXES: Record<string, string> = {
  'IO error': '输入输出错误',
  'Configuration error': '配置错误',
  'TOML serialization error': 'TOML 序列化错误',
  'TOML deserialization error': 'TOML 反序列化错误',
  'Process error': '进程错误',
  'Window error': '窗口错误',
  'Profile not found': '找不到配置',
  'Validation error': '校验错误',
  'Browser not running': '浏览器未运行',
  'CDP connection failed': 'CDP 连接失败',
  'CDP command error': 'CDP 命令错误',
  'Element not found': '找不到元素',
  'Timeout': '超时',
};
let locale: UiLanguage = 'zh-CN';
try {
  if (localStorage.getItem(STORAGE_KEY) === 'en-US') locale = 'en-US';
} catch { /* the webview can disable storage */ }

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};
const snapshot = () => locale;
if (typeof document !== 'undefined') document.documentElement.lang = locale;

export function useUiLanguage(): UiLanguage {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}

export function setUiLanguage(language: UiLanguage): void {
  locale = language;
  try { localStorage.setItem(STORAGE_KEY, locale); } catch { /* keep the session preference */ }
  if (typeof document !== 'undefined') document.documentElement.lang = locale;
  listeners.forEach(listener => listener());
  try {
    void invoke('set_ui_language', { language }).catch(error => {
      console.warn('Could not update native menu language:', error);
    });
  } catch { /* browser preview is not a Tauri webview */ }
}

export function tr(english: string, vars: Record<string, string | number> = {}): string {
  const template = locale === 'zh-CN' ? (ZH_CN[english] ?? english) : english;
  return template.replace(/\{(\w+)\}/g, (match, key) => String(vars[key] ?? match));
}

export function localizeError(message: string): string {
  if (locale !== 'zh-CN') return message;
  const i = message.indexOf(':');
  if (i < 0) return tr(message);
  const prefix = message.slice(0, i);
  const translated = ERROR_PREFIXES[prefix];
  return translated ? translated + '：' + message.slice(i + 1).trimStart() : tr(message);
}
