#FROM node:20.9.0-bullseye-slim
FROM node:22-alpine

#ENV VITE_BACKEND_URL="http://localhost:8080/api/"

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .


CMD ["npm", "run", "dev", "--", "--host"]