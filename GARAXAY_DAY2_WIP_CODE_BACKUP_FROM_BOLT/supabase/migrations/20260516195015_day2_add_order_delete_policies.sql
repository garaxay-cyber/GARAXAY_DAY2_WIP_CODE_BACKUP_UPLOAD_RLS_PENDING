/*
  # Day 2: Add DELETE policies for orders and order_items

  ## Summary
  Adds DELETE policies for authenticated users on orders and order_items tables.
  These are needed for the order items CRUD functionality in the order detail view.

  ## Changes
  1. Add DELETE policy on `orders` for authenticated users
  2. Add DELETE policy on `order_items` for authenticated users

  ## Security
  - Only authenticated users can delete orders and order_items
  - Anon users have no access to orders or order_items (no policies for anon)
*/

CREATE POLICY "Authenticated users can delete orders"
  ON orders FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete order_items"
  ON order_items FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);