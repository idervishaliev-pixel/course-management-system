
FROM node:18.18-alpine

WORKDIR /course-management-system

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
