FROM node:22

WORKDIR /app

COPY package*.json ./
RUN npm install

# ✅ netcat-openbsd o‘rnatiladi
RUN apt-get update && apt-get install -y netcat-openbsd

COPY . .

RUN npm run build

COPY wait-for-it.sh ./wait-for-it.sh
RUN chmod +x ./wait-for-it.sh

EXPOSE 3000

CMD ["./wait-for-it.sh", "db", "5432", "--", "npm", "start"]
