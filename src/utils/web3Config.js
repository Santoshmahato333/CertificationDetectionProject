import Web3 from 'web3';

const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS;
const sepoliaRPC = import.meta.env.VITE_SEPOLIA_RPC;

// Contract ABI will be imported from compiled artifacts
let contractABI = null;

// Load ABI dynamically
async function loadContractABI() {
  if (!contractABI) {
    try {
      const artifactModule = await import('../contracts/CertificateVerification.json');
      contractABI = artifactModule.abi;
    } catch (error) {
      console.error('Error loading contract ABI:', error);
      // Fallback ABI with essential functions
      contractABI = [
        {
          "inputs": [{"internalType": "bytes32","name": "_certificateHash","type": "bytes32"},{"internalType": "string","name": "_studentName","type": "string"},{"internalType": "string","name": "_course","type": "string"}],
          "name": "issueCertificate",
          "outputs": [],
          "stateMutability": "nonpayable",
          "type": "function"
        },
        {
          "inputs": [{"internalType": "bytes32","name": "_certificateHash","type": "bytes32"}],
          "name": "verifyCertificate",
          "outputs": [{"internalType": "string","name": "studentName","type": "string"},{"internalType": "string","name": "course","type": "string"},{"internalType": "uint256","name": "dateIssued","type": "uint256"},{"internalType": "address","name": "issuer","type": "address"},{"internalType": "bool","name": "isValid","type": "bool"},{"internalType": "bool","name": "isRevoked","type": "bool"}],
          "stateMutability": "view",
          "type": "function"
        },
        {
          "inputs": [{"internalType": "bytes32","name": "_certificateHash","type": "bytes32"}],
          "name": "revokeCertificate",
          "outputs": [],
          "stateMutability": "nonpayable",
          "type": "function"
        }
      ];
    }
  }
  return contractABI;
}

/**
 * Get Web3 instance
 */
export const getWeb3 = () => {
  if (window.ethereum) {
    return new Web3(window.ethereum);
  }
  // Fallback to Sepolia RPC if MetaMask not available
  return new Web3(new Web3.providers.HttpProvider(sepoliaRPC));
};

/**
 * Get Contract instance
 */
export const getContract = async (web3) => {
  const abi = await loadContractABI();
  return new web3.eth.Contract(abi, contractAddress);
};

/**
 * Connect to MetaMask wallet
 */
export const connectWallet = async () => {
  if (!window.ethereum) {
    alert('Please install MetaMask to use this application!');
    return null;
  }
  
  try {
    // Request account access
    const accounts = await window.ethereum.request({ 
      method: 'eth_requestAccounts' 
    });
    
    // Check if connected to Sepolia
    const chainId = await window.ethereum.request({ method: 'eth_chainId' });
    
    if (chainId !== '0xaa36a7') { // Sepolia chainId
      try {
        // Try to switch to Sepolia
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: '0xaa36a7' }],
        });
      } catch (switchError) {
        // If Sepolia is not added, add it
        if (switchError.code === 4902) {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: '0xaa36a7',
              chainName: 'Sepolia Testnet',
              nativeCurrency: {
                name: 'Sepolia ETH',
                symbol: 'ETH',
                decimals: 18
              },
              rpcUrls: ['https://sepolia.infura.io/v3/'],
              blockExplorerUrls: ['https://sepolia.etherscan.io']
            }]
          });
        } else {
          throw switchError;
        }
      }
    }
    
    return accounts[0];
  } catch (error) {
    console.error('Error connecting wallet:', error);
    return null;
  }
};

/**
 * Get current connected account
 */
export const getCurrentAccount = async () => {
  if (!window.ethereum) return null;
  
  try {
    const accounts = await window.ethereum.request({ 
      method: 'eth_accounts' 
    });
    return accounts[0] || null;
  } catch (error) {
    console.error('Error getting current account:', error);
    return null;
  }
};

/**
 * Format wallet address for display
 */
export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
};

/**
 * Create certificate hash
 */
export const createCertificateHash = (web3, studentName, course, dateIssued, certId) => {
  const dataToHash = `${studentName}${course}${dateIssued}${certId}`;
  return web3.utils.sha3(dataToHash);
};

/**
 * Listen for account changes
 */
export const onAccountsChanged = (callback) => {
  if (window.ethereum) {
    window.ethereum.on('accountsChanged', callback);
  }
};

/**
 * Listen for network changes
 */
export const onChainChanged = (callback) => {
  if (window.ethereum) {
    window.ethereum.on('chainChanged', callback);
  }
};
