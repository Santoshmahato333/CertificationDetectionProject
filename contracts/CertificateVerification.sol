// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title CertificateVerification
 * @dev Smart contract for managing educational certificates on blockchain
 */
contract CertificateVerification {
    
    struct Certificate {
        bytes32 certificateHash;
        string studentName;
        string course;
        uint256 dateIssued;
        address issuer;
        bool isValid;
        bool isRevoked;
    }
    
    // Mapping from certificate hash to Certificate
    mapping(bytes32 => Certificate) public certificates;
    
    // Mapping to track authorized issuers
    mapping(address => bool) public authorizedIssuers;
    
    // Contract owner
    address public owner;
    
    // Events
    event CertificateIssued(
        bytes32 indexed certificateHash,
        string studentName,
        string course,
        address indexed issuer,
        uint256 dateIssued
    );
    
    event CertificateRevoked(
        bytes32 indexed certificateHash,
        address indexed revoker
    );
    
    event IssuerAuthorized(address indexed issuer);
    event IssuerRevoked(address indexed issuer);
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    modifier onlyAuthorizedIssuer() {
        require(
            authorizedIssuers[msg.sender] || msg.sender == owner,
            "Not authorized to issue certificates"
        );
        _;
    }
    
    constructor() {
        owner = msg.sender;
        authorizedIssuers[msg.sender] = true;
    }
    
    /**
     * @dev Issue a new certificate
     * @param _certificateHash Hash of the certificate data
     * @param _studentName Name of the student
     * @param _course Course name
     */
    function issueCertificate(
        bytes32 _certificateHash,
        string memory _studentName,
        string memory _course
    ) public onlyAuthorizedIssuer {
        require(
            !certificates[_certificateHash].isValid,
            "Certificate already exists"
        );
        
        certificates[_certificateHash] = Certificate({
            certificateHash: _certificateHash,
            studentName: _studentName,
            course: _course,
            dateIssued: block.timestamp,
            issuer: msg.sender,
            isValid: true,
            isRevoked: false
        });
        
        emit CertificateIssued(
            _certificateHash,
            _studentName,
            _course,
            msg.sender,
            block.timestamp
        );
    }
    
    /**
     * @dev Verify a certificate by its hash
     * @param _certificateHash Hash of the certificate to verify
     * @return studentName Name of the student
     * @return course Name of the course
     * @return dateIssued Timestamp when certificate was issued
     * @return issuer Address of the issuer
     * @return isValid Whether the certificate exists
     * @return isRevoked Whether the certificate has been revoked
     */
    function verifyCertificate(bytes32 _certificateHash)
        public
        view
        returns (
            string memory studentName,
            string memory course,
            uint256 dateIssued,
            address issuer,
            bool isValid,
            bool isRevoked
        )
    {
        Certificate memory cert = certificates[_certificateHash];
        return (
            cert.studentName,
            cert.course,
            cert.dateIssued,
            cert.issuer,
            cert.isValid,
            cert.isRevoked
        );
    }
    
    /**
     * @dev Revoke a certificate
     * @param _certificateHash Hash of the certificate to revoke
     */
    function revokeCertificate(bytes32 _certificateHash)
        public
        onlyAuthorizedIssuer
    {
        require(
            certificates[_certificateHash].isValid,
            "Certificate does not exist"
        );
        require(
            certificates[_certificateHash].issuer == msg.sender || msg.sender == owner,
            "Only issuer or owner can revoke"
        );
        
        certificates[_certificateHash].isRevoked = true;
        
        emit CertificateRevoked(_certificateHash, msg.sender);
    }
    
    /**
     * @dev Authorize a new issuer
     * @param _issuer Address of the issuer to authorize
     */
    function authorizeIssuer(address _issuer) public onlyOwner {
        authorizedIssuers[_issuer] = true;
        emit IssuerAuthorized(_issuer);
    }
    
    /**
     * @dev Revoke issuer authorization
     * @param _issuer Address of the issuer to revoke
     */
    function revokeIssuer(address _issuer) public onlyOwner {
        authorizedIssuers[_issuer] = false;
        emit IssuerRevoked(_issuer);
    }
    
    /**
     * @dev Check if an address is an authorized issuer
     * @param _issuer Address to check
     * @return bool Authorization status
     */
    function isAuthorizedIssuer(address _issuer) public view returns (bool) {
        return authorizedIssuers[_issuer];
    }
}
