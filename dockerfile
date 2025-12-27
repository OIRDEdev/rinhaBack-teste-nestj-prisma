# Stage 1: builder
FROM node:alpine AS builder
WORKDIR /app

# Instala dependências
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Copia o restante do projeto
COPY . .

# Gera o Prisma Client e faz o build do NestJS
RUN npx prisma generate
RUN yarn build

# Stage 2: runner
FROM node:alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# No Stage 2 (runner), corrija para o caminho real:
COPY --from=builder /app/src/config/prisma.config.ts ./prisma.config.ts
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

EXPOSE 3000

# O comando para iniciar o NestJS é apontando para o arquivo main no dist
# Aponte para o caminho real que o ls mostrou: dist/src/main.js
CMD ["sh", "-c", "npx prisma generate && node dist/src/main.js"]