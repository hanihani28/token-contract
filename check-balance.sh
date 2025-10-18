#!/bin/bash

# Check token balance for an address
# Usage: ./check-balance.sh <address>

set -e

if [ "$#" -ne 1 ]; then
    echo "Usage: ./check-balance.sh <address>"
    echo ""
    echo "Example:"
    echo "  ./check-balance.sh GXXXXXXX..."
    exit 1
fi

ADDRESS=$1
CONTRACT_ID=$(cat token-contract-id.txt)
SOURCE_ACCOUNT="alice"
NETWORK="testnet"

echo "🔍 Checking Balance..."
echo "   Address: $ADDRESS"
echo ""

# Get balance
BALANCE_STROOPS=$(stellar contract invoke \
    --id $CONTRACT_ID \
    --source $SOURCE_ACCOUNT \
    --network $NETWORK \
    -- \
    balance \
    --account $ADDRESS | tr -d '"')

# Convert stroops to tokens (divide by 10^7)
# Use awk instead of bc for better compatibility
BALANCE=$(echo "$BALANCE_STROOPS" | awk '{printf "%.7f", $1/10000000}')

# Get token info
NAME=$(stellar contract invoke \
    --id $CONTRACT_ID \
    --source $SOURCE_ACCOUNT \
    --network $NETWORK \
    -- \
    name | tr -d '"')

SYMBOL=$(stellar contract invoke \
    --id $CONTRACT_ID \
    --source $SOURCE_ACCOUNT \
    --network $NETWORK \
    -- \
    symbol | tr -d '"')

DECIMALS=$(stellar contract invoke \
    --id $CONTRACT_ID \
    --source $SOURCE_ACCOUNT \
    --network $NETWORK \
    -- \
    decimals)

TOTAL_SUPPLY=$(stellar contract invoke \
    --id $CONTRACT_ID \
    --source $SOURCE_ACCOUNT \
    --network $NETWORK \
    -- \
    total_supply | tr -d '"')

TOTAL_SUPPLY_TOKENS=$(echo "$TOTAL_SUPPLY" | awk '{printf "%.7f", $1/10000000}')

echo "💰 Balance Information"
echo "   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "   Address:       $ADDRESS"
echo "   Balance:       $BALANCE $SYMBOL"
echo "   Raw Balance:   $BALANCE_STROOPS stroops"
echo ""
echo "🪙 Token Information"
echo "   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "   Name:          $NAME"
echo "   Symbol:        $SYMBOL"
echo "   Decimals:      $DECIMALS"
echo "   Total Supply:  $TOTAL_SUPPLY_TOKENS $SYMBOL"
echo ""
echo "🔍 View on Stellar Expert:"
echo "   https://stellar.expert/explorer/testnet/contract/$CONTRACT_ID"
echo ""
