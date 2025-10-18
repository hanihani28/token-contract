import { useEffect, useState } from 'react';
import './App.css';
import { getPublicKey, connect, disconnect, signTransaction } from './wallet';
import { Client } from './contracts/token';

const CONTRACT_ID = 'CBILOAM6NM6YYP34ABECQ475L2F54OIQ4FRQ6SS5XJJT6A4UNMN57YYK';
const RPC_URL = 'https://soroban-testnet.stellar.org:443';
const NETWORK_PASSPHRASE = 'Test SDF Network ; September 2015';

interface TokenInfo {
  name: string;
  symbol: string;
  decimals: number;
  totalSupply: string;
  adminBalance: string;
}

function App() {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [tokenInfo, setTokenInfo] = useState<TokenInfo | null>(null);
  const [userBalance, setUserBalance] = useState<string>('0');
  const [loading, setLoading] = useState(false);
  const [transferTo, setTransferTo] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [mintTo, setMintTo] = useState('');
  const [mintAmount, setMintAmount] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const client = new Client({
    contractId: CONTRACT_ID,
    networkPassphrase: NETWORK_PASSPHRASE,
    rpcUrl: RPC_URL,
  });

  const loadData = async (showLoadingState = true) => {
    if (showLoadingState) setLoading(true);
    try {
      // Get token info
      const [name, symbol, decimals, totalSupply] = await Promise.all([
        client.name(),
        client.symbol(),
        client.decimals(),
        client.total_supply(),
      ]);

      const nameResult = name.result;
      const symbolResult = symbol.result;
      const decimalsResult = decimals.result;
      const totalSupplyResult = totalSupply.result;

      // Get admin address
      const admin = await client.admin();
      const adminAddress = admin.result;

      // Get admin balance
      const adminBalanceResult = await client.balance({ account: adminAddress });
      const adminBalance = adminBalanceResult.result;

      // Convert values
      const decimalsNum = Number(decimalsResult);
      const divisor = Math.pow(10, decimalsNum);
      
      setTokenInfo({
        name: nameResult,
        symbol: symbolResult,
        decimals: decimalsNum,
        totalSupply: (Number(totalSupplyResult) / divisor).toFixed(decimalsNum),
        adminBalance: (Number(adminBalance) / divisor).toFixed(decimalsNum),
      });

      // Get user balance if connected
      if (publicKey) {
        const userBalanceResult = await client.balance({ account: publicKey });
        const balance = (Number(userBalanceResult.result) / divisor).toFixed(decimalsNum);
        setUserBalance(balance);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      if (showLoadingState) setLoading(false);
    }
  };

  const handleConnect = async () => {
    await connect(async () => {
      const key = await getPublicKey();
      setPublicKey(key);
    });
  };

  const handleDisconnect = async () => {
    await disconnect(async () => {
      setPublicKey(null);
      setUserBalance('0');
    });
  };

  const handleTransfer = async () => {
    if (!publicKey || !transferTo || !transferAmount) {
      setStatusMessage('Please fill in all fields');
      return;
    }

    setLoading(true);
    setStatusMessage('');
    try {
      const decimals = tokenInfo?.decimals ?? 7;
      const amount = Math.floor(Number(transferAmount) * Math.pow(10, decimals));

      client.options.publicKey = publicKey;
      client.options.signTransaction = signTransaction;

      const tx = await client.transfer({
        from: publicKey,
        to: transferTo,
        amount: BigInt(amount),
      });

      await tx.signAndSend();
      setStatusMessage(`✅ Transferred ${transferAmount} ${tokenInfo?.symbol}`);
      setTransferTo('');
      setTransferAmount('');
      
      // Reload data after transfer
      setTimeout(() => loadData(false), 2000);
    } catch (error: any) {
      console.error('Transfer error:', error);
      setStatusMessage(`❌ Transfer failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleMint = async () => {
    if (!publicKey || !mintTo || !mintAmount) {
      setStatusMessage('Please fill in all fields');
      return;
    }

    setLoading(true);
    setStatusMessage('');
    try {
      const decimals = tokenInfo?.decimals ?? 7;
      const amount = Math.floor(Number(mintAmount) * Math.pow(10, decimals));

      client.options.publicKey = publicKey;
      client.options.signTransaction = signTransaction;

      const tx = await client.mint({
        to: mintTo,
        amount: BigInt(amount),
      });

      await tx.signAndSend();
      setStatusMessage(`✅ Minted ${mintAmount} ${tokenInfo?.symbol}`);
      setMintTo('');
      setMintAmount('');
      
      // Reload data after mint
      setTimeout(() => loadData(false), 2000);
    } catch (error: any) {
      console.error('Mint error:', error);
      setStatusMessage(`❌ Mint failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initWallet = async () => {
      const key = await getPublicKey();
      setPublicKey(key);
    };
    initWallet();
  }, []);

  useEffect(() => {
    loadData();
    
    // Poll every 10 seconds for real-time updates
    const interval = setInterval(() => {
      loadData(false);
    }, 10000);

    return () => clearInterval(interval);
  }, [publicKey]);

  if (loading && !tokenInfo) {
    return (
      <div className="app">
        <div className="loading">Loading token data...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header>
        <h1>
          💰 {tokenInfo?.name} ({tokenInfo?.symbol})
        </h1>
        <div className="live-indicator">
          <span className="pulse"></span>
          Live
        </div>
      </header>

      <div className="wallet-section">
        {!publicKey ? (
          <button onClick={handleConnect} className="connect-btn">
            Connect Wallet
          </button>
        ) : (
          <div className="wallet-info">
            <p className="wallet-address">
              Connected: {publicKey.slice(0, 8)}...{publicKey.slice(-8)}
            </p>
            <button onClick={handleDisconnect} className="disconnect-btn">
              Disconnect
            </button>
          </div>
        )}
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Supply</div>
          <div className="stat-value">
            {tokenInfo?.totalSupply} {tokenInfo?.symbol}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Decimals</div>
          <div className="stat-value">{tokenInfo?.decimals}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Your Balance</div>
          <div className="stat-value">
            {publicKey ? `${userBalance} ${tokenInfo?.symbol}` : 'Not connected'}
          </div>
        </div>
      </div>

      {statusMessage && (
        <div className={`status-message ${statusMessage.startsWith('✅') ? 'success' : 'error'}`}>
          {statusMessage}
        </div>
      )}

      <div className="actions-grid">
        <div className="action-card">
          <h3>💸 Transfer Tokens</h3>
          <div className="form-group">
            <label>Recipient Address</label>
            <input
              type="text"
              placeholder="GXXXXXXX..."
              value={transferTo}
              onChange={(e) => setTransferTo(e.target.value)}
              disabled={!publicKey || loading}
            />
          </div>
          <div className="form-group">
            <label>Amount ({tokenInfo?.symbol})</label>
            <input
              type="number"
              placeholder="0.00"
              value={transferAmount}
              onChange={(e) => setTransferAmount(e.target.value)}
              disabled={!publicKey || loading}
              step="0.0000001"
            />
          </div>
          <button
            onClick={handleTransfer}
            disabled={!publicKey || loading || !transferTo || !transferAmount}
            className="action-btn"
          >
            {loading ? 'Processing...' : 'Transfer'}
          </button>
        </div>

        <div className="action-card">
          <h3>🎁 Mint Tokens</h3>
          <div className="form-group">
            <label>Recipient Address</label>
            <input
              type="text"
              placeholder="GXXXXXXX..."
              value={mintTo}
              onChange={(e) => setMintTo(e.target.value)}
              disabled={!publicKey || loading}
            />
          </div>
          <div className="form-group">
            <label>Amount ({tokenInfo?.symbol})</label>
            <input
              type="number"
              placeholder="0.00"
              value={mintAmount}
              onChange={(e) => setMintAmount(e.target.value)}
              disabled={!publicKey || loading}
              step="0.0000001"
            />
          </div>
          <button
            onClick={handleMint}
            disabled={!publicKey || loading || !mintTo || !mintAmount}
            className="action-btn"
          >
            {loading ? 'Processing...' : 'Mint'}
          </button>
          <p className="hint">⚠️ Only admin can mint tokens</p>
        </div>
      </div>

      <footer>
        <p>
          Contract ID:{' '}
          <a
            href={`https://stellar.expert/explorer/testnet/contract/${CONTRACT_ID}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {CONTRACT_ID.slice(0, 8)}...{CONTRACT_ID.slice(-8)}
          </a>
        </p>
        <p>
          Network: <strong>Stellar Testnet</strong>
        </p>
      </footer>
    </div>
  );
}

export default App;
