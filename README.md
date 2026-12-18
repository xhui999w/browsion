# Browsion 中文版

Browsion 是一款跨平台的 Chrome 多配置启动器。本仓库 fork 自 [lzjever/browsion](https://github.com/lzjever/browsion)，初始汉化基于上游 `v0.11.3`，保留原有配置、窗口布局、本地 API 和浏览器操作。许可证沿用上游 [MIT 许可证](LICENSE)。

## 下载 Windows x64

在 [GitHub Releases](https://github.com/xhui999w/browsion/releases) 选择所需的版本。

- **EXE 安装版** 运行 `*-setup.exe`，按向导安装。
- **ZIP 免安装版** 解压 `*-portable.zip`，双击 `browsion.exe`。程序继续使用上游的用户配置目录，Windows 需要 WebView2 运行时。

## 使用

1. 在「设置」中选择 Chrome for Testing，或指定现有 Chrome 可执行文件。
2. 在「配置列表」中新增配置，可设置用户数据目录、标签、代理和启动参数。
3. 点击「启动」打开对应的浏览器实例。可从窗口或托盘切换到已运行的实例。
4. 本地 API 的接口、参数和示例见 [上游 API 文档](docs/local-api.md)。

简体中文覆盖导航、设置、配置表单、确认和快照弹窗、托盘菜单及常见错误提示。浏览器名称、配置数据和命令参数保留原文。系统与第三方组件返回的错误详情可能仍包含英文，便于定位具体问题。

## 自动更新与维护

[中文版同步与发布](https://github.com/xhui999w/browsion/actions/workflows/zh-sync.yml) 每天北京时间 11:20 检查上游 `main`，也可以手动运行并关闭发布选项，单独验证构建。

工作流用 Git 合并保留汉化提交。合并冲突、上游改动 CI 配置、测试失败或打包失败都会终止当次更新，之前的公开版本继续可用。Windows 构建运行前端、Rust 单元、配置和当前 API 路由测试，成功后才更新 `main` 并发布两个文件。同一提交只发布一次。新版新增界面的翻译可通过修改 `src/i18n.ts` 和对应界面补齐，托盘文案位于 `src-tauri/src/tray/mod.rs`。

上游的旧版 API 集成测试仍留在仓库中。其请求和断言对应旧版接口，发布流程使用当前路由的独立测试文件 "current_router_test.rs"。

GitHub 可能在公开仓库连续 60 天无活动后停用定时工作流，可在 Actions 页面重新启用。合并冲突详情也在同一页面查看。

## 本地开发

环境要求 Node.js 22、Rust 和 [Tauri 开发依赖](https://v2.tauri.app/start/prerequisites/)。

```bash
npm ci
npm test
npm run tauri dev
npm run tauri build -- --target x86_64-pc-windows-msvc --bundles nsis
```

## 上游文档

以下保留原项目的英文文档。


# Browsion

**Cross-platform Browser Launcher - Manage multiple Chrome profiles with ease**

## Features

- **Cross-platform**: Windows, macOS, Linux
- **System Tray**:
  - Single/double-click to open main window
  - Right-click menu for quick access to recent profiles
  - Auto display running status (● running / ○ stopped)
- **Profile Management**: Add, edit, clone, delete profiles with tags, proxy, timezone, language, fingerprint, headless mode
- **Tags System**: Categorize and filter profiles by tags
- **Smart Forms**:
  - Language field with 100+ locale suggestions (ISO 639-1)
  - Timezone field with all IANA timezones (~400+)
  - Both support manual input or dropdown selection
- **One-click Launch**: Start pre-configured browser instances
- **Process Tracking**: Real-time monitoring of browser status
- **Window Activation**: Quick switch to running browsers
- **Recent Records**: Auto-track last 10 launched profiles
- **Chrome for Testing**: Auto-download and manage CfT versions (Stable/Beta/Dev/Canary)

## Quick Start

### Prerequisites (Linux)

```bash
# Install window management tools (required for activation feature)
sudo pacman -S xdotool wmctrl  # Arch/Manjaro
sudo apt install xdotool wmctrl  # Ubuntu/Debian
```

### Development

```bash
npm install
npm run tauri dev
```

### Build

```bash
npm run tauri build
```

**Running `cargo` in Cursor's terminal:** Cursor sets the `ARGV0` environment variable, which breaks rustup's proxy. Use the wrapper:

```bash
./scripts/cargo build   # in src-tauri, or from repo root:
make build              # builds the Tauri backend
make test               # runs Tauri tests
```

Or in any shell: `unset ARGV0` then run `cargo` as usual.

## Usage

### Basic Operations

1. **Launch App**: Run `npm run tauri dev`
2. **Set Chrome Source**: Settings → Chrome for Testing (auto-download) or Custom path
3. **Add Profile**: Profiles → Add Profile
4. **Launch Browser**: Click Launch button
5. **Manage Windows**: Use Activate/Kill buttons

### Tray Features

- **Single/Double-click tray icon**: Show main window (auto-restore minimized)
- **Right-click → Recent Profiles**:
  - View last 10 launched profiles
  - `●` = running → click to activate window
  - `○` = stopped → click to launch
- **Close main window**: Auto-minimize to tray (configurable)

## Local API

Browsion exposes a local HTTP API on `http://127.0.0.1:{port}` for profile management, browser control, recording, and playback.

Common endpoints:
- `GET /api/profiles`
- `POST /api/launch/:profile_id`
- `POST /api/browser/:id/navigate`
- `POST /api/browser/:id/click`
- `POST /api/browser/:id/type`
- `POST /api/recordings/start/:profile_id`
- `POST /api/recordings/:id/play/:profile_id`
- `GET /api/settings`
- `GET /api/browser-source`
- `GET /api/local-api`

Full curl examples and endpoint notes live in [docs/local-api.md](docs/local-api.md).
Real-time WebSocket examples for playback progress are also documented there.
The product-facing API boundary and stability classification live in [docs/local-api-inventory.md](docs/local-api-inventory.md).

### Recommended automation flow

```text
1. GET /api/profiles
2. POST /api/launch/:profile_id
3. POST /api/browser/:id/navigate
4. GET /api/browser/:id/page_state
5. POST /api/browser/:id/click or /type
6. POST /api/recordings/start/:profile_id
7. POST /api/recordings/:id/play/:profile_id
```

## ⚙️ Configuration

Configuration file: `~/.config/browsion/config.toml`

```toml
# Browser: Chrome for Testing (auto-download) or custom path
# Configured via Settings in the app

[mcp]
enabled = true
api_port = 38472
# api_key = "optional-secret"

[settings]
auto_start = false
minimize_to_tray = true

[[profiles]]
id = "uuid-1234"
name = "US Profile"
description = "US proxy configuration"
user_data_dir = "/home/user/chrome_profiles/us"
proxy_server = "http://192.168.0.220:8889"
lang = "en-US"
timezone = "America/Los_Angeles"
fingerprint = "10000"
color = "#4A90E2"
custom_args = []
tags = ["work", "us-proxy"]
headless = false
```

## Documentation

- [docs/local-api.md](docs/local-api.md) - Local API curl usage
- [docs/local-api-inventory.md](docs/local-api-inventory.md) - Local API product contract and stability levels
- [TRAY_IMPROVEMENTS.md](TRAY_IMPROVEMENTS.md) - Tray functionality details

## Troubleshooting

### App won't start
```bash
export WEBKIT_DISABLE_COMPOSITING_MODE=1
npm run tauri dev
```

### Browser won't launch
Set the correct Chrome path in Settings, or use Chrome for Testing (auto-download):
- Linux: `/usr/bin/google-chrome`
- Windows: `C:\Program Files\Google\Chrome\Application\chrome.exe`
- macOS: `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`

### Window activation not working (Linux)
```bash
sudo pacman -S wmctrl xdotool  # Arch/Manjaro
sudo apt install wmctrl xdotool  # Ubuntu/Debian
```

## Tech Stack

- **Backend**: Rust + Tauri 2.0
- **Frontend**: React 18 + TypeScript
- **Build**: Vite 5
- **Config**: TOML
- **CDP**: tokio-tungstenite (flatten mode, multi-session)
- **HTTP API**: axum 0.7

## Project Structure

```
browsion/
├── src-tauri/                    # Rust backend
│   ├── src/agent/                # CDP client, session manager, types
│   │   ├── cdp.rs                # Full CDP WebSocket client (flatten mode)
│   │   ├── session.rs            # CDP connection pool (SessionManager)
│   │   └── types.rs              # DOMElement, AXNode, PageState, TabInfo, etc.
│   ├── src/api/mod.rs            # HTTP API
│   ├── src/config/               # Configuration schema & storage
│   ├── src/process/              # Process lifecycle + CDP port allocation
│   ├── src/window/               # Window activation
│   ├── src/tray/                 # System tray
│   └── src/state.rs              # AppState (config + ProcessManager + SessionManager)
├── src/                          # React frontend
│   ├── components/               # UI components
│   ├── api/                      # Tauri API wrapper
│   └── types/                    # TypeScript type definitions
├── docs/
│   ├── local-api.md              # curl-based local API guide
│   ├── local-api-inventory.md    # API contract, stability levels, build plan
└── package.json
```

## License

MIT License

---

**Made with Rust and Tauri**
