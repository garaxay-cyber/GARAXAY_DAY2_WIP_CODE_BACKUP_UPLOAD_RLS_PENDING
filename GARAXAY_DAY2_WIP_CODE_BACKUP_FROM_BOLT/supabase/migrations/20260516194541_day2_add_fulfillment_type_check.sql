/*
  # Day 2: Add fulfillment_type CHECK constraint and order_code auto-generation

  ## Summary
  Adds a CHECK constraint on order_items.fulfillment_type to restrict values
  to the three valid internal fulfillment types. Also adds a default value
  for fulfillment_type and ensures data integrity.

  ## Changes
  1. Add CHECK constraint on order_items.fulfillment_type:
     - ready_stock: lay tu kho co san
     - remake_existing_design: lam lai mau da tung lam
     - custom_new_design: thiet ke moi hoan toan
  2. Set default value for fulfillment_type to 'custom_new_design'

  ## Security
  - No new tables or RLS changes
  - Existing RLS policies on orders and order_items remain unchanged
*/

-- Add default for fulfillment_type if not already set
ALTER TABLE order_items ALTER COLUMN fulfillment_type SET DEFAULT 'custom_new_design';

-- Add CHECK constraint for fulfillment_type
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'order_items_fulfillment_type_check'
    AND conrelid = 'public.order_items'::regclass
  ) THEN
    ALTER TABLE order_items ADD CONSTRAINT order_items_fulfillment_type_check
      CHECK (fulfillment_type IN ('ready_stock', 'remake_existing_design', 'custom_new_design'));
  END IF;
END $$;