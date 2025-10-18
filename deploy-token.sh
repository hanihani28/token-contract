#!/bin/bash

# Deploy Token Contract to Stellar Testnet
# This script deploys and initializes the Token contract

set -e

echo "🚀 Deploying Stellar Token Contract to Testnet..."
echo ""

# Check if stellar CLI is installed
if ! command -v stellar &> /dev/null; then
    echo "❌ Error: stellar CLI is not installed"
    echo "Install it from: https://developers.stellar.org/docs/tools/developer-tools"
    exit 1
fi

# Configuration
NETWORK="testnet"
SOURCE_ACCOUNT="alice"
WASM_PATH="target/wasm32v1-none/release/stellar_token.wasm"

# Check if WASM file exists
if [ ! -f "$WASM_PATH" ]; then
    echo "❌ WASM file not found at $WASM_PATH"
    echo "Run 'stellar contract build' first"
    exit 1
fi

# Check if alice key exists, if not create it
if ! stellar keys show alice &> /dev/null; then
    echo "Creating alice keypair..."
    stellar keys generate alice --network testnet --fund
    echo ""
fi

echo "📝 Source Account: $(stellar keys address alice)"
echo ""

# Deploy the contract
echo "📦 Deploying Token contract..."
CONTRACT_ID=$(stellar contract deploy \
    --wasm $WASM_PATH \
    --source $SOURCE_ACCOUNT \
    --network $NETWORK)

if [ -z "$CONTRACT_ID" ]; then
    echo "❌ Deployment failed"
    exit 1
fi

echo "✅ Contract deployed successfully!"
echo "📋 Contract ID: $CONTRACT_ID"
echo ""

# Save contract ID to file
echo "$CONTRACT_ID" > token-contract-id.txt
echo "💾 Contract ID saved to token-contract-id.txt"
echo ""

# Initialize the contract with 1,000,000 tokens (7 decimals)
echo "⚙️  Initializing Token..."
ADMIN_ADDRESS=$(stellar keys address alice)
INITIAL_SUPPLY="10000000000000"  # 1,000,000 tokens with 7 decimals

stellar contract invoke \
    --id $CONTRACT_ID \
    --source $SOURCE_ACCOUNT \
    --network $NETWORK \
    -- \
    initialize \
    --admin $ADMIN_ADDRESS \
    --name "Stellar Token" \
    --symbol "STK" \
    --decimals 7 \
    --initial_supply $INITIAL_SUPPLY

echo ""
echo "✅ Token Contract initialized successfully!"
echo ""
echo "📊 Contract Details:"
echo "   Contract ID: $CONTRACT_ID"
echo "   Admin: $ADMIN_ADDRESS"
echo "   Name: Stellar Token"
echo "   Symbol: STK"
echo "   Decimals: 7"
echo "   Initial Supply: 1,000,000 STK"
echo ""
echo "💰 Check balance with:"
echo "   ./check-balance.sh <address>"
echo ""
echo "💸 Transfer tokens with:"
echo "   ./transfer-tokens.sh <to_address> <amount>"
echo ""
echo "🔍 View on Stellar Expert:"
echo "   https://stellar.expert/explorer/testnet/contract/$CONTRACT_ID"
echo ""
