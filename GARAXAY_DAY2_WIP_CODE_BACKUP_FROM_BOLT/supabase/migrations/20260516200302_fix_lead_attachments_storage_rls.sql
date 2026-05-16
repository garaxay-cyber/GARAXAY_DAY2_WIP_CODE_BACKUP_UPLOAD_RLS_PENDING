/*
  # Fix lead-attachments storage RLS for anon uploads

  ## Summary
  Fixes the "new row violates row-level security policy" error when anon users
  upload files to the lead-attachments storage bucket. The root cause is that
  the existing INSERT policy only checks bucket_id but Supabase Storage
  internally also validates the owner column. We recreate the policies
  with proper path restrictions using string matching.

  ## Changes
  1. Drop all existing lead-attachment storage policies
  2. Recreate INSERT policy for anon: bucket_id = 'lead-attachments' AND name LIKE 'leads/%'
  3. Recreate SELECT policy for anon: bucket_id = 'lead-attachments' (public bucket)
  4. Recreate SELECT policy for authenticated: bucket_id = 'lead-attachments'
  5. Recreate DELETE policy for authenticated: bucket_id = 'lead-attachments'
  6. Add UPDATE policy for authenticated: bucket_id = 'lead-attachments'

  ## Security Notes
  1. Anon can only INSERT files with paths starting with 'leads/' into lead-attachments bucket
  2. Anon can SELECT (read) files from lead-attachments (public bucket for preview)
  3. Authenticated users can SELECT, UPDATE, DELETE files in lead-attachments
  4. No other buckets are affected
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Anon users can upload lead attachments" ON storage.objects;
DROP POLICY IF EXISTS "Anon users can view lead attachments" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can view lead attachments" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete lead attachments" ON storage.objects;

-- Anon INSERT: only allow uploads to lead-attachments bucket with path starting 'leads/'
CREATE POLICY "Anon users can upload lead attachments"
  ON storage.objects FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'lead-attachments' AND name LIKE 'leads/%');

-- Anon SELECT: allow reading from lead-attachments (public bucket)
CREATE POLICY "Anon users can view lead attachments"
  ON storage.objects FOR SELECT
  TO anon
  USING (bucket_id = 'lead-attachments');

-- Authenticated SELECT: allow reading from lead-attachments
CREATE POLICY "Authenticated users can view lead attachments"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'lead-attachments');

-- Authenticated UPDATE: allow updating files in lead-attachments
CREATE POLICY "Authenticated users can update lead attachments"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'lead-attachments')
  WITH CHECK (bucket_id = 'lead-attachments');

-- Authenticated DELETE: allow deleting files from lead-attachments
CREATE POLICY "Authenticated users can delete lead attachments"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'lead-attachments');