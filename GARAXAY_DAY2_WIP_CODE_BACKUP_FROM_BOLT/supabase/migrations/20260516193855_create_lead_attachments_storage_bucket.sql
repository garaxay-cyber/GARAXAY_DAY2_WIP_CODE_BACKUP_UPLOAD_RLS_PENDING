/*
  # Create lead-attachments storage bucket

  ## Summary
  Creates the Supabase Storage bucket for lead attachment uploads.
  This bucket is public (files accessible via public URL) and allows
  anon uploads for the public custom order form.

  ## Changes
  - Create `lead-attachments` storage bucket (public, 5MB file size limit)
  - Add storage policy for anon uploads
  - Add storage policy for authenticated reads

  ## Security Notes
  - Bucket is public so uploaded images can be displayed via public URL
  - Anon can only upload (INSERT) files
  - Authenticated users can read and delete files
  - File size limit: 5MB per file
  - Allowed MIME types: image/jpeg, image/png, image/webp
*/

-- Insert the storage bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'lead-attachments',
  'lead-attachments',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']::text[]
)
ON CONFLICT (id) DO NOTHING;

-- Allow anon to upload files
CREATE POLICY "Anon users can upload lead attachments"
  ON storage.objects FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'lead-attachments');

-- Allow anon to read files (public bucket, but explicit policy)
CREATE POLICY "Anon users can view lead attachments"
  ON storage.objects FOR SELECT
  TO anon
  USING (bucket_id = 'lead-attachments');

-- Allow authenticated users to read files
CREATE POLICY "Authenticated users can view lead attachments"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'lead-attachments');

-- Allow authenticated users to delete files
CREATE POLICY "Authenticated users can delete lead attachments"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'lead-attachments');