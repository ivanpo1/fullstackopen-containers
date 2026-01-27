FROM node:22-alpine AS build-stage

WORKDIR /usr/src/app

COPY . .

RUN npm ci

FROM build-stage AS production-build

RUN npm run build

FROM nginx:1.25-alpine
COPY --from=production-build /usr/src/app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf