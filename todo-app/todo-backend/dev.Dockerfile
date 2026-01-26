FROM node:20.9.0-bullseye-slim

ENV NODE_ENV development

WORKDIR /usr/src/app

COPY . .

RUN npm install

CMD ["npm", "run", "dev", "--", "--host"]
