# Prashanth — Computer Science & IoT Engineering Portfolio

Production-ready Next.js + TypeScript portfolio showcasing IoT hardware systems, cloud telemetry pipelines, applied AI/ML experiments, research publications, and a Retrieval-Augmented Generation (RAG) portfolio assistant.

## Architecture Overview

- **Framework:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Portfolio Sections:** Hero, About, Education, Technical Skills, Projects (with dynamic `/projects/[slug]` case studies), Research Publications, AI Lab, and Contact
- **RAG Chatbot (`My AI Assistant`):**
  - Knowledge indexing (`lib/knowledge.ts`) across About, Education, Skills, Projects, Research, AI Lab, and Contact
  - Batched + SHA-256 cached embeddings (`lib/embeddings.ts`) targeting OpenAI-compatible `/v1/embeddings`
  - Cosine similarity + lexical-boost retrieval (`lib/retrieval.ts`)
  - Grounded answer generation (`lib/generateAnswer.ts`) with strict anti-hallucination rules and source attribution
  - Floating assistant (`components/FloatingChatbot.tsx`) across all pages + inline assistant in AI Lab (`components/RAGChatbot.tsx`)
- **SEO & Production Readiness:** Dynamic Open Graph image (`app/opengraph-image.tsx`), `app/sitemap.ts`, `app/robots.ts`, canonical URLs, security headers (`vercel.json`), and graceful offline handling when no public AI backend is configured.

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` if you want to customize settings:

```bash
cp .env.example .env.local
```

By default in development (`npm run dev`), the chatbot connects to your local Bionic API server at `http://localhost:1235/v1` using:
- Embedding model: `text-embedding-nomic-embed-text-v1.5` (`/v1/embeddings`)
- Chat model: `qwen2.5-1.5b-instruct` (`/v1/chat/completions`)

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact Form Email Delivery (Resend)

The `/api/contact` route delivers visitor enquiries to `gprasanth785@gmail.com` via the Resend REST API with `reply_to` set to the visitor's email address, client + server validation, honeypot spam protection, and IP rate limiting. It runs independently of the local Bionic AI service.

Required server-side environment variables:
- `RESEND_API_KEY` — Resend API key from your Resend dashboard
- `CONTACT_TO_EMAIL` — Destination inbox (`gprasanth785@gmail.com`)
- `CONTACT_FROM_EMAIL` — Verified sender address in your Resend account (for example, `Portfolio <contact@yourdomain.com>`)

> **Sender Domain Verification:** For reliable delivery to any recipient in production, add and verify your sending domain (DNS SPF/DKIM records) in the Resend dashboard and set `CONTACT_FROM_EMAIL` to an address on that verified domain. Without a verified domain, Resend restricts testing to its sandbox sender (`onboarding@resend.dev`) and only delivers to the email registered on your Resend account.

## Production Build & Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Connecting a Public AI Backend (Optional for Production)

In production (`NODE_ENV=production`), `localhost` AI URLs are disabled automatically so public visitors' deployments never depend on your laptop's local Bionic server.

- **Without a public AI backend:** Leave `AI_BASE_URL` unset. The portfolio deploys cleanly and the chatbot displays a clear, graceful offline notice while all portfolio pages remain 100% functional.
- **With a public OpenAI-compatible AI backend:** Set the following environment variables in Vercel Project Settings:
  - `AI_BASE_URL` — Public base URL ending in `/v1` (e.g. a hosted OpenAI-compatible inference gateway)
  - `AI_API_KEY` — Server-side bearer token (never exposed to the client browser)
  - `AI_CHAT_MODEL` — Chat completion model ID
  - `AI_EMBEDDING_MODEL` — Embedding model ID

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket (ensure `.env.local` is not committed).
2. Import the project in [Vercel](https://vercel.com/new) or run the Vercel CLI:
   ```bash
   npx vercel
   npx vercel --prod
   ```
3. Set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables to your production domain (e.g., `https://your-domain.vercel.app`) so canonical links, Open Graph URLs, `sitemap.xml`, and `robots.txt` resolve to your public domain.
4. *(Optional)* Configure `AI_BASE_URL`, `AI_API_KEY`, `AI_CHAT_MODEL`, and `AI_EMBEDDING_MODEL` if you want the live chatbot connected in production.
