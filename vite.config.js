import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 设置 base 为仓库名以便 GitHub Pages 正确加载资源；
// 如果部署到自定义域名或腾讯云托管根路径，可改为 '/'
export default defineConfig({
  plugins: [react()],
  base: process.env.DEPLOY_BASE || '/funnyIdol/',
  server: { host: true, port: 5173 },
  preview: { host: true, port: 3000 }
})
