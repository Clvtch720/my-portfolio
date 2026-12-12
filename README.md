# Frunco Ruiz Portfolio

A full-stack portfolio and content platform built with Next.js, React, TypeScript, Prisma, and PostgreSQL. It combines project case studies, portfolio management, authentication, and an AI assistant in one responsive application.

**Live site:** https://my-portfolio-seven-one.vercel.app/

## Overview

The application presents professional experience, skills, services, and project case studies while providing an authenticated admin dashboard for managing portfolio content.

## Features

- Responsive portfolio and project case-study pages
- Light and dark themes
- Admin authentication and protected content management
- Profile, project, skill, and experience administration
- AI-powered portfolio chat
- PostgreSQL data storage through Prisma
- SEO metadata, sitemap, robots configuration, and structured data
- Docker deployment support

## Technology

| Area | Stack |
| --- | --- |
| Application | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4, Framer Motion |
| Database | PostgreSQL, Prisma ORM |
| Authentication | NextAuth / Auth.js, bcrypt |
| AI | OpenAI-compatible APIs, OpenRouter |
| Deployment | Vercel, Docker |

## Getting Started

### Requirements

- Node.js 20 or newer
- npm
- PostgreSQL database
- OpenAI or OpenRouter API key for AI chat

### Installation

```bash
npm install
```

Create a `.env` file:

```env
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"
DIRECT_URL="postgresql://user:password@host:5432/database?sslmode=require"
AUTH_SECRET="replace-with-a-long-random-secret"

ADMIN_NAME="Portfolio Admin"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="replace-with-at-least-12-characters"

NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_NAME="Frunco Ruiz Portfolio"
NEXT_PUBLIC_SITE_TITLE="Frunco Ruiz | Full-stack developer & AI product builder"
NEXT_PUBLIC_SITE_DESCRIPTION="Full-stack developer and AI product builder."

NEXT_PUBLIC_GITHUB_URL="https://github.com/your-username"
NEXT_PUBLIC_LINKEDIN_URL="https://linkedin.com/in/your-profile"

OPENAI_API_KEY="your-api-key"
OPENAI_MODEL="gpt-4o-mini"
# Alternatively:
# OPENROUTER_API_KEY="your-api-key"
# OPENROUTER_MODEL="openrouter/free"
```

Initialize the database and start the development server:

```bash
npm run db:generate
npm run db:setup
npm run dev
```

Open `http://localhost:3000`. The admin dashboard is available at `/admin/login`.

## Available Commands

```bash
npm run dev          # Start the development server
npm run build        # Generate Prisma and create a production build
npm run start        # Run the production server
npm run lint         # Run ESLint
npm run typecheck    # Run the TypeScript compiler
npm run db:generate  # Generate the Prisma client
npm run db:push      # Synchronize the database schema
npm run db:seed      # Seed portfolio and admin data
npm run db:setup     # Push schema and seed data
npm run db:studio    # Open Prisma Studio
```

## Project Structure

```text
app/        Pages, layouts, API routes, and metadata
components/ Portfolio UI and admin components
lib/        Authentication, database, and application utilities
prisma/     Schema and seed data
public/     Static assets
scripts/    Database and deployment utilities
```

## Docker

```bash
docker compose up --build -d
```

Configure all required environment variables before starting the container. See `DEPLOYMENT.md` for production considerations.

## Health Check

```text
GET /api/health
```
