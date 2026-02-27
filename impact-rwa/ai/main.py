from fastapi import FastAPI
from pydantic import BaseModel
import os
import torch
import math

app = FastAPI(title="SunChain AI Forecast")

MODEL_PATH = os.path.join(os.path.dirname(__file__), 'model.pt')


class ForecastRequest(BaseModel):
    hours: int


class ForecastResponse(BaseModel):
    predictions: list[float]
    confidence: float


def load_model():
    if os.path.exists(MODEL_PATH):
        try:
            from torch import nn
            seq_len = 24
            model = nn.Sequential(nn.Linear(seq_len, 64), nn.ReLU(), nn.Linear(64, 1))
            state = torch.load(MODEL_PATH, map_location='cpu')
            model.load_state_dict(state)
            model.eval()
            return model
        except Exception as e:
            print('model load failed', e)
            return None
    return None


MODEL = load_model()


@app.post('/predict', response_model=ForecastResponse)
def predict(req: ForecastRequest):
    # if model exists, run a simple rolling forecast using last values (toy)
    if MODEL:
        try:
            import torch
            seq_len = 24
            # for dev: provide a repeated context vector
            context = torch.zeros(1, seq_len)
            preds = []
            for i in range(req.hours):
                out = MODEL(context).item()
                preds.append(float(out))
            return {'predictions': preds, 'confidence': 0.8}
        except Exception as e:
            print('model inference error', e)
    # fallback: simple sine-wave forecast for demo
    preds = []
    for i in range(req.hours):
        preds.append(5.0 + math.sin((i / max(1, req.hours)) * math.pi * 2))
    confidence = 0.7 + 0.3 * math.cos(req.hours / 24)
    return {'predictions': preds, 'confidence': confidence}


@app.get('/health')
def health():
    return {'status': 'ok', 'model_loaded': MODEL is not None}
