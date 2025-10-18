# 🪙 Stellar Token Contract# Soroban Project



A complete **ERC-20-like Fungible Token** smart contract implementation on the Stellar blockchain using Soroban.## Project Structure



## 📋 OverviewThis repository uses the recommended structure for a Soroban project:

```text

This project implements a full-featured fungible token contract with:.

- ✅ **Minting**: Create new tokens (admin only)├── contracts

- ✅ **Burning**: Destroy tokens│   └── hello_world

- ✅ **Transfer**: Send tokens between addresses  │       ├── src

- ✅ **Allowance**: Approve spending on your behalf│       │   ├── lib.rs

- ✅ **Query**: Check balances, supply, and metadata│       │   └── test.rs

- ✅ **Frontend**: React dApp for interacting with the contract│       └── Cargo.toml

├── Cargo.toml

## 🏗️ Project Structure└── README.md

```

```

token-contract/- New Soroban contracts can be put in `contracts`, each in their own directory. There is already a `hello_world` contract in there to get you started.

├── contracts/- If you initialized this project with any other example contracts via `--with-example`, those contracts will be in the `contracts` directory as well.

│   └── token/- Contracts should have their own `Cargo.toml` files that rely on the top-level `Cargo.toml` workspace for their dependencies.

│       ├── src/- Frontend libraries can be added to the top-level directory as well. If you initialized this project with a frontend template via `--frontend-template` you will have those files already included.
│       │   ├── lib.rs          # Main token contract (239 lines)
│       │   └── test.rs         # Unit tests
│       └── Cargo.toml
├── frontend/                   # React + TypeScript frontend
│   ├── src/
│   │   ├── App.tsx            # Main UI
│   │   ├── wallet.ts          # Freighter wallet integration
│   │   └── contracts/token/   # Generated TypeScript bindings
│   └── package.json
├── deploy-token.sh            # Deployment script
├── mint-tokens.sh             # Mint tokens script
├── transfer-tokens.sh         # Transfer tokens script
├── check-balance.sh           # Check balance script
├── token-contract-id.txt      # Deployed contract ID
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Stellar CLI** installed ([installation guide](https://developers.stellar.org/docs/tools/developer-tools))
- **Rust** and **Cargo** for building contracts
- **Node.js** and **npm** for the frontend
- **Freighter Wallet** browser extension

### 1️⃣ Build the Contract

```bash
# Build the WASM contract
stellar contract build

# Output: target/wasm32v1-none/release/stellar_token.wasm
```

### 2️⃣ Deploy to Testnet

```bash
# Deploy and initialize the contract
./deploy-token.sh

# Contract will be deployed and initialized with:
# - Name: "StellarToken"
# - Symbol: "STK"
# - Decimals: 7
# - Initial Supply: 1,000,000 tokens
# - Admin: alice (created automatically)
```

**Contract ID saved to:** `token-contract-id.txt`

**Deployed Contract:** `CBILOAM6NM6YYP34ABECQ475L2F54OIQ4FRQ6SS5XJJT6A4UNMN57YYK`

### 3️⃣ Interact with the Contract

#### Mint Tokens

```bash
./mint-tokens.sh

# Prompts for:
# - Recipient address
# - Amount to mint
#
# Note: Only admin can mint tokens
```

#### Transfer Tokens

```bash
./transfer-tokens.sh

# Prompts for:
# - From address (sender)
# - To address (recipient)
# - Amount to transfer
```

#### Check Balance

```bash
./check-balance.sh

# Prompts for:
# - Address to check
#
# Shows token balance for that address
```

### 4️⃣ Run the Frontend

```bash
cd frontend

# Install dependencies
npm install

# Generate TypeScript bindings
cd src/contracts/token
npm install
npm run build
cd ../../..

# Start dev server
npm run dev

# Open: http://localhost:5173
```

## 📚 Contract Functions

### Core Token Functions

| Function | Description | Parameters | Returns |
|----------|-------------|------------|---------|
| `initialize` | Initialize token | `admin, name, symbol, decimals, initial_supply` | - |
| `mint` | Create new tokens (admin only) | `to, amount` | - |
| `burn` | Destroy tokens | `from, amount` | - |
| `transfer` | Send tokens | `from, to, amount` | - |
| `approve` | Approve spending | `owner, spender, amount` | - |
| `transfer_from` | Transfer on behalf | `spender, from, to, amount` | - |

### Query Functions

| Function | Description | Parameters | Returns |
|----------|-------------|------------|---------|
| `balance` | Get token balance | `address` | `i128` |
| `allowance` | Get spending allowance | `owner, spender` | `i128` |
| `total_supply` | Get total supply | - | `i128` |
| `name` | Get token name | - | `String` |
| `symbol` | Get token symbol | - | `String` |
| `decimals` | Get decimal places | - | `u32` |
| `admin` | Get admin address | - | `Address` |

## 💡 Usage Examples

### Mint Tokens via CLI

```bash
stellar contract invoke \
  --id CBILOAM6NM6YYP34ABECQ475L2F54OIQ4FRQ6SS5XJJT6A4UNMN57YYK \
  --source alice \
  --network testnet \
  -- mint \
  --to GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX \
  --amount 1000000000
```

### Transfer Tokens via CLI

```bash
stellar contract invoke \
  --id CBILOAM6NM6YYP34ABECQ475L2F54OIQ4FRQ6SS5XJJT6A4UNMN57YYK \
  --source alice \
  --network testnet \
  -- transfer \
  --from GXXXXXXXXXXXXXXXXXXXXXXXXXXXXX \
  --to GYYYYYYYYYYYYYYYYYYYYYYYYYYYYY \
  --amount 5000000000
```

### Check Balance via CLI

```bash
stellar contract invoke \
  --id CBILOAM6NM6YYP34ABECQ475L2F54OIQ4FRQ6SS5XJJT6A4UNMN57YYK \
  --network testnet \
  -- balance \
  --address GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### Approve Spending

```bash
stellar contract invoke \
  --id CBILOAM6NM6YYP34ABECQ475L2F54OIQ4FRQ6SS5XJJT6A4UNMN57YYK \
  --source alice \
  --network testnet \
  -- approve \
  --owner GXXXXXXXXXXXXXXXXXXXXXXXXXXXXX \
  --spender GYYYYYYYYYYYYYYYYYYYYYYYYYY \
  --amount 1000000000
```

## 🎨 Frontend Features

The React frontend provides:

- 🔗 **Wallet Connection**: Connect via Freighter wallet
- 💰 **Check Balance**: View your token balance
- 📤 **Transfer**: Send tokens to other addresses
- 🪙 **Mint**: Create new tokens (admin only)
- 🔥 **Burn**: Destroy your tokens
- ✅ **Approve**: Set spending allowances
- 📊 **Token Info**: View total supply and metadata

### Frontend Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **@stellar/stellar-sdk** - Stellar SDK
- **@stellar/freighter-api** - Wallet integration

## 🔧 Configuration

### Contract Configuration

Located in `deploy-token.sh`:

```bash
NETWORK="testnet"
SOURCE_ACCOUNT="alice"
TOKEN_NAME="StellarToken"
TOKEN_SYMBOL="STK"
DECIMALS=7
INITIAL_SUPPLY=10000000000000  # 1,000,000 tokens with 7 decimals
```

### Frontend Configuration

Create `frontend/.env`:

```env
VITE_CONTRACT_ID=CBILOAM6NM6YYP34ABECQ475L2F54OIQ4FRQ6SS5XJJT6A4UNMN57YYK
VITE_STELLAR_NETWORK=testnet
VITE_STELLAR_RPC_URL=https://soroban-testnet.stellar.org
VITE_STELLAR_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
```

## 🧪 Testing

Run contract tests:

```bash
cd contracts/token
cargo test

# Or run specific test
cargo test test_initialize
cargo test test_transfer
cargo test test_mint
```

## 📦 Build & Deploy Workflow

```bash
# 1. Build contract
stellar contract build

# 2. Optimize WASM (optional)
stellar contract optimize --wasm target/wasm32v1-none/release/stellar_token.wasm

# 3. Deploy to testnet
./deploy-token.sh

# 4. Test with scripts
./check-balance.sh
./mint-tokens.sh
./transfer-tokens.sh

# 5. Run frontend
cd frontend && npm run dev
```

## 💰 Token Economics

### Decimals & Display

The token uses **7 decimal places** (like Stellar's native XLM):

| Raw Amount | Display Amount | Notes |
|------------|----------------|-------|
| 10000000 | 1.0000000 | 1 token |
| 50000000 | 5.0000000 | 5 tokens |
| 1 | 0.0000001 | Smallest unit (stroops) |

### Example: Sending 100 Tokens

```bash
# 100 tokens = 100 × 10^7 = 1,000,000,000 stroops
stellar contract invoke \
  --id <CONTRACT_ID> \
  --source alice \
  --network testnet \
  -- transfer \
  --from <YOUR_ADDRESS> \
  --to <RECIPIENT_ADDRESS> \
  --amount 1000000000
```

## 🌐 Deployed Contract

- **Network**: Stellar Testnet
- **Contract ID**: `CBILOAM6NM6YYP34ABECQ475L2F54OIQ4FRQ6SS5XJJT6A4UNMN57YYK`
- **Token Name**: StellarToken
- **Symbol**: STK
- **Decimals**: 7
- **Initial Supply**: 1,000,000 STK
- **Status**: ✅ Active

View on [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBILOAM6NM6YYP34ABECQ475L2F54OIQ4FRQ6SS5XJJT6A4UNMN57YYK)

## 📖 Documentation

- [Stellar Documentation](https://developers.stellar.org/)
- [Soroban Docs](https://soroban.stellar.org/docs)
- [Smart Contract Reference](https://developers.stellar.org/docs/build/smart-contracts)
- [Token Standard](https://developers.stellar.org/docs/build/smart-contracts/example-contracts/tokens)

## 🛠️ Troubleshooting

### Contract Not Found
```bash
# Verify contract ID
cat token-contract-id.txt

# Check contract exists
stellar contract inspect --id <CONTRACT_ID> --network testnet
```

### Insufficient Balance
Make sure you have enough tokens before transferring:
```bash
./check-balance.sh
# Enter your address to check balance
```

### Only Admin Can Mint
If you get "Not admin" error when minting, ensure you're using the admin account (alice by default).

### Frontend Connection Issues
1. Install Freighter wallet
2. Set network to Testnet in Freighter
3. Check `.env` file has correct contract ID
4. Rebuild TypeScript bindings if contract changed

## 🔒 Security Features

- ✅ **Authorization**: All state-changing operations require authentication
- ✅ **Overflow Protection**: Safe integer operations
- ✅ **Admin Controls**: Only admin can mint tokens
- ✅ **Allowance System**: Secure delegated spending
- ✅ **Balance Checks**: Prevents negative balances

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License

## 🎯 Next Steps

- [ ] Add pause/unpause functionality
- [ ] Implement token vesting schedules
- [ ] Add blacklist/whitelist features
- [ ] Create staking mechanism
- [ ] Add governance voting with tokens
- [ ] Implement time-locked transfers
- [ ] Add multi-signature admin controls

## 📊 Token Contract Comparison

| Feature | This Contract | ERC-20 | SEP-0041 |
|---------|---------------|---------|----------|
| Minting | ✅ Admin only | ✅ Varies | ✅ |
| Burning | ✅ Self-burn | ✅ Varies | ✅ |
| Allowance | ✅ Full support | ✅ | ✅ |
| Decimals | ✅ Configurable | ✅ | ✅ |
| Events | ✅ Stellar events | ✅ EVM events | ✅ |
| Upgradability | ❌ Immutable | Varies | Varies |

---

**Built with ❤️ on Stellar**
