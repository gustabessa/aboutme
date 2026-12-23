FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY public ./public
COPY src ./src
RUN npm run build

FROM nginx:stable-alpine
COPY --from=build /app/build/ /usr/share/nginx/html/
EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --retries=3 --start-period=30s \
  CMD ["busybox", "wget", "-q", "-O", "/dev/null", "-T", "4", "http://127.0.0.1/"]
