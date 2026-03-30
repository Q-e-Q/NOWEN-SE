# NOWEN-SE - Dockerfile
# Copyright (c) 2024-2026 Q-e-Q
# https://github.com/Q-e-Q/NOWEN-SE

FROM node:20-alpine AS production

WORKDIR /app

# Install build dependencies
RUN apk add --no-cache ca-certificates nginx

# Install production dependencies for backend
COPY server/package*.json ./server/
RUN cd server && npm install --omit=dev && npm install -g tsx

# Copy backend source
COPY server/src ./server/src
COPY server/tsconfig.json ./server/

# Copy built frontend
COPY dist ./dist

# Copy nginx config
COPY nginx.conf /etc/nginx/http.d/default.conf

# Create data directory and safe backup directory
RUN mkdir -p /app/server/data /app/.nowen-safe

# Environment variables
ENV NODE_ENV=production

# Expose ports
EXPOSE 3000 3001

# Start script
COPY start.sh /app/start.sh
RUN sed -i 's/\r$//' /app/start.sh && chmod +x /app/start.sh

# Stop signal
STOPSIGNAL SIGTERM

CMD ["/app/start.sh"]
