# Wave 移动参数的原始取证输入

`sp_server.wasm` 是 Wave 移动参数复验仍在使用的 World PvP 原始服务端快照，仅供只读取证。
SHA-256：`75e51b2c50c9f6ca6f3b5232a0a89b396f8b0c14c0268dceece87641aacbe46d`。

运行 `node tools/reference/world-pvp-movement.mjs --check`，使用独立探针复核已采用的参数。
原始 JSON 中的 `archive/tree/legacy/upstream/sp_server.wasm` 是历史来源标签；
工具实际从本目录读取原始字节，不依赖旧仓库或旧 `archive/` 目录。
