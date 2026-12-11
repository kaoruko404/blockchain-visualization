# 区块链可视化项目

三亚学院《区块链技术与设计》（数经2402）平时作业项目一。

一个基于 Node.js 的迷你联盟链：三个角色节点（海外供应商 / 保税物流仓 / 自贸港海关）通过 TCP 组建 P2P 网络，PoW 工作量证明出块，账本以 JSON 文件本地持久化；前端用 Vue3 + Vite 可视化展示区块链数据。

## 目录结构

```
qukuailianluodi/
├── blockchaindemo/        # 自研链（Node.js）
│   ├── index.js           # 入口：解析 --juese/--p2p/--api/--peers 启动参数
│   ├── Block.js           # 区块数据结构
│   ├── Blockchain.js      # 区块链核心：PoW 挖矿、校验、链替换同步
│   ├── P2p.js             # P2P 网络：TCP 连接、消息协议、广播同步
│   ├── messages.js        # P2P 消息构造
│   ├── messages-type.js   # P2P 消息类型常量
│   ├── bendiCunchu.js     # 本地账本 JSON 持久化
│   ├── jiedianFuwu.js     # 节点 HTTP API（nodeinfo/blocks/mineBlock/peers/sync）
│   ├── shuruShanglian.js  # 交互式录入溯源信息并上链
│   ├── cli.js             # Vorpal 命令行（connect/mine/blockchain/peers...）
│   ├── test-p2p.js        # P2P 模块单元测试
│   └── mine-demo.js       # 通过 API 写入示例溯源数据（演示用）
└── fontend/               # 前端可视化（Vue3 + Vite + axios）
    └── src/components/BlockList.vue   # 节点发现 + 区块可视化
```

## 快速开始

### 1. 启动三个节点（各开一个终端）

```bash
cd blockchaindemo
npm install

npm run node:gongyingshang   # 供应商  p2p 2727 / api 3001
npm run node:wuliu           # 物流仓  p2p 2728 / api 3002
npm run node:haiguan         # 海关    p2p 2729 / api 3003
```

### 2. 录入溯源数据上链（新开一个终端）

```bash
npm run shuru
```

按提示选择节点、输入溯源码 / 商品 / 环节 / 地点，数据会挖矿上链并自动同步到其余两个节点。

### 3. 启动可视化前端

```bash
cd fontend
npm install
npm run dev        # 打开 http://127.0.0.1:5173
```

页面会自动扫描 3001~3003 端口发现在线节点，轮询展示整条区块链。

## HTTP API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET  | /nodeinfo | 节点信息（角色、块高、邻居数、校验结果） |
| GET  | /blocks | 完整区块链 |
| GET  | /validate | 校验整条链完整性 |
| POST | /mineBlock | 挖矿上链（body: `{"data": ...}`） |
| GET  | /peers | 已连接的 P2P 邻居 |
| POST | /addPeer | 连接新邻居（`{"host","port"}` 或 `{"peer":"host:port"}`） |
| POST | /sync | 向邻居请求同步 |

## 技术要点

- **PoW**：难度 3（哈希前 3 位为 0），nonce 递增遍历
- **P2P 同步**：NDJSON 按行拆包，握手交换监听端口；收到更新块可衔接则追加，否则请求整链按「最长有效链」替换，支持本地账本被篡改后的恢复
- **持久化**：每个节点的账本保存在 `blockchaindemo/data/chain-<p2p端口>.json`
