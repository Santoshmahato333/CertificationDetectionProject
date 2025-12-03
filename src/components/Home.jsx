import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Blockchain Certificate Verification
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Issue and verify educational certificates on the Ethereum blockchain.
          Tamper-proof, transparent, and instantly verifiable.
        </p>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          <div className="text-4xl mb-4">🔒</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Secure & Immutable</h3>
          <p className="text-gray-600">
            Certificates are stored on the Ethereum blockchain, making them tamper-proof and permanent.
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          <div className="text-4xl mb-4">⚡</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Instant Verification</h3>
          <p className="text-gray-600">
            Verify any certificate instantly using its unique ID. No need to contact the issuing institution.
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          <div className="text-4xl mb-4">🌐</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Decentralized</h3>
          <p className="text-gray-600">
            No central authority. Built on Web3 technology for maximum transparency and trust.
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <Link
          to="/issue"
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          <div className="text-4xl mb-4">📜</div>
          <h3 className="text-2xl font-bold mb-2">Issue Certificate</h3>
          <p className="text-blue-100">
            Create a new blockchain-verified certificate for a student
          </p>
        </Link>

        <Link
          to="/verify"
          className="bg-gradient-to-r from-green-600 to-teal-600 text-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          <div className="text-4xl mb-4">✅</div>
          <h3 className="text-2xl font-bold mb-2">Verify Certificate</h3>
          <p className="text-green-100">
            Check the authenticity of any certificate using its ID
          </p>
        </Link>
      </div>

      {/* How It Works */}
      <div className="bg-white rounded-lg shadow-lg p-8 mt-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">How It Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold text-blue-600 mb-4">Issuing a Certificate</h3>
            <ol className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="font-bold text-blue-600 mr-2">1.</span>
                <span>Connect your MetaMask wallet (Sepolia network)</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-blue-600 mr-2">2.</span>
                <span>Fill in student details (name, course, date)</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-blue-600 mr-2">3.</span>
                <span>Submit the form and confirm the blockchain transaction</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-blue-600 mr-2">4.</span>
                <span>Receive a unique certificate ID and QR code</span>
              </li>
            </ol>
          </div>

          <div>
            <h3 className="text-xl font-bold text-green-600 mb-4">Verifying a Certificate</h3>
            <ol className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="font-bold text-green-600 mr-2">1.</span>
                <span>Enter the certificate ID or scan the QR code</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-green-600 mr-2">2.</span>
                <span>Click "Verify" to check the blockchain</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-green-600 mr-2">3.</span>
                <span>View certificate details and blockchain confirmation</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-green-600 mr-2">4.</span>
                <span>See the verified badge with 3D animation</span>
              </li>
            </ol>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg shadow-lg p-8 mt-12">
        <h2 className="text-3xl font-bold mb-6 text-center">Built With</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl mb-2">⚛️</div>
            <p className="font-semibold">React</p>
          </div>
          <div>
            <div className="text-3xl mb-2">⛓️</div>
            <p className="font-semibold">Ethereum</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🦊</div>
            <p className="font-semibold">MetaMask</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🗄️</div>
            <p className="font-semibold">Supabase</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
