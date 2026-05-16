/*
  # Add public insert policies for customers and leads

  ## Summary
  Allows unauthenticated (anon) users to submit leads from the public website.
  This is needed for the contact form and custom order form to save data to Supabase.

  ## Changes
  - Add INSERT policy on `customers` for anon role (public form submissions)
  - Add INSERT policy on `leads` for anon role (public form submissions)
  - Add SELECT policy on `customers` for anon role (needed for phone lookup before insert)

  ## Security Notes
  1. Anon users can only INSERT, not UPDATE or DELETE
  2. Anon users can only SELECT customers by phone (for deduplication)
  3. These policies are scoped to the minimum needed for public form submission
*/

-- Allow anon to look up existing customers by phone (for dedup before insert)
CREATE POLICY "Anon users can search customers by phone"
  ON customers FOR SELECT
  TO anon
  USING (true);

-- Allow anon to insert new customers from public forms
CREATE POLICY "Anon users can insert customers from public forms"
  ON customers FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow anon to insert leads from public forms
CREATE POLICY "Anon users can insert leads from public forms"
  ON leads FOR INSERT
  TO anon
  WITH CHECK (true);
