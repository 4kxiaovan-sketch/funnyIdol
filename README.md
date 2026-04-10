# funnyIdol · 历史人物 × 游戏角色人格画像测试

基于 `ori.md`（v3.0）设计文档生成的 H5 单页应用。React + Vite 实现，15 题随机抽题 + 加权维度匹配。

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build     # 默认 base = /funnyIdol/（GitHub Pages）
DEPLOY_BASE=/ npm run build   # 部署到根路径（腾讯云托管 / 自定义域名）
```

## 部署到 GitHub Pages

1. 推送到 GitHub，仓库名保持为 `funnyIdol`（否则修改 `vite.config.js` 中的 `base`）。
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**。
3. push 到 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并发布。
4. 访问 `https://<你的用户名>.github.io/funnyIdol/`。

## 部署到腾讯云托管（CloudBase Run）

项目已提供 `Dockerfile` + `nginx.conf`，监听 `80` 端口，符合腾讯云托管要求。

方式一：**从 GitHub 直接部署**
1. 腾讯云控制台 → 云开发 CloudBase → 云托管 → 新建服务。
2. 代码来源选 GitHub，授权后选择本仓库、`main` 分支。
3. 构建方式：`Dockerfile`（默认根目录）。
4. 监听端口：`80`。
5. 点击部署，完成后会得到一个 `*.ap-shanghai.run.tcloudbase.com` 访问地址。

方式二：**本地镜像推送**
```bash
docker build -t funny-idol .
docker run -p 8080:80 funny-idol   # 本地验证
# 按腾讯云控制台提示 tag + push 到个人镜像仓库后部署
```

> 腾讯云托管走根路径，Docker 构建内已设置 `DEPLOY_BASE=/`，无需再改。

## 目录结构

```
.
├── index.html
├── src/
│   ├── main.jsx
│   ├── App.jsx          # 页面与流程（intro / quiz / result）
│   ├── data.js          # 题库 + 人物池 + 主题配色
│   └── styles.css
├── Dockerfile           # 腾讯云托管
├── nginx.conf
├── vite.config.js
└── .github/workflows/deploy.yml   # GitHub Pages
```

## 继续填充数据

- **题目**：目前 15 题，可按 `ori.md` 继续扩展到 45 题，结构见 `src/data.js` 的 `QUESTIONS`。
- **人物**：目前收录 ~13 人示例（含引爆型），填充到 100 人只需继续往 `FIGURES` 追加对象即可。字段：`id / name / emoji / source / role / punch / meme? / boom? / dimensions / like / unlike`。
- **主题色**：与 `ori.md` 第十节一致，`history / honor / eggy / boom` 四套。
```
o# funnyIdol
