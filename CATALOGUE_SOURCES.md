# 目录核查记录（#30、#31）

本批次核对 57 项。点击 ID 查阅上游说明，版本链接指向本次选取的发行标签。优先采用 Releases API 未标记为预发布的版本，使用发行订阅时保留标签中的预发布标识。版本号省略前导 v 与项目名前缀。无标签时仅采用明确的自述版本或保留原投稿。

「—」表示尚未确认，不能据此认定无依赖。外部安装要求附在目录数据中。未从模组、加载器或运行时版本推断游戏版本。KernelFix 和 MainMenuMusicReplacer 的 5.3.4 来自原投稿，版本对象仍待作者确认。部分源仓库仅有项目页。

| 项目 | 模组版本 | 游戏版本 | 主要标签 | 依赖 | 核查说明 |
|---|---|---|---|---|---|
| [coreutilshn](https://github.com/MEMZ-CHROER/CoreutilsHN#readme) | [1.2.0](https://github.com/MEMZ-CHROER/CoreutilsHN/releases/tag/v1.2.0) | — | Commands | BepInEx | CSEL 为软依赖 |
| [hacknet-connected-hnc](https://github.com/LDTchara/Hacknet-Connected#readme) | [1.0.0](https://github.com/LDTchara/Hacknet-Connected/releases/tag/v1.0.0) | — | Multiplayer | hacknet-pathfinder, .NET 8 Runtime (Terminal host) | DLC 仅见于示例，.NET 8 限 Terminal host |
| [taxcrewlink](https://github.com/CTEHAW/TAXCrewLink#readme) | — | — | Multiplayer | — | tag 无明确版本 · [发行记录](https://github.com/CTEHAW/TAXCrewLink/releases) |
| [hack-on-net-hacklinks](https://github.com/Spartan322/Hack-On-Net#readme) | — | — | Multiplayer | — | [发行记录](https://github.com/Spartan322/Hack-On-Net/releases) |
| [hacknetap-hacknet-archipelago](https://github.com/AutumnRivers/HacknetAP#readme) | [1.0.3](https://github.com/AutumnRivers/HacknetAP/releases/tag/1.0.3) | — | Archipelago | hacknet-pathfinder, Hacknet APWorld (world generation) | APWorld 用于生成世界 |
| [stuxnethn](https://github.com/AutumnRivers/StuxnetHN#readme) | [1.3.1](https://github.com/AutumnRivers/StuxnetHN/releases/tag/1.3.1) | — | Missions | hacknet-pathfinder, Hacknet - Labyrinths |  |
| [zerodaytoolkit-0dtk](https://github.com/prodzpod/ZeroDayToolKit#readme) | [1.0.4](https://github.com/prodzpod/ZeroDayToolKit/releases/tag/1.0.4) | — | Commands | hacknet-pathfinder |  |
| [xmod](https://github.com/tenesiss/Hacknet-Pathfinder-XMOD-Dev#readme) | [0.3.1](https://github.com/tenesiss/Hacknet-Pathfinder-XMOD-Dev/releases/tag/v0.3.1) | — | Ports | — | 跳过预发布 v1.0 |
| [galago](https://github.com/reeeeemo/Galago#readme) | [1.0.4](https://github.com/reeeeemo/Galago/releases/tag/v1.0.4) | — | Ports | hacknet-pathfinder |  |
| [kernelextensions](https://github.com/LDTchara/KernelExtensions#readme) | [0.7.0](https://github.com/AprilCrystal/Hacknet-Pathfinder-Mod-Catalogue/pull/11) | — | Utilities | hacknet-pathfinder, Hacknet - Labyrinths | Pathfinder 5.3.4+ · 保留原投稿 0.7.0（Nightly） |
| [taxcore](https://github.com/Dsl114514/TAXCore#readme) | [2.0.0](https://github.com/Dsl114514/TAXCore/releases/tag/TAXCore-V2.0.0) | — | Video | hacknet-pathfinder |  |
| [tempestgadgets](https://github.com/RSNongyao/TempestGadgets#readme) | [0.2.1](https://github.com/RSNongyao/TempestGadgets/releases/tag/0.2.1) | — | Ports | hacknet-pathfinder | 0DTK 仅见于 VPN 功能 |
| [luminousgallery](https://github.com/Luminous-BitLiu/LuminousGallery#readme) | [1.0-MOD](https://github.com/Luminous-BitLiu/LuminousGallery#readme) | — | Ports | hacknet-pathfinder |  |
| [binary01](https://github.com/Dsl114514/Binary01#readme) | — | — | Ports | hacknet-pathfinder | 0DTK 用于特定程序，Binary01 不是明确版本 · [发行记录](https://github.com/Dsl114514/Binary01/releases) |
| [kt0startup](https://github.com/Err0r233/Hacknet-Pathfinder-KT0Startup#readme) | [1.2.1](https://github.com/Err0r233/Hacknet-Pathfinder-KT0Startup/releases/tag/v1.2.1) | — | Ports | hacknet-pathfinder | 灵感来源不算前置 |
| [srporttoolkit](https://github.com/HNZQG/SRPortToolkit#readme) | — | — | Ports | hacknet-pathfinder | [发行记录](https://github.com/HNZQG/SRPortToolkit/releases) |
| [lunarospathfinder](https://github.com/AutumnRivers/LunarOSPathfinder#readme) | — | — | Daemon | hacknet-pathfinder | Pathfinder 5.3.0 · [发行记录](https://github.com/AutumnRivers/LunarOSPathfinder/releases) |
| [hollow-zero](https://github.com/AutumnRivers/HollowZero#readme) | — | — | Roguelike | — | [发行记录](https://github.com/AutumnRivers/HollowZero/releases) |
| [worldhack](https://github.com/Yekong995/HacknetMod#readme) | [2.1.0](https://github.com/Yekong995/HacknetMod/releases/tag/v2.1.0) | — | Ports | hacknet-pathfinder |  |
| [autohack](https://github.com/High-cla/Hacknet-AutoHack#readme) | [1.45.0](https://github.com/High-cla/Hacknet-AutoHack/releases/tag/v1.45.0) | — | Automation | hacknet-pathfinder | KernelFix 可选 |
| [aptmod](https://github.com/HacknetApex/Apt--Hacknet-Pathfinder-MOD#readme) | — | — | Packages | hacknet-pathfinder | 仅部分包需要 DLC · [发行记录](https://github.com/HacknetApex/Apt--Hacknet-Pathfinder-MOD/releases) |
| [burpsuite-mod](https://github.com/HacknetApex/Burpsuite----Hacknet-Pathfinder-MOD#readme) | — | — | Proxy | hacknet-pathfinder | [发行记录](https://github.com/HacknetApex/Burpsuite----Hacknet-Pathfinder-MOD/releases) |
| [csel-extension](https://github.com/MEMZ-CHROER/CSEL-MOD#readme) | [1.9.0](https://github.com/MEMZ-CHROER/CSEL-MOD/releases/tag/v1.9.0) | — | Commands | BepInEx 5, Harmony 2 |  |
| [kernel-upgrade](https://github.com/Fayti1703/Hacknet-Kernel-Upgrade#readme) | — | — | Gameplay | hacknet-pathfinder | [发行记录](https://github.com/Fayti1703/Hacknet-Kernel-Upgrade/releases) |
| [schizonet](https://github.com/markverb1/SchizoNet) | — | — | Themes | — | [发行记录](https://github.com/markverb1/SchizoNet/releases) |
| [project-eclipse](https://github.com/NORTCHOT/project-eclipse#readme) | — | — | Pathfinder | hacknet-pathfinder | [发行记录](https://github.com/NORTCHOT/project-eclipse/releases) |
| [kernelfix](https://github.com/LDTchara/KernelFix#readme) | [1.3.0](https://github.com/LDTchara/KernelFix/releases/tag/v1.3.0) | 5.3.4 | Fixes | hacknet-pathfinder | 保留原投稿兼容字段 |
| [hacknetaccess](https://github.com/zersiax/HacknetAccess#readme) | [0.1.1-alpha](https://github.com/zersiax/HacknetAccess/releases/tag/v0.1.1-alpha) | — | Accessibility | hacknet-pathfinder | Pathfinder 5.3.4 · 按发行页标记排除预发布，保留 alpha 后缀 |
| [hacknetime](https://github.com/LDTchara/HacknetIME#readme) | [1.0.1](https://github.com/LDTchara/HacknetIME/releases/tag/v1.0.1) | — | IME | hacknet-pathfinder |  |
| [hacknetfontreplace](https://github.com/fengxu-30338/HacknetFontReplace#readme) | [1.0.2](https://github.com/fengxu-30338/HacknetFontReplace/releases/tag/1.0.2) | — | Fonts | hacknet-pathfinder | 辅助编辑器可选 |
| [hacknet-irc-enhancements](https://github.com/LDTchara/Hacknet-IRC-Enhancements#readme) | [1.0.3](https://github.com/LDTchara/Hacknet-IRC-Enhancements/releases/tag/v1.0.3) | — | IRC | hacknet-pathfinder | TAXCore 为软依赖 |
| [hacknetirclink](https://github.com/abluescarab/HacknetIRCLink#readme) | — | — | IRC | hacknet-pathfinder | [发行记录](https://github.com/abluescarab/HacknetIRCLink/releases) |
| [mainmenumusicreplacer](https://github.com/LDTchara/Hacknet-MainMenuMusicReplacer#readme) | [1.0.0](https://github.com/LDTchara/Hacknet-MainMenuMusicReplacer/releases/tag/v1.0.0) | 5.3.4 | Music | hacknet-pathfinder | 保留原投稿兼容字段 |
| [hnextensionsearch](https://github.com/AutumnRivers/HNExtensionSearch#readme) | [1.0.0](https://github.com/AutumnRivers/HNExtensionSearch/releases/tag/1.0.0) | — | Search | BepInEx |  |
| [alias-mod](https://github.com/abluescarab/hacknet-AliasMod#readme) | [5.0](https://github.com/abluescarab/hacknet-AliasMod/releases/tag/v5.0) | — | Commands | hacknet-pathfinder |  |
| [hacknetrichpresence](https://github.com/Windows10CE/HacknetRichPresence#readme) | [1.0](https://github.com/Windows10CE/HacknetRichPresence/releases/tag/1.0) | — | Discord | hacknet-pathfinder |  |
| [scrollablewarningmod](https://github.com/HacknetApex/ScrollableWarningMod-Pathfinder-HacknetMOD#readme) | — | — | UI | hacknet-pathfinder | [发行记录](https://github.com/HacknetApex/ScrollableWarningMod-Pathfinder-HacknetMOD/releases) |
| [linuxlogin](https://github.com/HacknetApex/LinuxLogin-Hacknet-Pathfinder-MOD#readme) | — | — | UI | hacknet-pathfinder | [发行记录](https://github.com/HacknetApex/LinuxLogin-Hacknet-Pathfinder-MOD/releases) |
| [fastosstartupmod](https://github.com/oxygencraft/FastOSStartupMod#readme) | [1.0](https://github.com/oxygencraft/FastOSStartupMod/releases/tag/1.0) | — | Startup | — |  |
| [rtsp-wallpaper](https://github.com/AprilCrystal/Hacknet-RtSp-Wallpaper#readme) | — | — | Wallpaper | — | FFmpeg 仅用于制备素材 · [发行记录](https://github.com/AprilCrystal/Hacknet-RtSp-Wallpaper/releases) |
| [hacknethotreplace](https://github.com/fengxu-30338/HacknetHotReplace#readme) | [1.0.4](https://github.com/fengxu-30338/HacknetHotReplace/releases/tag/v1.0.4) | — | Development | hacknet-pathfinder |  |
| [hacknetextensioni18n](https://github.com/fengxu-30338/HacknetExtensioni18n#readme) | [1.0.1](https://github.com/fengxu-30338/HacknetExtensioni18n/releases/tag/1.0.1) | — | Localization | hacknet-pathfinder |  |
| [webview2forhacknet](https://github.com/fengxu-30338/Webview2ForHacknet#readme) | [1.0.1](https://github.com/fengxu-30338/Webview2ForHacknet/releases/tag/v1.0.1) | — | WebView2 | hacknet-pathfinder, Microsoft Edge WebView2 |  |
| [hacknetthemeeditor](https://github.com/AutumnRivers/HacknetThemeEditor#readme) | [1.0.2](https://github.com/AutumnRivers/HacknetThemeEditor/releases/tag/1.0.2) | — | Themes | — |  |
| [rtspfileeditor](https://github.com/AprilCrystal/Hacknet-Mod-RtSpFileEditor#readme) | [1.2](https://github.com/AprilCrystal/Hacknet-Mod-RtSpFileEditor/releases/tag/v1.2) | — | Files | — |  |
| [debugmod](https://github.com/oxygencraft/DebugMod#readme) | [1.7.5b](https://github.com/oxygencraft/DebugMod/releases/tag/1.7.5b) | — | Debugging | hacknet-pathfinder |  |
| [debugfinder](https://github.com/Fayti1703/Hacknet-deBugFinder#readme) | [0.7.1](https://github.com/Fayti1703/Hacknet-deBugFinder/releases/tag/rel-v0.7.1) | — | Debugging | hacknet-pathfinder |  |
| [hnpf-mcp](https://github.com/LDTchara/HNPF-MCP#readme) | [0.2.0](https://github.com/LDTchara/HNPF-MCP#readme) | — | MCP | hacknet-pathfinder | 版本指 bridge/server，连接器为 0.4.0 |
| [hacknetpathfinderbridge](https://github.com/AprilCrystal/HacknetPathfinderBridge#readme) | — | — | MCP | hacknet-pathfinder, .NET 10 Runtime (Host) | .NET 10 限 Host · [发行记录](https://github.com/AprilCrystal/HacknetPathfinderBridge/releases) |
| [variablevixen-hacknetmods](https://github.com/VariableVixen/HacknetMods) | — | — | Plugins | — | 单插件标签不代表合集 · [发行记录](https://github.com/VariableVixen/HacknetMods/releases) |
| [hnplugin](https://github.com/geekkid1/HNPlugin) | — | — | Daemon | — | [发行记录](https://github.com/geekkid1/HNPlugin/releases) |
| [gatekeeper-protocol](https://github.com/DeveloperZo/hacknet_gatekeeper_protocol#readme) | — | — | Roguelike | hacknet-pathfinder, zerodaytoolkit-0dtk | Pathfinder 5.3.2+ · DLC 仅推荐 · [发行记录](https://github.com/DeveloperZo/hacknet_gatekeeper_protocol/releases) |
| [hacknet-pathfinder](https://github.com/Arkhist/Hacknet-Pathfinder#readme) | [5.3.4](https://github.com/Arkhist/Hacknet-Pathfinder/releases/tag/v5.3.4) | — | API | — |  |
| [pathfinder-net9](https://github.com/MEMZ-CHROER/Pathfinder.net9#readme) | — | — | .NET9 | — | .NET 9 为目标环境 · [发行记录](https://github.com/MEMZ-CHROER/Pathfinder.net9/releases) |
| [modmanager](https://github.com/abluescarab/hacknet-ModManager#readme) | [1.0.0-alpha](https://github.com/abluescarab/hacknet-ModManager/releases/tag/v1.0.0-alpha) | — | Management | — | 独立管理器 |
| [vrift](https://github.com/XeraFang-Solutions/VRift#readme) | [2.1.1](https://github.com/XeraFang-Solutions/VRift/releases/tag/v2.1.1) | — | Editor | — | 编辑器支持的插件不作为前置 |
| [namespacefix](https://github.com/AprilCrystal/NameSpaceFixForHacknet#readme) | — | — | Fixes | hacknet-pathfinder | 仅有 R1 标签，不推断语义版本 · [发行记录](https://github.com/AprilCrystal/NameSpaceFixForHacknet/releases) |
