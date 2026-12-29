# NFISpace

Frontend for NFISpace, an NFT secondary marketplace for EVM chains: listings, offers,
sweep and cart buys, NFT drops, and user profiles.

## Packages

| Package | What it is |
|---|---|
| `packages/secondary-nft` | Next.js app |
| `packages/secondary-nft-uikit` | React component library used by the app, with Storybook |

## Requirements

- Node.js 22
- Yarn 1 (classic)
- A running NFISpace-compatible backend API
- Marketplace contracts deployed on the target EVM chain

## Getting started

```bash
yarn install
cp packages/secondary-nft/.env.example packages/secondary-nft/.env.local
# edit .env.local
yarn --cwd packages/secondary-nft dev
```

Open http://localhost:3000.

## Configuration

All configuration is in environment variables. `packages/secondary-nft/.env.example`
lists and explains each one.

- **Backend:** every request goes through `NEXT_PUBLIC_REST_API`. It defaults to the
  same-origin path `/api/v1`, so you can serve the API behind the same domain. The CDN
  path (`/cdn`) and the native-token price (`/price/native`) are under the same endpoint.
  For server-side rendering, set `API_ORIGIN` when the endpoint is a relative path.
- **Chain:** set `NEXT_PUBLIC_CHAIN_*` and the contract addresses for any EVM chain.
  Listings are priced in the wrapped native token (`NEXT_PUBLIC_WRAPPED_NATIVE_SYMBOL`).
- **Wallets:** login is wallet-only: injected wallets discovered with EIP-6963, and
  WalletConnect (`NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`).

## Scripts

| Command | Runs |
|---|---|
| `yarn --cwd packages/secondary-nft dev` | dev server |
| `yarn --cwd packages/secondary-nft build` | production build |
| `yarn --cwd packages/secondary-nft test` | app unit tests (Vitest) |
| `yarn --cwd packages/secondary-nft-uikit test` | UI kit tests |
| `yarn eslint` | lint both packages |

## Docker

```bash
docker build -f packages/secondary-nft/Dockerfile -t nfispace .
```

## Smart Contracts

You can view the smart contracts used by NFISpace at the links below:

| Contract Name | Hash |
|---|---|
| SpaceportV2 | [0x47Fff7d0575D87e263f26e3C5151D342D116630e](https://www.kubscan.com/address/0x47Fff7d0575D87e263f26e3C5151D342D116630e) |
| SpaceportOfferV2 | [0x5D89a0b38c92Ae3efBA539d3CE8055E8209dDe5d](https://www.kubscan.com/address/0x5D89a0b38c92Ae3efBA539d3CE8055E8209dDe5d) |
| SpaceportGateway | [0x0551C8e7D62099A88974D79E0e0BbdB4d56f9269](https://www.kubscan.com/address/0x0551C8e7D62099A88974D79E0e0BbdB4d56f9269) |

## Known gaps

- The app expects the NFISpace backend API. The backend is not part of this repository.

## License

MIT. See [LICENSE](LICENSE).
