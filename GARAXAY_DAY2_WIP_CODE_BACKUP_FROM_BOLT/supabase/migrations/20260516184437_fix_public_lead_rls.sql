/*
  # Fix public lead RLS policies

  ## Summary
  Fixes the 401 error when public forms submit leads.
  The root cause: after INSERT, Supabase's .select() tries to read the inserted row back,
  but anon had no SELECT policy on leads, causing a 401.

  ## Changes
  1. Add anon SELECT policy on `leads` - scoped to only new/unassigned leads (assigned_to IS NULL)
     This allows the .insert().select() pattern to work for public form submissions
     while preventing anon from reading leads that have been assigned to internal staff.
  2. Force RLS on both `customers` and `leads` tables to prevent owner bypass.
  3. Add anon SELECT policy on `leads` restricted to unassigned leads only.

  ## Security Notes
  1. Anon can only SELECT leads where assigned_to IS NULL (new public submissions)
  2. Anon can only INSERT leads, not UPDATE or DELETE
  3. Anon can only SELECT customers (for phone dedup before insert)
  4. Anon can only INSERT customers, not UPDATE or DELETE
  5. RLS is now forced on both tables - even table owner must pass RLS
*/

-- Force RLS on customers and leads (prevent owner bypass)
ALTER TABLE customers FORCE ROW LEVEL SECURITY;
ALTER TABLE leads FORCE ROW LEVEL SECURITY;

-- Allow anon to SELECT only unassigned leads (needed for .insert().select() to work)
CREATE POLICY "Anon users can view unassigned leads"
  ON leads FOR SELECT
  TO anon
  USING (assigned_to IS NULL);