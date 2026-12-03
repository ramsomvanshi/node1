
# ==================================
# Stage 1: Testing
# ==================================
FROM node:24-alpine AS testing

RUN apk update && apk upgrade --no-cache

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY eslint.config.js ./
COPY index.js ./
COPY tests ./tests

RUN npm run lint
RUN npm test


# ==================================
# Stage 2: Production
# ==================================
FROM node:24-alpine AS production

RUN apk update && apk upgrade --no-cache

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

RUN npm ci --omit=dev

COPY --from=testing /app/index.js ./index.js

EXPOSE 3000

CMD ["npm", "start"]
