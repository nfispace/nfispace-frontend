# syntax=docker/dockerfile:1

# ---- Dependencies ----
FROM node:22-alpine AS dependencies
WORKDIR /app
COPY package.json yarn.lock lerna.json eslint-common.js ./
COPY packages/secondary-nft/package.json ./packages/secondary-nft/
COPY packages/secondary-nft-uikit/package.json ./packages/secondary-nft-uikit/
RUN yarn install --frozen-lockfile --silent

# ---- Build ----
FROM node:22-alpine AS build
ARG BUILD_ID
ENV NEXT_PUBLIC_BUILD_ID=$BUILD_ID
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
COPY --from=dependencies /app ./
COPY . .
RUN yarn --cwd packages/secondary-nft build

# ---- Run ----
FROM node:22-alpine AS release
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
WORKDIR /app
COPY --from=build --chown=node:node /app/packages/secondary-nft/dist/standalone ./
COPY --from=build --chown=node:node /app/packages/secondary-nft/dist/static ./packages/secondary-nft/dist/static
COPY --from=build --chown=node:node /app/packages/secondary-nft/public ./packages/secondary-nft/public
USER node
EXPOSE 3000
CMD ["node", "packages/secondary-nft/server.js"]
