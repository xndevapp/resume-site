# syntax=docker/dockerfile:1
# Single container: builds the frontend, then runs one Node server that serves
# both the static site AND the private /api/contacts endpoint.

# ---- build stage ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- run stage ----
FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080
# Build version is injected by CI (see .github/workflows/docker.yml) and surfaced
# as an image label + env for traceability. Defaults to "dev" for local builds.
ARG BUILD_VERSION=dev
ENV BUILD_VERSION=${BUILD_VERSION}
LABEL org.opencontainers.image.version=${BUILD_VERSION} \
      org.opencontainers.image.source=https://github.com/xndevapp/resume-site
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
COPY server ./server
EXPOSE 8080
# Container health probe — hits the unauthenticated /health endpoint with Node's
# built-in fetch (always present; no curl/wget needed). Standard defaults.
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||8080)+'/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
# Provide contacts via env at runtime (recommended), e.g.:
#   -e CONTACT_EMAIL=... -e CONTACT_PHONE=... -e CONTACT_TELEGRAM=... -e CONTACT_TELEGRAM_URL=...
CMD ["node", "server/index.mjs"]
