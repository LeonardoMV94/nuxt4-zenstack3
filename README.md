# Nuxt SaaS Multi-tenant Starter Template

A modern, production-ready starter template for building multi-tenant SaaS applications. Powered by the Vue ecosystem and a robust backend architecture.

## 🚀 Tech Stack

* **Frontend:** [Nuxt 4](https://nuxt.com/) (Vue framework)
* **UI Components:** [Nuxt UI](https://ui.nuxt.com/) & [Tailwind CSS v4](https://tailwindcss.com/)
* **Database & ORM:** [PostgreSQL](https://www.postgresql.org/), [Prisma](https://www.prisma.io/) (used only for schema and migrations), and **[ZenStack V3](https://zenstack.dev/) with [Kysely](https://kysely.dev/)**. Defines access control and authorization policies over your Prisma schema, using Kysely as a lightweight and type-safe query builder runtime instead of the heavy Prisma Client.
* **Authentication:** [Better-Auth](https://better-auth.com/) (Secure, full-stack authentication)
* **State Management / Data Fetching:** [Vue Query](https://tanstack.com/query/latest/docs/framework/vue/overview) (via `@tanstack/vue-query` and `@zenstackhq/tanstack-query`)

## ✨ Key Features

- **Multi-tenant Architecture Ready:** The database schema (`zenstack/schema.zmodel`) comes pre-configured with `Organization`, `Member`, and `Invitation` models.
- **Role-Based Access Control (RBAC):** Granular permissions handled directly at the ORM level using ZenStack policies (`@@allow`).
- **Complete Auth Flow:** Built-in models for Users, Sessions, Accounts, and Email Verification.
- **Modern Developer Experience (DX):** Unified TypeScript types from backend to frontend, ESLint setup, and easy schema generation.
- **Docker Ready:** Includes a `docker-compose.yml` to spin up your local PostgreSQL instance effortlessly.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Bun](https://bun.sh/) (Fast all-in-one JavaScript runtime & package manager)
- [Docker](https://www.docker.com/) (optional, but recommended for running the local database)

## 🛠️ Installation & Setup

### 1. Clone & Install Dependencies

```bash
# Clone the repository (or copy this template)
# git clone <your-repo-url> my-saas
# cd my-saas

bun install
```

### 2. Environment Variables

Set up your local environment variables.
Copy the example file to create a working `.env` file:

```bash
cp .env.example .env
```

Ensure your `.env` contains the required keys (especially `BETTER_AUTH_SECRET` and `DATABASE_URL`). Example `.env`:
```env
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your-random-strong-secret
DATABASE_URL="postgresql://postgres:password123@localhost:5432/saas_db?schema=public"
```

### 3. Setup the Database

If you want to use the included `docker-compose.yml`, start your local Postgres server:

```bash
docker compose up -d
```

Next, generate the ZenStack policies, Prisma client, and push the schema to the database:

```bash
# 1. Evaluate ZenStack policies and generate the standard prisma schema
bunx zenstack generate

# 2. Push the generated schema to your PostgreSQL database
bunx zenstack db push
```

## 💻 Development

Start the Nuxt development server using Bun:

```bash
bun run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

- `app/` - Your Nuxt frontend (pages, components, layouts, UI features).
- `server/` - Nuxt Nitro endpoints (backend API routes powered by Better Auth and Prisma).
- `zenstack/` - Contains `schema.zmodel`, the single source of truth for your database models and security policies. Run `bunx zenstack generate` whenever you change this.

## 📦 Production Deployment

1. Build the application:
```bash
bun run build
```
2. Preview the production build locally:
```bash
bun run preview
```

## 🚀 Automated Dokploy Deployment

This template includes a pre-configured GitHub Actions workflow for deploying to Dokploy (`.github/workflows/dokploy.yml.example`). It automatically builds a Bun-optimized Docker image, pushes it to GitHub Container Registry (GHCR), and triggers a Dokploy webhook.

To enable this workflow:
1. Rename the file to `.github/workflows/dokploy.yml` (remove the `.example` extension).
2. Configure the following **Repository Secrets** in your GitHub repository:
   - `DATABASE_URL`: Your production database URL.
   - `BETTER_AUTH_SECRET`: Your production auth secret.
   - `NUXT_PUBLIC_SITE_URL`: Your production site URL.
   - `DOKPLOY_WEBHOOK_APP`: The Dokploy webhook URL for your application.
   - `DOKPLOY_TOKEN`: The Dokploy API Token.
   - `DOKPLOY_APPLICATION_ID`: The specific Application ID in Dokploy.
   - `NTFY_TOPIC`: (Optional) The topic string for [ntfy.sh](https://ntfy.sh) to receive success notifications.
   - `GH_PAT`: A GitHub Personal Access Token with permissions to delete packages (required for the image cleanup step).

## 📝 License

[MIT](LICENSE)
