import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found in environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Insert a new certificate into the database
 */
export async function insertCertificate(certificateData) {
  const { data, error } = await supabase
    .from('certificates')
    .insert([certificateData])
    .select();
  
  if (error) {
    console.error('Error inserting certificate:', error);
    throw error;
  }
  
  return data[0];
}

/**
 * Get certificate by certificate ID
 */
export async function getCertificateById(certificateId) {
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('certificate_id', certificateId)
    .single();
  
  if (error) {
    console.error('Error fetching certificate:', error);
    return null;
  }
  
  return data;
}

/**
 * Get certificate by hash
 */
export async function getCertificateByHash(certificateHash) {
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('certificate_hash', certificateHash)
    .single();
  
  if (error) {
    console.error('Error fetching certificate:', error);
    return null;
  }
  
  return data;
}

/**
 * Mark certificate as revoked
 */
export async function revokeCertificate(certificateId) {
  const { data, error } = await supabase
    .from('certificates')
    .update({ is_revoked: true })
    .eq('certificate_id', certificateId)
    .select();
  
  if (error) {
    console.error('Error revoking certificate:', error);
    throw error;
  }
  
  return data[0];
}

/**
 * Get all certificates issued by an address
 */
export async function getCertificatesByIssuer(issuerAddress) {
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('issuer_address', issuerAddress)
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('Error fetching certificates:', error);
    throw error;
  }
  
  return data;
}
