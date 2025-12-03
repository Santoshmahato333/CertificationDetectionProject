import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { connectWallet, formatAddress, onAccountsChanged } from '../utils/web3Config';

function Header() {
  const [account, setAccount] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Check if already connected
    checkConnection();

    // Listen for account changes
    onAccountsChanged((accounts) => {
      if (accounts.length === 0) {
        setAccount(null);
      } else {
        setAccount(accounts[0]);
      }
    });
  }, []);

  const checkConnection = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          setAccount(accounts[0]);
        }
      } catch (error) {
        console.error('Error checking connection:', error);
      }
    }
  };

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      const connectedAccount = await connectWallet();
      if (connectedAccount) {
        setAccount(connectedAccount);
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-2xl">🎓</span>
            </div>
            <span className="text-xl font-bold">CertChain</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-6">
            <Link
              to="/"
              className={`hover:text-blue-200 transition-colors ${
                isActive('/') ? 'border-b-2 border-white font-semibold' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/issue"
              className={`hover:text-blue-200 transition-colors ${
                isActive('/issue') ? 'border-b-2 border-white font-semibold' : ''
              }`}
            >
              Issue Certificate
            </Link>
            <Link
              to="/verify"
              className={`hover:text-blue-200 transition-colors ${
                isActive('/verify') ? 'border-b-2 border-white font-semibold' : ''
              }`}
            >
              Verify Certificate
            </Link>
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-4">
            {/* Network Indicator */}
            <div className="hidden sm:flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">Sepolia</span>
            </div>

            {/* Connect Button */}
            {account ? (
              <div className="bg-white/10 px-4 py-2 rounded-lg flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="font-mono text-sm">{formatAddress(account)}</span>
              </div>
            ) : (
              <button
                onClick={handleConnect}
                disabled={isConnecting}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isConnecting ? 'Connecting...' : 'Connect Wallet'}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden mt-4 flex justify-center space-x-4">
          <Link
            to="/"
            className={`px-3 py-1 rounded ${
              isActive('/') ? 'bg-white/20' : 'hover:bg-white/10'
            }`}
          >
            Home
          </Link>
          <Link
            to="/issue"
            className={`px-3 py-1 rounded ${
              isActive('/issue') ? 'bg-white/20' : 'hover:bg-white/10'
            }`}
          >
            Issue
          </Link>
          <Link
            to="/verify"
            className={`px-3 py-1 rounded ${
              isActive('/verify') ? 'bg-white/20' : 'hover:bg-white/10'
            }`}
          >
            Verify
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
