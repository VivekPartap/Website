# AI-Powered 3D E-commerce Platform

Production-oriented monorepo blueprint for an AI-first e-commerce platform with immersive 3D experiences, SEO tooling, secure APIs, and scalable deployment.

## Architecture

- `frontend/`: Next.js 14 app (SSR/SSG), Tailwind CSS, React Three Fiber.
- `backend/`: Express.js + MongoDB REST API with JWT auth, rate limiting, Helmet, and AI endpoints.
- `ai-service/`: FastAPI microservice for NLP intent classification and AI extensions.
- `data/`: sample seed dataset.
- `docs/`: API and AI integration documentation.

## Quick Start

```bash
npm install
npm run dev
```

### Environment Variables

Create `.env` files for backend/frontend from these examples:

- `frontend/.env.local`
  - `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
  - `NEXT_PUBLIC_API_BASE_URL=https://api.your-domain.com`
- `backend/.env`
  - `NODE_ENV=development`
  - `PORT=4000`
  - `MONGODB_URI=mongodb+srv://...`
  - `JWT_SECRET=<long-secret>`
  - `REDIS_URL=redis://localhost:6379`

## Deployment

- Frontend: Vercel (`frontend/` root)
- Backend: Render/Railway (Node service from `backend/`)
- AI Service: Railway/Render (Python service from `ai-service/`)
- DB: MongoDB Atlas

## Production Checklist

- Enable managed Redis caching and request-level cache keys.
- Add Stripe/Razorpay webhook signature validation.
- Configure WAF + CDN edge caching.
- Replace mock recommendation service with online inference pipeline.
- Add observability: OpenTelemetry traces, logs, and SLOs.
