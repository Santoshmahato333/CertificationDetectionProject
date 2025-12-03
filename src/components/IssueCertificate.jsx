import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { getWeb3, getContract, getCurrentAccount, createCertificateHash } from '../utils/web3Config';
import { insertCertificate } from '../utils/supabaseClient';

function IssueCertificate() {
  const [formData, setFormData] = useState({
    studentName: '',
    course: '',
    dateIssued: new Date().toISOString().split('T')[0]
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setResult(null);

    try {
      // 1. Check wallet connection
      const account = await getCurrentAccount();
      if (!account) {
        throw new Error('Please connect your MetaMask wallet first');
      }

      // 2. Generate unique certificate ID
      const certId = `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      // 3. Get Web3 and Contract instances
      const web3 = getWeb3();
      const contract = await getContract(web3);

      // 4. Create certificate hash
      const certHash = createCertificateHash(
        web3,
        formData.studentName,
        formData.course,
        formData.dateIssued,
        certId
      );

      console.log('Issuing certificate with hash:', certHash);

      // 5. Call smart contract
      const tx = await contract.methods
        .issueCertificate(certHash, formData.studentName, formData.course)
        .send({ from: account });

      console.log('Transaction successful:', tx.transactionHash);

      // 6. Save to Supabase
      const certificateData = {
        certificate_hash: certHash,
        certificate_id: certId,
        student_name: formData.studentName,
        course: formData.course,
        date_issued: formData.dateIssued,
        issuer_address: account,
        transaction_hash: tx.transactionHash,
        is_revoked: false
      };

      await insertCertificate(certificateData);

      // 7. Display success
      const verificationLink = `${window.location.origin}/verify?id=${certId}`;
      
      setResult({
        certificateId: certId,
        transactionHash: tx.transactionHash,
        verificationLink: verificationLink
      });

      // Reset form
      setFormData({
        studentName: '',
        course: '',
        dateIssued: new Date().toISOString().split('T')[0]
      });

    } catch (err) {
      console.error('Error issuing certificate:', err);
      setError(err.message || 'Failed to issue certificate. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Issue New Certificate</h2>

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

        {!result ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="studentName" className="block text-sm font-medium text-gray-700 mb-2">
                Student Name *
              </label>
              <input
                type="text"
                id="studentName"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter student's full name"
              />
            </div>

            <div>
              <label htmlFor="course" className="block text-sm font-medium text-gray-700 mb-2">
                Course Name *
              </label>
              <input
                type="text"
                id="course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Blockchain Development"
              />
            </div>

            <div>
              <label htmlFor="dateIssued" className="block text-sm font-medium text-gray-700 mb-2">
                Date Issued *
              </label>
              <input
                type="date"
                id="dateIssued"
                name="dateIssued"
                value={formData.dateIssued}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Issuing Certificate...
                </span>
              ) : (
                'Issue Certificate'
              )}
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            {/* Success Message */}
            <div className="bg-green-50 border-l-4 border-green-500 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <span className="text-green-500 text-2xl">✅</span>
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-semibold text-green-800">Certificate Issued Successfully!</h3>
                  <p className="text-sm text-green-700 mt-1">
                    The certificate has been recorded on the blockchain and saved to the database.
                  </p>
                </div>
              </div>
            </div>

            {/* Certificate Details */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Certificate Details</h3>
              
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Certificate ID</p>
                  <p className="font-mono text-sm bg-white p-2 rounded border">{result.certificateId}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Transaction Hash</p>
                  <a
                    href={`https://sepolia.etherscan.io/tx/${result.transactionHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-blue-600 hover:underline break-all"
                  >
                    {result.transactionHash}
                  </a>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Verification Link</p>
                  <a
                    href={result.verificationLink}
                    className="text-sm text-blue-600 hover:underline break-all"
                  >
                    {result.verificationLink}
                  </a>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Verification QR Code</h3>
              <div className="bg-white p-4 rounded-lg shadow">
                <QRCodeSVG value={result.verificationLink} size={200} />
              </div>
              <p className="text-sm text-gray-600 mt-3 text-center">
                Scan this QR code to verify the certificate
              </p>
            </div>

            {/* Issue Another Button */}
            <button
              onClick={() => setResult(null)}
              className="w-full bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            >
              Issue Another Certificate
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default IssueCertificate;
