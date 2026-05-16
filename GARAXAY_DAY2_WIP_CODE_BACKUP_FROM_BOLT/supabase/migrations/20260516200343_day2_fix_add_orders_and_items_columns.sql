/*
  # Day 2 Fix: Add missing columns to orders and order_items

  ## Summary
  Adds columns needed for comprehensive order detail view and order items CRUD.
  The order detail was too sparse and order items lacked fields for production
  tracking, design requirements, and item-level status.

  ## Changes to `orders` table
  - Add `priority` (text, default 'normal') - order priority level
  - Add `sales_channel` (text) - channel through which order was received
  - Add `deposit_amount` (numeric, default 0) - amount deposited by customer
  - Add `updated_at` (timestamptz) - last update timestamp

  ## Changes to `order_items` table
  - Add `item_description` (text) - detailed description of the item
  - Add `design_required` (boolean, default false) - whether design work is needed
  - Add `production_required` (boolean, default true) - whether production work is needed
  - Add `custom_requirements` (text) - custom requirements notes
  - Add `packaging_requirements` (text) - packaging requirements notes
  - Add `delivery_requirements` (text) - delivery requirements notes
  - Add `status` (text, default 'pending') - item-level status

  ## Security
  - No new tables or RLS policy changes
  - Existing RLS policies on orders and order_items cover these new columns
*/

-- Orders: add missing columns
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'orders' AND column_name = 'priority') THEN
    ALTER TABLE orders ADD COLUMN priority text DEFAULT 'normal';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'orders' AND column_name = 'sales_channel') THEN
    ALTER TABLE orders ADD COLUMN sales_channel text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'orders' AND column_name = 'deposit_amount') THEN
    ALTER TABLE orders ADD COLUMN deposit_amount numeric DEFAULT 0;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'orders' AND column_name = 'updated_at') THEN
    ALTER TABLE orders ADD COLUMN updated_at timestamptz;
  END IF;
END $$;

-- Order items: add missing columns
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'order_items' AND column_name = 'item_description') THEN
    ALTER TABLE order_items ADD COLUMN item_description text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'order_items' AND column_name = 'design_required') THEN
    ALTER TABLE order_items ADD COLUMN design_required boolean DEFAULT false;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'order_items' AND column_name = 'production_required') THEN
    ALTER TABLE order_items ADD COLUMN production_required boolean DEFAULT true;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'order_items' AND column_name = 'custom_requirements') THEN
    ALTER TABLE order_items ADD COLUMN custom_requirements text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'order_items' AND column_name = 'packaging_requirements') THEN
    ALTER TABLE order_items ADD COLUMN packaging_requirements text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'order_items' AND column_name = 'delivery_requirements') THEN
    ALTER TABLE order_items ADD COLUMN delivery_requirements text;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'order_items' AND column_name = 'status') THEN
    ALTER TABLE order_items ADD COLUMN status text DEFAULT 'pending';
  END IF;
END $$;