import React, { useState, useEffect } from 'react';
import { Search, Wallet, TrendingUp, TrendingDown, AlertCircle, Plus, X, RefreshCw, Eye, Trash2 } from 'lucide-react';

const WalletTrackerApp = () => {
  const [activeTab, setActiveTab] = useState('analyze');
  const [walletInput, setWalletInput] = useState('');
  const [clusterName, setClusterName] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [trackedWallets, setTrackedWallets] = useState([]);
  const [monitoredWallets, setMonitoredWallets] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [apiConfig, setApiConfig] = useState({
    heliusKey: '',
    telegramToken: '',
    telegramChatId: '',
    airtableToken: '',
    airtableBaseId: ''
  });
  const [showConfig, setShowConfig] = useState(false);

  // Load config from localStorage
  useEffect(() => {
    const savedConfig = localStorage.getItem('walletTrackerConfig');
    if (savedConfig) {
      setApiConfig(JSON.parse(savedConfig));
    }
    
    const savedTracked = localStorage.getItem('trackedWallets');
    if (savedTracked) {
      setTrackedWallets(JSON.parse(savedTracked));
    }
    
    const savedMonitored = localStorage.getItem('monitoredWallets');
    if (savedMonitored) {
      setMonitoredWallets(JSON.parse(savedMonitored));
    }
  }, []);

  // Save config to localStorage
  const saveConfig = () => {
    localStorage.setItem('walletTrackerConfig', JSON.stringify(apiConfig));
    setShowConfig(false);
    alert('✅ Configuration saved!');
  };

  // Analyze wallet function
  const analyzeWallet = async () => {
    if (!walletInput) {
      alert('Please enter a wallet address');
      return;
    }
    
    if (!apiConfig.heliusKey) {
      alert('Please configure your API keys first');
      setShowConfig(true);
      return;
    }

    setLoading(true);
    
    try {
      // Call Helius API to get transactions
      const response = await fetch(
        `https://api.helius.xyz/v0/addresses/${walletInput}/transactions?api-key=${apiConfig.heliusKey}&limit=100`
      );
      
      if (!response.ok) throw new Error('Failed to fetch wallet data');
      
      const transactions = await response.json();
      
      // Process transactions to find funding and exit wallets
      const fundingSources = {};
      const exitWallets = {};
      
      transactions.forEach(tx => {
        if (tx.nativeTransfers) {
          tx.nativeTransfers.forEach(transfer => {
            const amount = transfer.amount / 1e9; // Convert lamports to SOL
            
            if (amount < 0.1) return; // Ignore dust
            
            if (transfer.toUserAccount === walletInput) {
              // Received SOL
              fundingSources[transfer.fromUserAccount] = 
                (fundingSources[transfer.fromUserAccount] || 0) + amount;
            } else if (transfer.fromUserAccount === walletInput) {
              // Sent SOL
              exitWallets[transfer.toUserAccount] = 
                (exitWallets[transfer.toUserAccount] || 0) + amount;
            }
          });
        }
      });
      
      // Sort and get top 5
      const topFunding = Object.entries(fundingSources)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
      
      const topExits = Object.entries(exitWallets)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
      
      const result = {
        wallet: walletInput,
        clusterName: clusterName || `Wallet_${walletInput.slice(0, 6)}`,
        fundingWallets: topFunding,
        exitWallets: topExits,
        totalFunded: Object.values(fundingSources).reduce((a, b) => a + b, 0),
        totalExits: Object.values(exitWallets).reduce((a, b) => a + b, 0),
        timestamp: new Date().toISOString()
      };
      
      setAnalysisResult(result);
      
      // Save to tracked wallets
      const newTracked = [...trackedWallets, result];
      setTrackedWallets(newTracked);
      localStorage.setItem('trackedWallets', JSON.stringify(newTracked));
      
      // Send Telegram notification if configured
      if (apiConfig.telegramToken && apiConfig.telegramChatId) {
        sendTelegramAlert(result);
      }
      
    } catch (error) {
      console.error('Error analyzing wallet:', error);
      alert('Error analyzing wallet. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  // Send Telegram alert
  const sendTelegramAlert = async (result) => {
    const message = `
🎯 <b>New Cluster Tracked: ${result.clusterName}</b>

<b>Main Wallet:</b>
<code>${result.wallet.slice(0, 16)}...</code>

<b>💰 Top Funding Sources:</b>
${result.fundingWallets.map((w, i) => 
  `${i + 1}. <code>${w[0].slice(0, 16)}...</code>\n   ${w[1].toFixed(2)} SOL`
).join('\n')}

<b>🚪 Top Exit Wallets:</b>
${result.exitWallets.map((w, i) => 
  `${i + 1}. <code>${w[0].slice(0, 16)}...</code>\n   ${w[1].toFixed(2)} SOL`
).join('\n')}

<b>📊 Summary:</b>
Total Received: ${result.totalFunded.toFixed(2)} SOL
Total Sent: ${result.totalExits.toFixed(2)} SOL
Net Flow: ${(result.totalFunded - result.totalExits).toFixed(2)} SOL
    `.trim();
    
    try {
      await fetch(`https://api.telegram.org/bot${apiConfig.telegramToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: apiConfig.telegramChatId,
          text: message,
          parse_mode: 'HTML'
        })
      });
    } catch (error) {
      console.error('Failed to send Telegram alert:', error);
    }
  };

  // Add to monitoring
  const addToMonitoring = (wallet, tag) => {
    const newMonitored = [...monitoredWallets, { address: wallet, tag, addedAt: new Date().toISOString() }];
    setMonitoredWallets(newMonitored);
    localStorage.setItem('monitoredWallets', JSON.stringify(newMonitored));
    alert(`✅ Added ${tag} to monitoring`);
  };

  // Remove from monitoring
  const removeFromMonitoring = (address) => {
    const newMonitored = monitoredWallets.filter(w => w.address !== address);
    setMonitoredWallets(newMonitored);
    localStorage.setItem('monitoredWallets', JSON.stringify(newMonitored));
  };

  // Config Modal
  const ConfigModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">API Configuration</h2>
          <button onClick={() => setShowConfig(false)} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Helius API Key</label>
            <input
              type="password"
              value={apiConfig.heliusKey}
              onChange={(e) => setApiConfig({...apiConfig, heliusKey: e.target.value})}
              placeholder="Get from helius.dev"
              className="w-full bg-gray-800 text-white px-4 py-2 rounded border border-gray-700 focus:border-blue-500 outline-none"
            />
          </div>
          
          <div>
            <label className="block text-sm text-gray-400 mb-1">Telegram Bot Token</label>
            <input
              type="password"
              value={apiConfig.telegramToken}
              onChange={(e) => setApiConfig({...apiConfig, telegramToken: e.target.value})}
              placeholder="Get from @BotFather"
              className="w-full bg-gray-800 text-white px-4 py-2 rounded border border-gray-700 focus:border-blue-500 outline-none"
            />
          </div>
          
          <div>
            <label className="block text-sm text-gray-400 mb-1">Telegram Chat ID</label>
            <input
              type="text"
              value={apiConfig.telegramChatId}
              onChange={(e) => setApiConfig({...apiConfig, telegramChatId: e.target.value})}
              placeholder="Your chat ID"
              className="w-full bg-gray-800 text-white px-4 py-2 rounded border border-gray-700 focus:border-blue-500 outline-none"
            />
          </div>
          
          <div>
            <label className="block text-sm text-gray-400 mb-1">Airtable Token (Optional)</label>
            <input
              type="password"
              value={apiConfig.airtableToken}
              onChange={(e) => setApiConfig({...apiConfig, airtableToken: e.target.value})}
              placeholder="Optional"
              className="w-full bg-gray-800 text-white px-4 py-2 rounded border border-gray-700 focus:border-blue-500 outline-none"
            />
          </div>
          
          <div>
            <label className="block text-sm text-gray-400 mb-1">Airtable Base ID (Optional)</label>
            <input
              type="text"
              value={apiConfig.airtableBaseId}
              onChange={(e) => setApiConfig({...apiConfig, airtableBaseId: e.target.value})}
              placeholder="Optional"
              className="w-full bg-gray-800 text-white px-4 py-2 rounded border border-gray-700 focus:border-blue-500 outline-none"
            />
          </div>
          
          <button
            onClick={saveConfig}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded font-medium"
          >
            Save Configuration
          </button>
          
          <p className="text-xs text-gray-500 text-center">
            Your keys are stored locally in your browser only
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4">
      {showConfig && <ConfigModal />}
      
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Wallet Tracker
          </h1>
          <button
            onClick={() => setShowConfig(true)}
            className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded text-sm"
          >
            ⚙️ Configure APIs
          </button>
        </div>
        <p className="text-gray-400">Track Solana whale wallets and insider clusters</p>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex gap-2 border-b border-gray-800">
          <button
            onClick={() => setActiveTab('analyze')}
            className={`px-6 py-3 font-medium ${
              activeTab === 'analyze'
                ? 'border-b-2 border-blue-500 text-blue-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            🔍 Analyze Wallet
          </button>
          <button
            onClick={() => setActiveTab('clusters')}
            className={`px-6 py-3 font-medium ${
              activeTab === 'clusters'
                ? 'border-b-2 border-blue-500 text-blue-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            📊 Tracked Clusters
          </button>
          <button
            onClick={() => setActiveTab('monitor')}
            className={`px-6 py-3 font-medium ${
              activeTab === 'monitor'
                ? 'border-b-2 border-blue-500 text-blue-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            👀 Monitoring ({monitoredWallets.length})
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Analyze Tab */}
        {activeTab === 'analyze' && (
          <div className="space-y-6">
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h2 className="text-xl font-bold mb-4">Analyze New Wallet</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Wallet Address</label>
                  <input
                    type="text"
                    value={walletInput}
                    onChange={(e) => setWalletInput(e.target.value)}
                    placeholder="Enter Solana wallet address..."
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded border border-gray-700 focus:border-blue-500 outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Cluster Name (Optional)</label>
                  <input
                    type="text"
                    value={clusterName}
                    onChange={(e) => setClusterName(e.target.value)}
                    placeholder="e.g., Trader1, DevTeam, etc."
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded border border-gray-700 focus:border-blue-500 outline-none"
                  />
                </div>
                
                <button
                  onClick={analyzeWallet}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-6 py-3 rounded font-medium flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="animate-spin" size={20} />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Search size={20} />
                      Analyze Wallet
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Analysis Result */}
            {analysisResult && (
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                <h2 className="text-xl font-bold mb-4">
                  Analysis: {analysisResult.clusterName}
                </h2>
                
                <div className="mb-6 p-4 bg-gray-800 rounded">
                  <div className="text-sm text-gray-400 mb-1">Main Wallet</div>
                  <div className="font-mono text-sm">{analysisResult.wallet}</div>
                  <div className="mt-2 text-sm">
                    <a 
                      href={`https://solscan.io/account/${analysisResult.wallet}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300"
                    >
                      View on Solscan →
                    </a>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-800 p-4 rounded">
                    <div className="text-gray-400 text-sm mb-1">Total Funded</div>
                    <div className="text-2xl font-bold text-green-400">
                      {analysisResult.totalFunded.toFixed(2)} SOL
                    </div>
                  </div>
                  <div className="bg-gray-800 p-4 rounded">
                    <div className="text-gray-400 text-sm mb-1">Total Exits</div>
                    <div className="text-2xl font-bold text-red-400">
                      {analysisResult.totalExits.toFixed(2)} SOL
                    </div>
                  </div>
                  <div className="bg-gray-800 p-4 rounded">
                    <div className="text-gray-400 text-sm mb-1">Net Flow</div>
                    <div className={`text-2xl font-bold ${
                      (analysisResult.totalFunded - analysisResult.totalExits) > 0 
                        ? 'text-green-400' 
                        : 'text-red-400'
                    }`}>
                      {(analysisResult.totalFunded - analysisResult.totalExits).toFixed(2)} SOL
                    </div>
                  </div>
                </div>

                {/* Funding Wallets */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <TrendingUp className="text-green-400" size={20} />
                    Top Funding Sources
                  </h3>
                  <div className="space-y-2">
                    {analysisResult.fundingWallets.map((wallet, i) => (
                      <div key={i} className="bg-gray-800 p-4 rounded flex items-center justify-between">
                        <div className="flex-1">
                          <div className="font-mono text-sm mb-1">{wallet[0]}</div>
                          <div className="text-green-400 font-bold">{wallet[1].toFixed(2)} SOL</div>
                        </div>
                        <button
                          onClick={() => addToMonitoring(wallet[0], `${analysisResult.clusterName}-Funding${i+1}`)}
                          className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm flex items-center gap-1"
                        >
                          <Eye size={16} />
                          Monitor
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Exit Wallets */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <TrendingDown className="text-red-400" size={20} />
                    Top Exit Wallets
                  </h3>
                  <div className="space-y-2">
                    {analysisResult.exitWallets.map((wallet, i) => (
                      <div key={i} className="bg-gray-800 p-4 rounded flex items-center justify-between">
                        <div className="flex-1">
                          <div className="font-mono text-sm mb-1">{wallet[0]}</div>
                          <div className="text-red-400 font-bold">{wallet[1].toFixed(2)} SOL</div>
                        </div>
                        <button
                          onClick={() => addToMonitoring(wallet[0], `${analysisResult.clusterName}-Exit${i+1}`)}
                          className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm flex items-center gap-1"
                        >
                          <Eye size={16} />
                          Monitor
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tracked Clusters Tab */}
        {activeTab === 'clusters' && (
          <div className="space-y-4">
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h2 className="text-xl font-bold mb-4">Tracked Clusters ({trackedWallets.length})</h2>
              
              {trackedWallets.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <Wallet size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No clusters tracked yet</p>
                  <p className="text-sm mt-2">Analyze a wallet to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {trackedWallets.reverse().map((cluster, i) => (
                    <div key={i} className="bg-gray-800 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-lg">{cluster.clusterName}</h3>
                          <p className="text-sm text-gray-400 font-mono">{cluster.wallet}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(cluster.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="text-gray-400">Funding Sources</div>
                          <div className="font-bold">{cluster.fundingWallets.length}</div>
                        </div>
                        <div>
                          <div className="text-gray-400">Exit Wallets</div>
                          <div className="font-bold">{cluster.exitWallets.length}</div>
                        </div>
                        <div>
                          <div className="text-gray-400">Net Flow</div>
                          <div className={`font-bold ${
                            (cluster.totalFunded - cluster.totalExits) > 0 ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {(cluster.totalFunded - cluster.totalExits).toFixed(2)} SOL
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Monitoring Tab */}
        {activeTab === 'monitor' && (
          <div className="space-y-4">
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Monitored Wallets ({monitoredWallets.length})</h2>
                <div className="text-sm text-gray-400">
                  {monitoredWallets.length > 0 && '💡 Check Telegram for real-time alerts'}
                </div>
              </div>
              
              {monitoredWallets.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <Eye size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No wallets being monitored</p>
                  <p className="text-sm mt-2">Add wallets from the analysis results</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {monitoredWallets.map((wallet, i) => (
                    <div key={i} className="bg-gray-800 p-4 rounded flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-bold mb-1">{wallet.tag}</div>
                        <div className="font-mono text-sm text-gray-400">{wallet.address}</div>
                        <div className="text-xs text-gray-500 mt-1">
                          Added: {new Date(wallet.addedAt).toLocaleString()}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={`https://solscan.io/account/${wallet.address}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded text-sm"
                        >
                          View
                        </a>
                        <button
                          onClick={() => removeFromMonitoring(wallet.address)}
                          className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded text-sm flex items-center gap-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="bg-blue-900 bg-opacity-30 border border-blue-700 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-blue-400 flex-shrink-0 mt-1" size={20} />
                <div className="text-sm">
                  <p className="font-semibold text-blue-400 mb-1">Monitoring Note</p>
                  <p className="text-gray-300">
                    This interface tracks wallets locally in your browser. For real-time 24/7 monitoring with Telegram alerts, 
                    use the Python script from the backend files with a server/Railway deployment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WalletTrackerApp;
