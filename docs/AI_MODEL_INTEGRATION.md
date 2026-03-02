# AI Model Integration Guide

## Recommendation Engine
1. Log user events into `BehaviorLog` collection.
2. Build feature vectors from recency/frequency/monetary + semantic embeddings.
3. Serve candidates from vector DB + re-rank with XGBoost/Transformer model.
4. Expose scores via `/api/ai/recommendations`.

## Smart Search (NLP)
1. Parse natural-language query in FastAPI `/search/intent`.
2. Translate intent + constraints into Mongo text/vector filters.
3. Cache top query plans in Redis.

## Chatbot
- Integrate LLM with tool-calling for order status, product lookup, FAQ retrieval.
- Add abuse checks and output filtering.
