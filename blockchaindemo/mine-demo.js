// 通过节点 HTTP API 写入一条溯源数据并挖矿上链（UTF-8 安全）
const api = process.argv[2] || 'http://127.0.0.1:3001';
const data = JSON.parse(process.argv[3]);

fetch(`${api}/mineBlock`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ data })
})
  .then(async (res) => {
    const json = await res.json();
    if (!res.ok) {
      console.error('上链失败:', json);
      process.exit(1);
    }
    console.log(`上链成功 区块 #${json.index} hash: ${json.hash}`);
  })
  .catch((err) => {
    console.error('请求失败:', err.message);
    process.exit(1);
  });
