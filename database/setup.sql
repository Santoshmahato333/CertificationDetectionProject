-- ================================================
-- Blockchain Certificate Verification System
-- Supabase Database Setup
-- ================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ================================================
-- TABLE: issuers
-- Stores information about certificate issuers
-- ================================================
CREATE TABLE IF NOT EXISTS issuers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    institution_name TEXT NOT NULL,
    wallet_address TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ================================================
-- TABLE: certificates
-- Stores certificate information
-- ================================================
CREATE TABLE IF NOT EXISTS certificates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    certificate_hash TEXT UNIQUE NOT NULL,
    certificate_id TEXT UNIQUE NOT NULL,
    student_name TEXT NOT NULL,
    course TEXT NOT NULL,
    date_issued DATE NOT NULL,
    issuer_address TEXT NOT NULL,
    transaction_hash TEXT,
    is_revoked BOOLEAN DEFAULT FALSE,
    revoked_at TIMESTAMP,
    revoked_by TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    issuer_id UUID REFERENCES issuers(id) ON DELETE SET NULL
);

-- ================================================
-- INDEXES for performance optimization
-- ================================================

-- Certificate lookups by ID (most common query)
CREATE INDEX IF NOT EXISTS idx_certificate_id 
ON certificates(certificate_id);

-- Certificate lookups by hash (blockchain verification)
CREATE INDEX IF NOT EXISTS idx_certificate_hash 
ON certificates(certificate_hash);

-- Certificates by issuer address
CREATE INDEX IF NOT EXISTS idx_issuer_address 
ON certificates(issuer_address);

-- Non-revoked certificates (verification queries)
CREATE INDEX IF NOT EXISTS idx_not_revoked 
ON certificates(is_revoked) 
WHERE is_revoked = FALSE;

-- Issuer lookups by wallet address
CREATE INDEX IF NOT EXISTS idx_issuer_wallet 
ON issuers(wallet_address);

-- ================================================
-- FUNCTIONS
-- ================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- ================================================
-- TRIGGERS
-- ================================================

-- Trigger for certificates table
DROP TRIGGER IF EXISTS update_certificates_updated_at ON certificates;
CREATE TRIGGER update_certificates_updated_at
    BEFORE UPDATE ON certificates
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger for issuers table
DROP TRIGGER IF EXISTS update_issuers_updated_at ON issuers;
CREATE TRIGGER update_issuers_updated_at
    BEFORE UPDATE ON issuers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ================================================
-- ROW LEVEL SECURITY (RLS) - Optional but recommended
-- ================================================

-- Enable RLS on tables
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE issuers ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read certificates (public verification)
CREATE POLICY "Certificates are viewable by everyone"
ON certificates FOR SELECT
USING (true);

-- Policy: Only authenticated users can insert certificates
CREATE POLICY "Authenticated users can insert certificates"
ON certificates FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

-- Policy: Anyone can read issuers (public information)
CREATE POLICY "Issuers are viewable by everyone"
ON issuers FOR SELECT
USING (true);

-- ================================================
-- SAMPLE DATA (Optional - for testing)
-- ================================================

-- Insert a sample issuer
INSERT INTO issuers (institution_name, wallet_address, email, is_verified)
VALUES 
    ('Sample University', '0x0000000000000000000000000000000000000000', 'admin@sample.edu', true)
ON CONFLICT (wallet_address) DO NOTHING;

-- ================================================
-- VIEWS (Optional - for analytics)
-- ================================================

-- View: Certificate statistics
CREATE OR REPLACE VIEW certificate_stats AS
SELECT 
    COUNT(*) as total_certificates,
    COUNT(*) FILTER (WHERE is_revoked = false) as active_certificates,
    COUNT(*) FILTER (WHERE is_revoked = true) as revoked_certificates,
    COUNT(DISTINCT issuer_address) as unique_issuers,
    COUNT(DISTINCT course) as unique_courses
FROM certificates;

-- View: Issuer statistics
CREATE OR REPLACE VIEW issuer_stats AS
SELECT 
    i.id,
    i.institution_name,
    i.wallet_address,
    i.is_verified,
    COUNT(c.id) as total_certificates,
    COUNT(c.id) FILTER (WHERE c.is_revoked = false) as active_certificates
FROM issuers i
LEFT JOIN certificates c ON c.issuer_id = i.id
GROUP BY i.id, i.institution_name, i.wallet_address, i.is_verified;

-- ================================================
-- COMMENTS
-- ================================================

COMMENT ON TABLE certificates IS 'Stores educational certificate information verified on blockchain';
COMMENT ON TABLE issuers IS 'Stores information about institutions that issue certificates';
COMMENT ON COLUMN certificates.certificate_hash IS 'SHA3 hash of certificate data stored on blockchain';
COMMENT ON COLUMN certificates.certificate_id IS 'Human-readable unique certificate identifier';
COMMENT ON COLUMN certificates.transaction_hash IS 'Ethereum transaction hash from blockchain';
COMMENT ON COLUMN issuers.is_verified IS 'Whether the issuer has been verified by administrators';

-- ================================================
-- VERIFICATION QUERIES
-- ================================================

-- Verify database setup
SELECT 'Database setup completed successfully!' as status;

-- Check table existence
SELECT 
    tablename,
    schemaname
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('certificates', 'issuers')
ORDER BY tablename;

-- Check indexes
SELECT 
    indexname,
    tablename
FROM pg_indexes 
WHERE schemaname = 'public'
AND tablename IN ('certificates', 'issuers')
ORDER BY tablename, indexname;
