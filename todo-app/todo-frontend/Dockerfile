FROM node:20 AS build-stage

WORKDIR /usr/src/app

COPY . .

ENV VITE_BACKEND_URL="http://localhost:8080/api/"

RUN npm ci

FROM build-stage AS test-stage

RUN npm test

FROM test-stage AS production-build

RUN npm run build

FROM nginx:1.25-alpine
COPY --from=production-build /usr/src/app/dist /usr/share/nginx/html
