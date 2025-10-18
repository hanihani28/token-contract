#!/bin/bash

# Mint new tokens to an address
# Usage: ./mint-tokens.sh <to_address> <amount>

set -e

if [ "$#" -ne 2 ]; then
    echo "Usage: ./mint-tokens.sh <to_address> <amount>"
    echo ""
    echo "Example:"
    echo "  ./mint-tokens.sh GXXXXXXX... 1000"
    echo ""
    echo "Note: Amount will be converted to stroops (amount * 10^7)"
    exit 1
fi

TO=$1
AMOUNT=$2
CONTRACT_ID=$(cat token-contract-id.txt)
SOURCE_ACCOUNT="alice"
NETWORK="testnet"

# Convert amount to stroops (7 decimals)
AMOUNT_STROOPS=$((AMOUNT * 10000000))

echo "💰 Minting Tokens..."
echo "   To: $TO"
echo "   Amount: $AMOUNT STK ($AMOUNT_STROOPS stroops)"
echo ""

stellar contract invoke \
    --id $CONTRACT_ID \
    --source $SOURCE_ACCOUNT \
    --network $NETWORK \
    -- \
    mint \
    --to $TO \
    --amount $AMOUNT_STROOPS

echo ""
echo "✅ Tokens Minted Successfully!"
echo "   Recipient: $TO"
echo "   Amount: $AMOUNT STK"
echo ""
echo "🔍 View on Stellar Expert:"
echo "   https://stellar.expert/explorer/testnet/contract/$CONTRACT_ID"
echo ""
