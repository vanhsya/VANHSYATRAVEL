# Vanhsya backend (Express + WebSocket voice + Gemini + SQLite)
# Persistent Node host (Render / Railway / Fly.io / Cloud Run).
# Vercel cannot run this (no persistent WebSocket / read-only FS).
FROM node:24-slim

WORKDIR /app
ENV NODE_ENV=production

# Install dependencies (build needs devDeps like vite/typescript)
COPY package.json package-lock.json ./
RUN npm ci

# Copy source and build the Vite frontend
COPY . .
RUN npm run build

# Persist the SQLite DB on a mounted volume (Render/Railway disk -> /app/data)
VOLUME ["/app/data"]

EXPOSE 3000
CMD ["node", "server.ts"]