/*
  # Fix lead-attachments storage INSERT for authenticated users

  ## Summary
  The previous fix only added an INSERT policy for anon users on storage.objects
  for the lead-attachments bucket. However, when a logged-in user uses the
  public custom order form (/custom-order), they are authenticated, not anon.
  Without an INSERT policy for authenticated users, uploads fail with
  "new row violates row-level security policy".

  ## Root Cause
  Missing INSERT policy for authenticated role on storage.objects
  for bucket_id = 'lead-attachments'.

  ## Changes
  1. Add INSERT policy for authenticated users on storage.objects
     where bucket_id = 'lead-attachments' AND name LIKE 'leads/%'
  2. This allows both anon and authenticated users to upload files
     to the lead-attachments bucket when using the public form.

  ## Security Notes
  1. Both anon and authenticated can only INSERT files with paths starting with 'leads/'
  2. This matches the upload path used by public-leads.service.ts: leads/{leadId}/{timestamp}-{random}.{ext}
  3. No other buckets are affected
  4. UPDATE/DELETE remain restricted to authenticated users only
*/

CREATE POLICY "Authenticated users can upload lead attachments"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'lead-attachments' AND name LIKE 'leads/%');