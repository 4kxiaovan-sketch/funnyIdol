# 腾讯云托管（CloudBase Run）部署镜像
# 多阶段构建：先用 Node 构建静态资源，再用 nginx 托管
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
# 腾讯云托管走根路径，base 设为 /
ENV DEPLOY_BASE=/
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
