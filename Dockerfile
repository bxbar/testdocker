FROM node:alpine

WORKDIR /app

COPY . .

RUM npm install

EXPOSE 3002

CMD node server.js