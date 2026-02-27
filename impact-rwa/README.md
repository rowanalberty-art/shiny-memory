# SunChain Impact (impact-rwa)

This repository contains the initial scaffold for the SunChain Impact hybrid RWA platform. It is built with Next.js, Tailwind CSS, Solidity contracts via Hardhat, and a Python-based AI forecasting microservice.

## Getting Started

### Frontend

```bash
cd impact-rwa
npm install
npm run dev
```

Visit `http://localhost:3000` to see the dark-themed Next.js app.

### Smart Contracts

Install dependencies and compile:

```bash
cd impact-rwa
npm install
npx hardhat compile
```

Run a local Hardhat node:

```bash
npx hardhat node
```

Deploy the `Asset` contract by writing a deploy script under `scripts/`.

### AI Service

```bash
cd impact-rwa/ai
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The service listens on port 8000 and exposes `/predict` for forecasts.

### Development Notes

- The app includes a dark-mode toggle and tailwind configuration.
- Wallet integration (Wagmi/Web3Modal) is wired; use `ConnectWallet` component in header.
- Pages available: `Home`, `Mint` (interacts with `Asset` contract), and `Dashboard` (AI forecasting demo).
- Oracle endpoint `/api/oracle` is stubbed for future IoT feed ingestion.
- Add your deployed contract address to `.env` as `NEXT_PUBLIC_ASSET_ADDRESS` and restart.
- Deploy contract using the Hardhat script described below.

## Structure

- `pages/` – Next.js pages
- `components/` – UI components
- `contracts/` – Solidity NFT contract
- `ai/` – Python forecasting microservice

Feel free to extend this scaffold according to your roadmap.
