FROM node:22-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
      ffmpeg yt-dlp ca-certificates fonts-dejavu-core \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --omit=dev --no-audit --no-fund
COPY src ./src
COPY assets ./assets
ENV NODE_ENV=production PORT=8080 PEACE_DATA=/data/peace.json PEACE_CREDS=/data/.creds
EXPOSE 8080
CMD ["node", "--max-old-space-size=128", "--max-semi-space-size=4", "src/whatsapp.js"]
