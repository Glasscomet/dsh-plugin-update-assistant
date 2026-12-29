# 插件更新助手

为 DSH 增加插件更新检查、更新数量通知和快捷更新入口，并在 **插件** 页面提供逐个更新与一键更新全部。

npm 包名：[`dsh-plugin-update-assistant`](https://www.npmjs.com/package/dsh-plugin-update-assistant) · GitHub：[Glasscomet/dsh-plugin-update-assistant](https://github.com/Glasscomet/dsh-plugin-update-assistant)

## 安装

在 DSH 的 **插件** 页面选择 **添加插件**，输入 `dsh-plugin-update-assistant` 安装并启用。也可以使用 CLI：

```sh
dsh plugin --profile desktop add dsh-plugin-update-assistant
```

要求 DSH `^0.4.0-rc.2`。插件本身没有第三方运行时依赖。

## 界面入口

- **插件更新标签页**：打开侧栏的「插件」，切到「插件更新」标签页，可以查看检查状态、每个第三方插件的版本状态，以及「一键更新全部」。
- **插件详情页**：打开任一从 npm 仓库安装的第三方插件详情页，页头操作区会显示该插件的「更新」按钮。
- **顶部通知**：启动后发现可更新插件时，页面顶部会提示可更新的数量；点击「查看更新」会打开第一个可更新插件的详情页并聚焦它的「更新」按钮。

## 功能

- **启动自动检查**：DSH 启动并加载页面后，自动检查当前配置（profile）里从 npm 仓库安装的第三方插件是否有更新。
- **更新通知**：发现可更新插件时，页面顶部会提示可更新的插件数量；点击「查看更新」会打开插件页并进入第一个可更新插件的详情页，同时把键盘焦点移到它的「更新」按钮上。
- **单个更新**：插件的详情页头，以及「插件更新」标签页的每一行，都会显示「更新」按钮。只有存在可安装的更新时按钮才可点击；点击后立即通过 DSH 内置的插件管理器把该插件更新到最新可用版本。更新成功后短暂显示「已更新」，重新检查后恢复为不可点击的「更新」。
- **一键更新全部**：「插件更新」标签页顶部显示检查结果和「一键更新全部」按钮。存在可更新插件时可点击，插件会按顺序逐个更新；更新期间按钮和通知会显示当前进度，全部结束后汇报成功和失败数量。
- **待重启提醒**：如果内置插件管理器报告某项更新需要重启 DSH 才生效，对应行会一直显示「需重启」，标签页顶部也会持续提示待重启数量；这些提示不会随通知自动消失，直到重启或重新加载页面。

## 如何判定“有更新”

检查直接调用 DSH 内置的 `pluginManager.listVersions`，更新调用 `pluginManager.updateBundle`，因此沿用官方规则：

- 只检查从 npm 仓库安装、由配置管理的第三方 bundle。
- 取高于当前安装版本的最新正式版：必须仍声明为 bundle，兼容当前 DSH，且未被标记为预发布或已弃用。
- 仅有不兼容的新版本时不会提示更新，也不会尝试安装。
- 更新由官方插件管理器校验、安装、加载并在失败时回滚；DSH 开启 HMR 时通常立即生效，需要重启的更新会在通知、标签页和对应行上说明。DSH 未开启 HMR 时，管理器会直接报告需要重启。

## 使用

安装并启用后无需额外操作。启动完成检查后：

1. 若发现更新，页面顶部显示「发现 N 个插件可以更新」。
2. 打开侧栏的「插件」，切到「插件更新」标签页查看检查结果与插件列表；也可以直接打开某个第三方插件的详情页。
3. 点击单个「更新」只更新该插件；点击「一键更新全部 (N)」依次更新全部可更新插件。

更新在后台进行，可以继续使用 DSH；顶部通知会展示当前正在更新的插件及最终结果。若某次更新失败，会显示失败数量和原因，其余插件仍会继续尝试。出现「需重启」提示时，请正常退出并重新启动 DSH，让新安装的插件代码生效。

## 许可证

[MIT](LICENSE)

## 适用范围与限制

- 只检测 npm 仓库中已安装的第三方插件。DSH 内置 / 官方随版本附带的插件、本地路径或 `link:` 插件、Git / tarball 安装的插件不使用这套版本列表，因此不会显示可点击的更新按钮。
- 本插件本身以本地目录安装时同样不会被检查；发布到 npm 仓库后才可纳入。
- 不自动批准依赖的构建脚本。若新版本需要批准构建脚本，更新会失败并报告原因；请按 DSH 插件详情页的提示手动处理后再更新。
- 检查在每次页面启动 / 重载时执行一次，并在其他插件管理操作完成后刷新结果；没有额外的后台定时轮询。
- 「需重启」是当前页面对本次运行中更新的记录，不会在页面重载后保留。重载后若仍有更新可安装，按钮仍会正常显示；要确认更新是否已生效，请重启 DSH。
- 多个浏览器窗口连接到同一 Host 时，各自独立检查并显示通知；实际更新由 Host 的插件管理器串行执行。
- 内置插件页自带的版本检查与本插件的检查彼此独立；本插件只调用内置插件管理器执行更新，不绕过其兼容性校验、回滚或构建脚本审批。

## 实现说明

本包包含一个空的 Host 插件入口（让 DSH 识别 bundle 并挂载浏览器端模块）和一个浏览器端插件。浏览器端使用 DSH 的 `locale`、`remote.pluginManager` 与 `slots` 服务，不依赖任何第三方运行时包。它只使用插件页公开的扩展点：通过 `shell.overlay` 显示通知，通过 `plugins.tab` 注册「插件更新」标签页，通过 `plugins.detail.actions` 在插件详情页头提供更新按钮；检查与更新仍复用内置插件管理器。插件停用或重载时会随 slot 注销移除界面与监听器，不修改内置页面的组件树、DOM 或状态。

---

# Plugin update assistant

Checks installed plugins for updates at startup, reports how many have updates, and adds Update buttons on plugin detail pages plus a **Plugin updates** tab with **Update all**. **View updates** in the notification opens the first updateable plugin's detail page and focuses its Update button. Updates reported as requiring a restart remain marked **Restart**, with a persistent reminder in the tab. It reuses DSH's official `pluginManager.listVersions` and `updateBundle` RPCs, so compatibility checks, rollback and reload behavior follow the host. Only npm-registry-installed third-party bundles with a newer compatible stable release are offered; built-in, local/link, Git and tarball installations are left to their existing management path.
