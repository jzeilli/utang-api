FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
ARG GIT_SHA=local
ENV GIT_SHA=$GIT_SHA
USER node
CMD ["node", "src/server.js"]
