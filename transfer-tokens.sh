#!/bin/bash

# Transfer tokens from one address to another
# Usage: ./transfer-tokens.sh <from_address> <to_address> <amount>

set -e

if [ "$#" -ne 3 ]; then
    echo "Usage: ./transfer-tokens.sh <from_address> <to_address> <amount>"
    echo ""
    echo "Example:"
    echo "  ./transfer-tokens.sh GFROM... GTO... 100"
    echo ""
    echo "Note: Amount will be converted to stroops (amount * 10^7)"
    exit 1
fi

FROM=$1
TO=$2
AMOUNT=$3
CONTRACT_ID=$(cat token-contract-id.txt)
SOURCE_ACCOUNT="alice"
NETWORK="testnet"

# Convert amount to stroops (7 decimals)
AMOUNT_STROOPS=$((AMOUNT * 10000000))

echo "💸 Transferring Tokens..."
echo "   From: $FROM"
echo "   To: $TO"
echo "   Amount: $AMOUNT STK ($AMOUNT_STROOPS stroops)"
echo ""

stellar contract invoke \
    --id $CONTRACT_ID \
    --source $SOURCE_ACCOUNT \
    --network $NETWORK \
    -- \
    transfer \
    --from $FROM \
    --to $TO \
    --amount $AMOUNT_STROOPS

echo ""
echo "✅ Tokens Transferred Successfully!"
echo "   From: $FROM"
echo "   To: $TO"
echo "   Amount: $AMOUNT STK"
echo ""
echo "🔍 View on Stellar Expert:"
echo "   https://stellar.expert/explorer/testnet/contract/$CONTRACT_ID"
echo ""
