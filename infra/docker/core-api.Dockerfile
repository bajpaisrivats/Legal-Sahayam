FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json ./
COPY shared/package.json shared/tsconfig.json ./shared/
COPY shared/types ./shared/types
COPY shared/constants ./shared/constants
COPY shared/validators ./shared/validators
COPY services/core-api/package.json services/core-api/tsconfig.json ./services/core-api/
COPY services/core-api/src ./services/core-api/src
RUN npm install
RUN npm run build -w shared
RUN npm run build -w services/core-api

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app ./
EXPOSE 4000
CMD ["node", "services/core-api/dist/index.js"]
