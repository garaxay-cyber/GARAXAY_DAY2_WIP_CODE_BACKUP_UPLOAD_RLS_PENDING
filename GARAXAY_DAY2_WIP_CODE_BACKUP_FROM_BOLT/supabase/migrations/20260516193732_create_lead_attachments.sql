/*
  # Create lead_attachments table

  ## Summary
  Creates a table to track file attachments uploaded by customers when submitting
  custom order requests from the public website.

  ## New Table
  - `lead_attachments` - File metadata for images/documents attached to leads
    - `id` (uuid, primary key)
    - `lead_id` (uuid, references leads)
    - `file_name` (text, original filename)
    - `file_path` (text, storage path)
    - `file_url` (text, nullable, public URL)
    - `mime_type` (text, file MIME type)
    - `size_bytes` (bigint, file size)
    - `uploaded_at` (timestamptz)

  ## Security
  - RLS enabled
  - Anon can INSERT attachments (for public form uploads)
  - Anon can SELECT only attachments for unassigned leads
  - Authenticated users can SELECT all attachments
  - Authenticated users can DELETE attachments
*/

CREATE TABLE IF NOT EXISTS lead_attachments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES leads(id) ON DELETE CASCADE NOT NULL,
  file_name text NOT NULL,
  file_path text NOT NULL,
  file_url text,
  mime_type text,
  size_bytes bigint DEFAULT 0,
  uploaded_at timestamptz DEFAULT now()
);

ALTER TABLE lead_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_attachments FORCE ROW LEVEL SECURITY;

CREATE POLICY "Anon users can insert lead attachments"
  ON lead_attachments FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anon users can view unassigned lead attachments"
  ON lead_attachments FOR SELECT
  TO anon
  USING (
    EXISTS (
      SELECT 1 FROM leads
      WHERE leads.id = lead_attachments.lead_id
      AND leads.assigned_to IS NULL
    )
  );

CREATE POLICY "Authenticated users can view lead attachments"
  ON lead_attachments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete lead attachments"
  ON lead_attachments FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);

CREATE INDEX IF NOT EXISTS idx_lead_attachments_lead_id ON lead_attachments(lead_id);