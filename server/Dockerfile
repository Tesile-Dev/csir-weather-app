# ============================================
# CSIR Weather Dashboard — Server
# Node.js + Express API & MQTT Publisher
# ============================================

FROM node:20-alpine

WORKDIR /app

# Copy dependency files first (layer caching)
COPY package.json package-lock.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy compiled source (we build before Docker, or use ts build)
COPY . .

# Build TypeScript
RUN npm install typescript --save-dev && npm run build && npm remove typescript

# Expose API port
EXPOSE 3001

# Start the server
CMD ["node", "dist/index.js"]
