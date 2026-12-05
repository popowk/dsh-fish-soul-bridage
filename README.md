# dsh-fish-soul-bridage

Windows x64 整合工具，适配 **dsh-fish-soul 0.19.35**。

## 功能

- Fish-soul 原生管理面板、独立登录及 VMO 应用上报。
- 内置 SnowLuma 2.4.2 和 Node.js，支持 QQ 接入及 VMO 反代。
- 内置 Ayu-Breeze-Bridge，提供语音合成转发。
- 统一启动，支持抖音、语音、记忆和定时任务管理。

## 使用

1. 安装并初始化 DSH Desktop、dsh-fish-soul 和系统 Python。
2. 从 [Releases](https://github.com/popowk/dsh-fish-soul-bridage/releases/latest) 下载 `Windows-Full.zip` 并解压。
3. 运行根目录 `Start.cmd`。

端口：网关 `56781`、SnowLuma `5099`、Ayu `8765`（仅本机）。

不包含 DSH Desktop 和 fish-soul 插件安装包。抖音 CLI 由管理员另行安装；自定义执行路径、凭证目录、数据迁移和安全提示词等在 DSH 桌面端管理。视频接口仅允许受支持的默认服务地址。

升级时保留用户数据。[更新记录](CHANGELOG.md)
