# API Documentation

## Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

## Products
- `GET /api/products?q=<nl-query>`
- `GET /api/products/:slug`

## Orders
- `POST /api/orders` (JWT required)

## AI Services
- `POST /api/ai/recommendations` (JWT required)
- `POST /search/intent` (FastAPI service)

## Security Controls
- `helmet` headers
- global rate limiter
- JWT access+refresh token flow
- strict environment schema via Zod
