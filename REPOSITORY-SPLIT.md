# 仓库拆分记录

拆分日期：2026-11-29（Asia/Shanghai）。

- 原仓库：`/Users/xcx0902/Documents/Github/florrio-oss`。
- 独立仓库：`/Users/xcx0902/Documents/Github/florrio-wave`。
- 原始 Wave 最新提交：`4b686197753d6dd78f53b21c2fc228f6b5d4aee8`。
- Wave 开发前的基线：`2f90eed945f2222f0f3a836c83dbdbd9863e27bb`。
- 保留 `2f90eed..4b68619` 的全部 42 个提交，原始哈希、作者、消息和父子关系不变。
- 为保持原始哈希，也保留这些提交所依赖的祖先历史；当前检出的文件仅包括 Wave 和必要的取证依赖。
- 在原始历史末尾新增独立仓库整理提交；未压缩为 init，也未重写 Wave 历史。
- GitHub 远端 `https://github.com/xcx0902/florrio-oss-dev.git` 不作修改。
- 新仓库未继承原仓库的 origin，避免误推到 OSS 仓库。

目录按最终要求扁平化：`wave/` 内全部内容上移至仓库根目录，`wave-goals/` 改为
`goals/`，`wave-reference/` 改为 `reference/`。`tools/protocol/` 与上移后的工具目录合并。
构建与历史报告继续位于 `build/wave/`、`reports/wave/`。存档和历史验证记录保留原始内容。
哈希锁定的证据 JSON 保留原始路径标签；验证器将这些标签映射到新目录后继续校验原始字节。
Wave 使用的 Boost 头文件与许可证已从原共享缓存复制到 `build/wave/_deps/boost-src/`；
各个 CMake 构建目录在新位置重新配置，主 Release 构建在新位置重新编译并测试。

原始文件摘要清单与验证结果位于被忽略的 `reports/wave/repository-split/`。
旧报告、调试符号或取证材料中的原仓库绝对路径属于历史记录，不作为当前构建依赖。

## 原始 Wave 提交

```text
3a4909046609ca341223aa5f3dcb71c7dfc03c5d wave dev
23c17e40ae68d9b97624894a44fb0751cc0c4003 wave W2
d06fc7b8bdb7dfee1bfbe7d3be66a2d9c9521d43 wave fixes
36f0c82be46d1145f82dfb173580b62f7239bacd wave fixes
df388a7a96c9e6389e8de62f1c4e7944687a4322 wave W3
db78298e57d20ed0cff023275d854ed3bb695376 extract data from client tooltips
b6ecb797fb5c8321c654b2831ed22c75c4daedfd add all petals & mobs
3601de58b8d903983056cf2a31acbc831893c437 wave fixes
5e4c2c197bc899cc52834dec6f035417f37b320a ignore pycache
96b64ff7e51673c9aab9b95a2aa3e8f7b140613b wave protocol and fixes
9b6416bc0712115866475bef57138137132fad1b update wave protocol
9b5d9adf046b0b762486fec16ff8e91d2c87f8b0 update wave protocol
ac4d024fc1cf6a09dd4b95245b0c89e6e3b39d5e update wave protocol and wave fixes
fad13eb3333c275427297af387f62f3ff89d44df wave fixes
ca6324f0e32775f8d763312f76842bceb6c785ac wave fixes
f28fb8e62e3b95b3499a34c53af15482f4a743e2 wave fixes
ad802a221557fd12d6733dfbf243a17905c8138f wave fixes
1848035341577def0f97b09dc8ed980e5aad744e wave fixes
179cd61bd8468fb04a9da2670f26f81afce6f9c1 wave squad fixes
3dbba7a5b16d0b33bfaf113944bfc0420c568fa7 wave squad fixes
e8e0b41039ecddab789170b0f2bc3b6eb99e8fcc add wave client-ui docs
cecc12298fbca05ba1c1de2c9bbfdfa450bee951 wave refactor
20a2ade5d18dab97f83b0b4c2798793eed2bd660 wave refactor and fixes
76018b2c413b413640c704a949e4274186a1f4f9 wave egg fixes + pretty generated catalog
3c8bb7c8c656d3a39633dc927f2e5767aa51eebc wave original desert/ocean switch; no additional DOM
127f73866231c10777a4ffbb7ecba98dc230fe6e wave xp balance and fixes
a03e6511c7364015c044b6103b4d35925a9b48bb wave preview deploy
cb69d4eb54ab80076c255e99a1ba1c3f58fac93a wave settings show user id
3a1dcd45494410c1ac11530ce27ebfc89679f623 wave mob movement update (sync from old version)
93ba25d613cc6caca5490d8976edc2745b173341 wave squad fixes and W4
aabb24b5844f46de3f72c58e61306a7f1684c545 update wave protocol
afbe199aeaa16ea3e7914fcd2507001a41aba56c wave rare+ ant hole & pvp & more dev options
43128bad93714ca12e1d8d16f886065bc893abed wave ant size fix
ee18ef94d52657fe48c347872c43d69255a21a5d wave pvp fixes
789a519ce8fd97d9b46c20e91696ee653cfaf561 wave Game Over fix
b84227a73d5bf13dbde35375a65d895d9b21caf3 wave ant hole: transfer everything to the hole position when hole closed
a7636a01b353d886d64f7016b5cf43a99d164b8d wave auto deploy tool
ec155ceb32b0e94c9280221613ef94598fe9215d wave rework ant hole close
037b52e67d1e01eb8bedf517617048d0237d373d wave rework ant hole
d3a52585cedd7fa6a2bbd4859f69d927cb99190a wave leaf/yucca fix
0359b732d418ad931e3f69055e8cf0c22ff1d50f wave sandstorm / desert centipede rework
4b686197753d6dd78f53b21c2fc228f6b5d4aee8 wave collected this run
```

## 验证说明

扁平化后重新配置各个 CMake 目录、编译 Release 与开发宿主，并执行原有原生和部署测试、
参考参数校验及临时 HTTP 宿主检查。完整结果保存在 `reports/wave/repository-split/`。
协议文档覆盖检查的 `0x8` 状态在原始仓库中已不一致（README 为 P，04/09 为 R）；
原始检查也以相同输出失败，此次保留该内容。

完整外部证据验证的 `w0.rules` 哈希也与旧 W0 清单不符；原仓库运行同一命令得到相同失败。
该证据文件及锁定的证据包在迁移前后字节一致；常规目录验证、自测和原生测试通过。

tooltip 全表文档的“待实现／已建模”状态也已落后于当前目录；原仓库 `tooltip-docs.py --check` 同样失败。
迁移仅调整文档中的路径，不改写原有实现状态记录。

最终验证：19 项 CTest、6 项部署脚本测试、W5 历史规则、原版浏览器加载、
协议引导、临时 HTTP 宿主、部署 dry-run 和全部工具模块语法检查通过。
原仓库本地 main 回到基线；为清除本地 Wave 历史引用，移除 origin/main 的本地缓存与 main 上游关联，
保留 origin URL 配置。GitHub 远端 main 不作任何修改；后续 fetch 仍会看到远端的 Wave 历史。
