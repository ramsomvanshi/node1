
# ==================================
# STAGE 1 - TESTING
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
# STAGE 2 - PRODUCTION
# ==================================
FROM node:24-alpine AS production

RUN apk update && apk upgrade --no-cache

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

# Install only production dependencies
# Remove npm after installation to eliminate
# vulnerable npm bundled packages from runtime image
RUN npm ci --omit=dev \
    && npm cache clean --force \
    && rm -rf /usr/local/lib/node_modules/npm \
    && rm -f /usr/local/bin/npm /usr/local/bin/npx \
    && test ! -e /usr/local/lib/node_modules/npm

COPY --from=testing /app/index.js ./index.js

EXPOSE 3000

CMD ["node", "index.js"]
