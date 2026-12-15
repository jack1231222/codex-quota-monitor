<p align="center"><img src="assets/quota-icon.svg" width="64" height="64" alt=""></p>

<h1 align="center">额度监控 · Codex Quota Monitor</h1>

<p align="center">在 Mac 菜单栏一眼看清 Codex 剩余额度、下次重置和未读提醒。</p>

<p align="center">
  <a href="https://github.com/jack1231222/codex-quota-monitor/releases/download/v2.0.3/CodexQuotaMonitor-2.0.3-macOS-arm64.dmg"><img src="assets/download-mac.svg" width="296" height="48" alt="下载 Mac 版 v2.0.3"></a>
</p>

<p align="center"><a href="docs/INSTALL.md#verify-the-download"><img src="assets/verified-build.svg" width="384" height="36" alt="已通过 Apple 公证和 Developer ID 签名"></a></p>

<p align="center">Apple Silicon · macOS 13+ · 16.1 MiB · <a href="FREE_USE_LICENSE.md">免费使用</a></p>

<p align="center">
  <a href="https://jack1231222.github.io/codex-quota-monitor/">产品页</a> ·
  <a href="docs/INSTALL.md">安装和校验</a> ·
  <a href="https://jack1231222.github.io/codex-quota-monitor/downloads.html">下载统计</a> ·
  <a href="PRIVACY.md">隐私</a> ·
  <a href="README.en.md">English</a>
</p>

<p align="center"><img src="assets/quota-2.0.3.png" width="490" alt="额度监控 2.0.3 界面：顶部展示额度和重置时间，下方展示未读消息和 AI 摘要入口。全部为演示数据。"></p>

<p align="center"><sub>使用 2.0.3 界面和演示数据，非真实账户截图。</sub></p>

## 三步用起来

1. [下载 v2.0.3 DMG](https://github.com/jack1231222/codex-quota-monitor/releases/download/v2.0.3/CodexQuotaMonitor-2.0.3-macOS-arm64.dmg)，打开后拖到「应用程序」。内置 Python，无需另装。
2. 在此 Mac 的 Codex 登录。额度监控读取本机额度，不会要求输入 Codex 密码。
3. 点菜单栏图标看剩余额度和重置时间，点「完整面板」看消息、来源和费用详情。

[版本说明](https://github.com/jack1231222/codex-quota-monitor/releases/latest) · [SHA256SUMS](https://github.com/jack1231222/codex-quota-monitor/releases/download/v2.0.3/SHA256SUMS) · [历史版本与下载次数](https://jack1231222.github.io/codex-quota-monitor/downloads.html)

**已安装旧版？** 先退出，再用 DMG 替换应用，不要删除本地数据。2.0.3 是手动下载版，自动更新源未改动。

## 可以看到什么

| 功能 | 具体用途 |
| --- | --- |
| 本机额度 | 查看剩余比例、下次重置和可储存次数。读取失败时保留上次成功数据的时间，不把旧值当实时。 |
| 动态与提醒 | 「未读」按提醒状态筛选；「最新 10 条」按发布时间，不区分已读；普通 Tibo 动态单独显示。公共消息不等于个人额度到账。 |
| 未读 AI 摘要 | 一次汇总全部未读，不限于首页 10 条；生成不标为已读，也不发起 X 查询。 |
| 翻译与费用 | 可配置 DeepSeek 或 OpenAI 兼容模型，主动开启后可补译近期首页消息。首次安装不启用付费请求；账本不是服务商账单。 |

支持简体中文和英文。[安装说明](docs/INSTALL.md) · [隐私说明](PRIVACY.md) · [验证范围](docs/TESTING.md)

## 帮助与反馈

| 想做什么 | 去哪里 |
| --- | --- |
| 了解工作方式 | [FAQ](docs/FAQ.md) · [已知限制](docs/KNOWN_ISSUES.md) |
| 建议功能 | [提交功能建议](https://github.com/jack1231222/codex-quota-monitor/issues/new?template=feature.yml) |
| 报告问题 | [提交 Bug](https://github.com/jack1231222/codex-quota-monitor/issues/new?template=bug.yml) · [反馈指南](docs/FEEDBACK.md) |
| 报告安全问题 | [安全政策](SECURITY.md) |

Issues 是公开的。请勿上传账号信息、密钥、真实日志或数据库。

[更新日志](CHANGELOG.md) · [全部版本](https://github.com/jack1231222/codex-quota-monitor/releases) · [免费使用许可](FREE_USE_LICENSE.md) · [第三方声明](THIRD_PARTY_NOTICES.md)

本仓库分发应用及文档，源码不公开。独立项目，与 OpenAI 无隶属、赞助或背书关系。
