FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Generate Prisma client library
RUN npx prisma generate

RUN npm run build

EXPOSE 5000

CMD ["npm", "run", "start"]
