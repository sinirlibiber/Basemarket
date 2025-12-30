# Predict Base

**Built on Base** - A decentralized prediction market platform running on the Base network.

Predict Base is a fully decentralized application (dApp) that enables users to create and participate in prediction markets on the Base blockchain. Users can create markets with custom questions, place bets on "Yes" or "No" outcomes, and resolve markets when the prediction period ends.

## 🚀 Features

- **Wallet Connection**: Seamless wallet connection using Reown AppKit supporting multiple wallet providers
- **Multi-Network Support**: Works on both Base Mainnet and Base Sepolia Testnet
- **Create Markets**: Users can create prediction markets with custom questions and end times
- **Place Bets**: Participate in markets by betting on Yes or No outcomes
- **Market Resolution**: Market creators can resolve markets and determine winners
- **Modern UI**: Beautiful dark-themed interface built with Tailwind CSS and Shadcn UI

## 🛠 Tech Stack

- **Frontend Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Wallet Integration**: [Reown AppKit](https://docs.reown.com/appkit) (formerly WalletConnect)
- **Blockchain Interaction**: [Wagmi](https://wagmi.sh/) v2 and [Viem](https://viem.sh/)
- **Smart Contracts**: [Solidity](https://soliditylang.org/) ^0.8.20
- **Development Framework**: [Hardhat](https://hardhat.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with dark mode
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **State Management**: [TanStack Query](https://tanstack.com/query)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A crypto wallet (MetaMask, Coinbase Wallet, etc.)
- Base Sepolia testnet ETH (for testing) or Base Mainnet ETH (for production)

## 🔧 Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd ZeroStacks0
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
   PRIVATE_KEY=your_private_key_here
   ```

   **Note**: The contract address will be generated after deployment. See the deployment section below.

4. **Compile the smart contract**:
   ```bash
   npm run compile
   ```

## 🚀 Running the Application

### Development Mode

Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Production Build

Build the application for production:

```bash
npm run build
npm start
```

## 📝 Smart Contract Deployment

### Deploy to Base Sepolia Testnet

1. **Get testnet ETH**:
   - Visit the [Base Sepolia Faucet](https://www.coinbase.com/faucets/base-ethereum-goerli-faucet) to get testnet ETH

2. **Configure your private key**:
   - Add your wallet's private key to `.env.local`:
     ```env
     PRIVATE_KEY=your_private_key_here
     ```

3. **Deploy the contract**:
   ```bash
   npm run deploy:testnet
   ```

4. **Update environment variables**:
   - Copy the deployed contract address from the console output
   - Update `NEXT_PUBLIC_CONTRACT_ADDRESS` in `.env.local`

### Deploy to Base Mainnet

1. **Ensure you have Base Mainnet ETH**:
   - Bridge ETH to Base using the [Base Bridge](https://bridge.base.org/)

2. **Deploy the contract**:
   ```bash
   npm run deploy:mainnet
   ```

3. **Update environment variables**:
   - Copy the deployed contract address
   - Update `NEXT_PUBLIC_CONTRACT_ADDRESS` in `.env.local`

### Contract Functions

The `PredictMarket.sol` contract includes the following main functions:

- **`createMarket(string memory soru, uint256 bitisZamani)`**: Creates a new prediction market
  - `soru`: The question for the prediction market
  - `bitisZamani`: Unix timestamp for when the market ends

- **`bet(uint256 marketId, bool secim)`**: Place a bet on a market
  - `marketId`: The ID of the market
  - `secim`: `true` for "Yes", `false` for "No"
  - Must send ETH with the transaction (bet amount)

- **`resolveMarket(uint256 marketId, bool kazananSecim)`**: Resolve a market
  - `marketId`: The ID of the market to resolve
  - `kazananSecim`: The winning outcome (`true` for "Yes", `false` for "No")
  - Only the market creator can call this function

## 🎨 Project Structure

```
ZeroStacks0/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main page component
│   ├── providers.tsx      # Reown AppKit and Wagmi providers
│   └── globals.css        # Global styles with dark theme
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   ├── market-list.tsx   # Market list component
│   ├── market-card.tsx   # Individual market card
│   └── create-market-dialog.tsx
├── contracts/            # Smart contracts
│   └── PredictMarket.sol # Main prediction market contract
├── scripts/              # Deployment scripts
│   └── deploy.ts         # Hardhat deployment script
├── lib/                  # Utility functions
│   └── utils.ts          # Tailwind class utilities
└── hardhat.config.ts     # Hardhat configuration
```

## 🔐 Security Considerations

- **Private Key Security**: Never commit your private key to version control
- **Contract Auditing**: This contract is for educational purposes. For production use, consider professional auditing
- **Access Control**: Market resolution is currently restricted to the creator only
- **Fund Management**: Winners can claim their rewards after market resolution

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🔗 Useful Links

- [Base Network Documentation](https://docs.base.org/)
- [Reown AppKit Documentation](https://docs.reown.com/appkit)
- [Wagmi Documentation](https://wagmi.sh/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Hardhat Documentation](https://hardhat.org/docs)

## ⚠️ Disclaimer

This is a demonstration project. Use at your own risk. Always test thoroughly on testnets before deploying to mainnet.

---

**Built on Base** 🟦 | Powered by Reown AppKit | Made with ❤️ for the Base ecosystem

