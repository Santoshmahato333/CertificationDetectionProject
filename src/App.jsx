import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import IssueCertificate from './components/IssueCertificate';
import VerifyCertificate from './components/VerifyCertificate';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <Header />
        
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/issue" element={<IssueCertificate />} />
            <Route path="/verify" element={<VerifyCertificate />} />
          </Routes>
        </main>

        <footer className="bg-gray-800 text-white mt-16 py-8">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-400">
              © 2025 Blockchain Certificate Verification System
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Built with React, Ethereum, and Web3
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
