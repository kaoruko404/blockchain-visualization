import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

// 前端开发服务器：http://127.0.0.1:5173
// 区块链节点 API 由 BlockList.vue 直接访问 http://localhost:3001~3003（节点服务已开 cors）
export default defineConfig({
  plugins: [vue()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
});
