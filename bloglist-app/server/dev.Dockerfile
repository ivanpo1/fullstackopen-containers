#FROM node:20.9.0-bullseye-slim
FROM node:22-alpine

WORKDIR /usr/src/app

COPY . .

RUN npm install

CMD ["npm", "run", "dev", "--", "--host"]