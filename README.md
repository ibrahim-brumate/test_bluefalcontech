# Zelario

Zelario is a Web3 platform built with Next.js and React. It brings together decentralized trading (swap, liquidity, buy crypto), an NFT marketplace, social communities, quests, and profile rewards in one interface. Users can sign in with a Web3 wallet; separate admin and community-admin areas manage platform and community operations. Solidity contracts for the on-chain layer live in [`contracts/`](contracts/).

## How to run

Install dependencies once:

```bash
npm install
```

### Development — `npm run dev`

Starts the Next.js development server with hot reload. Use this while you are building or changing the app.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production — `npm start`

Serves an optimized production build. Build the app first, then start the server:

```bash
npm run build
npm start
```

The app is available at [http://localhost:3000](http://localhost:3000) (same port as development unless you set `PORT`).

## Submission proof

### Initial rewards state

![Initial rewards state](docs/assessment/01-rewards-initial-state.jpg)

### Wallet authentication

![Wallet authentication](docs/assessment/02-wallet-authentication.jpg)
![Wallet authentication ok](docs/assessment/03-wallet-authentication-ok.jpg)

### Successful reward claim

![Successful reward claim](docs/assessment/04-reward-claimed.jpg)

### Backend API evidence

The terminal output below demonstrates:

- Daily reward status request returning HTTP 200.
- Successful claim returning HTTP 200.
- Duplicate claim protection returning HTTP 409.

![Backend API terminal evidence](docs/assessment/05-backend-api-terminal.jpg)
#### CURL
![Backend API terminal curl evidence](docs/assessment/06-backend-api-terminal-curl.jpg)