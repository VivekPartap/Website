from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="AI Commerce Service", version="1.0.0")

class Query(BaseModel):
    text: str

@app.get('/health')
def health():
    return {'status': 'ok', 'service': 'ai'}

@app.post('/search/intent')
def search_intent(query: Query):
    text = query.text.lower()
    if 'cheap' in text or 'under' in text:
        return {'intent': 'budget', 'confidence': 0.81}
    if 'premium' in text or 'luxury' in text:
        return {'intent': 'premium', 'confidence': 0.84}
    return {'intent': 'general', 'confidence': 0.65}
