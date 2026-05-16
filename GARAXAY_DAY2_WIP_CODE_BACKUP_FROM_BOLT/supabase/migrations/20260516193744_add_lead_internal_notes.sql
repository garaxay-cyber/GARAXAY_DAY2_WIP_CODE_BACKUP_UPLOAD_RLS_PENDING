/*
  # Add internal_notes column to leads

  ## Summary
  Adds an `internal_notes` column to the `leads` table so that
  sales staff and workshop managers can add internal notes when
  reviewing lead details.

  ## Changes
  - Add `internal_notes` (text, nullable) column to `leads`

  ## Security
  - No new policies needed - existing UPDATE policy for authenticated users covers this
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'leads' AND column_name = 'internal_notes'
  ) THEN
    ALTER TABLE leads ADD COLUMN internal_notes text;
  END IF;
END $$;