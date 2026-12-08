FROM node:22-slim AS dev

WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

COPY package.json ./
COPY backend/package*.json ./backend/
COPY student-web/package*.json ./student-web/
COPY student-mobile/package*.json ./student-mobile/

RUN npm --prefix backend install && npm --prefix student-web install && npm --prefix student-mobile install

COPY backend ./backend
COPY student-web ./student-web
COPY student-mobile ./student-mobile

EXPOSE 4000 5174 8081

CMD ["npm", "--prefix", "backend", "run", "dev"]
