FROM node:26-alpine
WORKDIR /app
COPY package.json ./
COPY app ./app
EXPOSE 3000
CMD ["npm", "start"]
