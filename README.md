# Florr.io Wave · 2022-10-30

基于 2022-10-30 原版客户端的独立 Wave 复刻。保留原版 `client.js` / `client.wasm`，
使用 C++20 服务端实现联机、战斗、波次和存档。

## 当前功能

- Garden、Desert、Ocean 波次玩法，支持最多四人小队、公开匹配、邀请和断线重连。
- 45 种花瓣、35 个怪物 ID，覆盖 Common–Mythic 六个稀有度，支持掉落、装备、制作和图鉴。
- Rare+ 蚁穴独立内部场景；等级 15 解锁独立 PvP，使用单独匹配和排行榜。
- SQLite 持久存档，保存库存、装备、等级及各场景最高波次。

部分数值与行为采用本地复刻参数，完整历史校准仍在进行。具体边界见
[行为核查清单](docs/behavior-review-20221030.md)与[场景规则](docs/w5-scenarios-20221030.md)。

## 快速启动

需要 Node.js 22+、CMake 3.20+、C++20 编译器、Python 3、SQLite3 开发库和线程库。
首次构建会下载锁定版本的 Boost 头文件依赖。

从仓库根目录执行：

```sh
npm ci
npm run dev -- --snapshot "$PWD/reference/20221030"
```

开发入口会自动构建 `wave_host_dev`，打开终端输出的地址即可游玩，默认端口为 `8478`。
客户端快照位于 `reference/20221030/`，启动时会校验原件哈希。

右下角“存档调试 · DEV”可修改当前访客的花瓣库存、XP、等级和各场景最高波次；
保存后刷新界面。正式宿主不包含此面板及其接口。

## 常用配置与存档

参数可追加到 `npm run dev --` 或 `npm start --` 后：

| 参数 | 环境变量 | 用途 |
| --- | --- | --- |
| `--snapshot PATH` | `WAVE_SNAPSHOT` | 原版客户端快照目录 |
| `--rotation desert\|ocean` | `WAVE_ROTATION` | 轮换场景，默认 Desert |
| `--database PATH` | `WAVE_DATABASE` | SQLite 存档路径 |
| `--native-dir PATH` | `WAVE_NATIVE_DIR` | 原生构建目录，默认 `build/wave/native` |
| `--port PORT` | — | 本地监听端口 |

原版菜单提供 Garden 和一个 Desert/Ocean 共用槽位；切换轮换场景需重启宿主：

```sh
npm run dev -- --snapshot "$PWD/reference/20221030" --rotation ocean
```

默认数据库：

- 开发服：`build/wave/saves/profiles.sqlite3`
- 本地正式宿主（`npm start`）：`build/wave/preview/saves/profiles.sqlite3`

三个 PvE 场景共享访客存档，最高波次分别记录。访客凭证保存在浏览器 `localStorage` 的
`cp6_player_id`；清除浏览器数据会丢失自动恢复凭证，不同域名使用独立的浏览器存储。
重启宿主会保留已提交的存档，正在进行的对局不跨进程恢复。

## 构建、测试与部署

```sh
npm run build
npm test
npm run test:faces # 原版浏览器：攻击/防御表情、松开恢复与四方向瞳孔

# 启动正式宿主，默认端口 8480。
npm start -- --snapshot "$PWD/reference/20221030"
```

构建产物位于 `build/wave/`，验收报告位于 `reports/wave/`。浏览器回归需要 Chromium，
可通过 `CHROME_PATH` 或测试脚本的 `--browser` 指定。

已有 macOS / Caddy 部署环境时，使用 `npm run deploy:wave` 更新当前工作区版本。
首次部署、存档备份、容量配置和公网验收见[部署指南](deploy/README.md)。

## 详细文档

- [目录与行为](docs/catalog-20221030.md) · [完整数值表](docs/client-tooltips-20221030.md)
- [存档事务](docs/store-20221030.md) · [战斗与经济](docs/economy-application-20221030.md)
- [协议与联机验收](docs/economy-wire-20221030.md) · [客户端 UI](docs/client-ui/README.md)
- [开发计划与阶段记录](goals/README.md)
