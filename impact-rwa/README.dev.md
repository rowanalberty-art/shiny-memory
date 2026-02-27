Development notes and commands for SunChain Impact prototype

Run frontend (Next.js):

```bash
cd impact-rwa
npm install
npm run dev
```

Run AI service (dev):

```bash
cd impact-rwa/ai
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Train toy model:

```bash
cd impact-rwa/ai
python train.py
```

Simulate IoT posts to local API:

```bash
node impact-rwa/scripts/simulate_iot.js
```

Mint flow will upload metadata to `/api/upload` (dev pseudo-IPFS) and then call contract mint.
