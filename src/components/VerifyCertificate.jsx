import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getWeb3, getContract } from '../utils/web3Config';
import { getCertificateById } from '../utils/supabaseClient';
import ThreeAnimation from './ThreeAnimation';

function VerifyCertificate() {
  const [searchParams] = useSearchParams();
  const [certificateId, setCertificateId] = useState(searchParams.get('id') || '');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Auto-verify if ID in URL
    const idFromUrl = searchParams.get('id');
    if (idFromUrl && !result) {
      setCertificateId(idFromUrl);
      handleVerify(idFromUrl);
    }
  }, [searchParams]);

  const handleVerify = async (idToVerify = certificateId) => {
    if (!idToVerify.trim()) {
      setError('Please enter a certificate ID');
      return;
    }

    setIsVerifying(true);
    setError(null);
    setResult(null);

    try {
      // 1. Query Supabase for certificate details
      const certData = await getCertificateById(idToVerify);

      if (!certData) {
        setResult({ status: 'not_found' });
        return;
      }

      // 2. Verify on blockchain
      const web3 = getWeb3();
      const contract = await getContract(web3);

      const certFromChain = await contract.methods
        .verifyCertificate(certData.certificate_hash)
        .call();

      // 3. Compare data
      const isValid =
        certFromChain.isValid &&
        certFromChain.studentName === certData.student_name &&
        certFromChain.course === certData.course &&
        !certFromChain.isRevoked &&
        !certData.is_revoked;

      // 4. Display result
      if (isValid) {
        setResult({
          status: 'verified',
          data: {
            certificateId: certData.certificate_id,
            studentName: certData.student_name,
            course: certData.course,
            dateIssued: certData.date_issued,
            issuer: certData.issuer_address,
            transactionHash: certData.transaction_hash,
            blockchainTimestamp: certFromChain.dateIssued
          }
        });
      } else {
        setResult({
          status: 'invalid',
          reason: certFromChain.isRevoked || certData.is_revoked
            ? 'Certificate has been revoked'
            : 'Certificate data does not match blockchain records'
        });
      }
    } catch (err) {
      console.error('Error verifying certificate:', err);
      setError('Failed to verify certificate. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTimestamp = (timestamp) => {
    return new Date(Number(timestamp) * 1000).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Verify Certificate</h2>

        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <span className="text-red-500">❌</span>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Search Form */}
        <div className="mb-8">
          <label htmlFor="certificateId" className="block text-sm font-medium text-gray-700 mb-2">
            Certificate ID
          </label>
          <div className="flex space-x-3">
            <input
              type="text"
              id="certificateId"
              value={certificateId}
              onChange={(e) => setCertificateId(e.target.value)}
              placeholder="Enter certificate ID (e.g., CERT-1234567890-abc123)"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={() => handleVerify()}
              disabled={isVerifying}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isVerifying ? (
                <span className="flex items-center">
                  <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Verifying...
                </span>
              ) : (
                'Verify'
              )}
            </button>
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-6">
            {result.status === 'verified' && (
              <>
                {/* Three.js Animation */}
                <div className="h-64 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg overflow-hidden">
                  <ThreeAnimation />
                </div>

                {/* Success Badge */}
                <div className="bg-green-50 border-l-4 border-green-500 p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <span className="text-4xl">✅</span>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-2xl font-bold text-green-800">Certificate Verified!</h3>
                      <p className="text-green-700 mt-1">
                        This certificate is authentic and recorded on the blockchain.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Certificate Details */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-lg border-2 border-blue-200">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    Certificate Details
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 font-semibold">Student Name</p>
                      <p className="text-lg font-bold text-gray-800">{result.data.studentName}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 font-semibold">Course</p>
                      <p className="text-lg font-bold text-gray-800">{result.data.course}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 font-semibold">Date Issued</p>
                      <p className="text-lg text-gray-800">{formatDate(result.data.dateIssued)}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 font-semibold">Certificate ID</p>
                      <p className="text-sm font-mono bg-white p-2 rounded border">
                        {result.data.certificateId}
                      </p>
                    </div>

                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-600 font-semibold">Issuer Address</p>
                      <p className="text-sm font-mono bg-white p-2 rounded border break-all">
                        {result.data.issuer}
                      </p>
                    </div>

                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-600 font-semibold">Blockchain Transaction</p>
                      <a
                        href={`https://sepolia.etherscan.io/tx/${result.data.transactionHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-mono text-blue-600 hover:underline break-all"
                      >
                        {result.data.transactionHash}
                      </a>
                    </div>

                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-600 font-semibold">Blockchain Timestamp</p>
                      <p className="text-sm text-gray-800">
                        {formatTimestamp(result.data.blockchainTimestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {result.status === 'not_found' && (
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <span className="text-3xl">⚠️</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-yellow-800">Certificate Not Found</h3>
                    <p className="text-yellow-700 mt-2">
                      No certificate with this ID exists in our records.
                    </p>
                    <p className="text-sm text-yellow-600 mt-2">
                      Please check the certificate ID and try again.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {result.status === 'invalid' && (
              <div className="bg-red-50 border-l-4 border-red-500 p-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <span className="text-3xl">❌</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-red-800">Invalid Certificate</h3>
                    <p className="text-red-700 mt-2">
                      This certificate could not be verified.
                    </p>
                    {result.reason && (
                      <p className="text-sm text-red-600 mt-2">Reason: {result.reason}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Verify Another Button */}
            <button
              onClick={() => {
                setResult(null);
                setCertificateId('');
              }}
              className="w-full bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            >
              Verify Another Certificate
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default VerifyCertificate;
