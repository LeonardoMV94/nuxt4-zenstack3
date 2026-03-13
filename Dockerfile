# --- STAGE 1: Dependencies ---
FROM oven/bun:1-alpine AS deps
WORKDIR /app
COPY package.json bun.lock ./
# bun install is fast and automatically uses the lockfile
RUN bun install

# --- STAGE 2: Build ---
FROM oven/bun:1-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate ZenStack & Prisma schema
# We provide a dummy DATABASE_URL just so the generator doesn't fail if it requires it
RUN DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy" bunx zenstack generate

# Build the Nuxt application
# Using max-old-space-size isn't strictly necessary for Bun, but Nuxt build uses Node under the hood sometimes, 
# although within a Bun environment it manages memory well.
RUN bun --bun run build

# --- STAGE 3: Production ---
FROM oven/bun:1-alpine AS production
# Install libc6-compat if needed by any native dependencies
RUN apk add --no-cache libc6-compat
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

# Copy the Nuxt Nitro build output
COPY --from=build /app/.output ./.output

# Since we use ZenStack and Kysely, we might still need some generated schema types
# BUT we don't need the heavy Prisma Client engine.
# If your app complains about missing Prisma schema at runtime, uncomment the line below:
# COPY --from=build /app/node_modules/.prisma ./node_modules/.prisma

# Switch to the non-root bun user provided by the image
USER bun
EXPOSE 3000

# Run the Nitro server with bun
CMD ["bun", ".output/server/index.mjs"]
