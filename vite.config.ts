import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 8000,   // ← 新增
    open: true,   // 可选：启动后自动打开浏览器
  },
})