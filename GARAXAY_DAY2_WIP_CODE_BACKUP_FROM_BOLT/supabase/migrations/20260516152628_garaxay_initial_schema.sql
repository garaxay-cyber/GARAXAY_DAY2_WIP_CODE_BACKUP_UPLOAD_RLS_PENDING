/*
  # GARAXAY Operating Platform - Initial Schema

  ## Summary
  This migration creates the full MVP schema for the GARAXAY workshop + sales point platform.
  It includes tables for CRM, order management, workshop tasks, inventory, logistics, and finance.

  ## New Tables

  ### CRM & Sales
  1. `profiles` - User profiles extending Supabase auth.users, with role-based access
  2. `customers` - Customer master data with level segmentation
  3. `leads` - Sales leads/inquiries linked to customers

  ### Orders
  4. `orders` - Main order records linked to customers and leads
  5. `order_items` - Line items per order with fulfillment type

  ### Workshop
  6. `workshops` - Physical workshop locations
  7. `work_templates` - Reusable task templates with timing/checklist
  8. `tasks` - Individual work tasks linked to orders and workshops
  9. `task_time_logs` - Time tracking events per task
  10. `workstation_5s_checks` - 5S quality checks per workstation

  ### Inventory
  11. `inventory_items` - Master inventory catalog (materials, products, tools)
  12. `inventory_locations` - Physical/virtual storage locations
  13. `inventory_transactions` - All stock movements with full audit trail
  14. `handover_records` - Material/product handover between staff
  15. `handover_items` - Line items within a handover record

  ### Logistics
  16. `logistics_tasks` - Delivery and pickup task assignments for shippers

  ### Finance
  17. `cash_accounts` - Cash/bank/ewallet accounts
  18. `transaction_categories` - Income/expense category taxonomy
  19. `financial_transactions` - All financial movements
  20. `tax_documents` - Tax document tracking per financial transaction
  21. `workshop_ledger_entries` - Workshop-level ledger for cost allocation

  ## Security
  - RLS enabled on all tables
  - Authenticated users can read all operational data
  - Write operations restricted to authenticated users
  - Profiles table allows users to read/update their own record
*/

-- ============================================================
-- 1. PROFILES
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  email text,
  role text NOT NULL DEFAULT 'viewer',
  phone text,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- ============================================================
-- 2. CUSTOMERS
-- ============================================================
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text,
  email text,
  address text,
  customer_level text DEFAULT 'regular',
  note text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view customers"
  ON customers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert customers"
  ON customers FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update customers"
  ON customers FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 3. LEADS
-- ============================================================
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES customers(id),
  source_channel text,
  need_summary text,
  status text DEFAULT 'new',
  assigned_to uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert leads"
  ON leads FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update leads"
  ON leads FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 4. ORDERS
-- ============================================================
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES customers(id),
  lead_id uuid REFERENCES leads(id),
  order_code text,
  status text DEFAULT 'draft',
  deadline timestamptz,
  total_amount numeric DEFAULT 0,
  note text,
  created_by uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view orders"
  ON orders FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 5. ORDER ITEMS
-- ============================================================
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  item_name text NOT NULL,
  fulfillment_type text NOT NULL,
  quantity numeric DEFAULT 1,
  unit_price numeric DEFAULT 0,
  total_price numeric DEFAULT 0,
  inventory_item_id uuid,
  note text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view order_items"
  ON order_items FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert order_items"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update order_items"
  ON order_items FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 6. WORKSHOPS
-- ============================================================
CREATE TABLE IF NOT EXISTS workshops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  address text,
  manager_id uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE workshops ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view workshops"
  ON workshops FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert workshops"
  ON workshops FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update workshops"
  ON workshops FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 7. WORK TEMPLATES
-- ============================================================
CREATE TABLE IF NOT EXISTS work_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  standard_duration_minutes integer DEFAULT 0,
  allow_parallel boolean DEFAULT false,
  checklist text,
  guide_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE work_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view work_templates"
  ON work_templates FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert work_templates"
  ON work_templates FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update work_templates"
  ON work_templates FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 8. TASKS
-- ============================================================
CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id),
  order_item_id uuid REFERENCES order_items(id),
  work_template_id uuid REFERENCES work_templates(id),
  workshop_id uuid REFERENCES workshops(id),
  title text NOT NULL,
  status text DEFAULT 'planned',
  assigned_to uuid REFERENCES profiles(id),
  priority text DEFAULT 'normal',
  due_at timestamptz,
  created_by uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view tasks"
  ON tasks FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert tasks"
  ON tasks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update tasks"
  ON tasks FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 9. TASK TIME LOGS
-- ============================================================
CREATE TABLE IF NOT EXISTS task_time_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id uuid REFERENCES tasks(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id),
  event_type text NOT NULL,
  event_time timestamptz DEFAULT now(),
  note text
);

ALTER TABLE task_time_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view task_time_logs"
  ON task_time_logs FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert task_time_logs"
  ON task_time_logs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 10. INVENTORY ITEMS
-- ============================================================
CREATE TABLE IF NOT EXISTS inventory_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  item_type text DEFAULT 'raw_material',
  unit text,
  current_quantity numeric DEFAULT 0,
  current_unit_cost numeric DEFAULT 0,
  location_note text,
  image_url text,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inventory_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view inventory_items"
  ON inventory_items FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert inventory_items"
  ON inventory_items FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update inventory_items"
  ON inventory_items FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 11. INVENTORY LOCATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS inventory_locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  location_type text DEFAULT 'warehouse',
  workshop_id uuid REFERENCES workshops(id),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inventory_locations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view inventory_locations"
  ON inventory_locations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert inventory_locations"
  ON inventory_locations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update inventory_locations"
  ON inventory_locations FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 12. INVENTORY TRANSACTIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS inventory_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inventory_item_id uuid REFERENCES inventory_items(id),
  transaction_type text NOT NULL,
  quantity_change numeric NOT NULL,
  quantity_before numeric,
  quantity_after numeric,
  from_location_id uuid REFERENCES inventory_locations(id),
  to_location_id uuid REFERENCES inventory_locations(id),
  related_task_id uuid REFERENCES tasks(id),
  related_order_id uuid REFERENCES orders(id),
  recorded_by uuid REFERENCES profiles(id),
  note text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inventory_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view inventory_transactions"
  ON inventory_transactions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert inventory_transactions"
  ON inventory_transactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 13. HANDOVER RECORDS
-- ============================================================
CREATE TABLE IF NOT EXISTS handover_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  handover_type text NOT NULL,
  from_profile_id uuid REFERENCES profiles(id),
  to_profile_id uuid REFERENCES profiles(id),
  related_task_id uuid REFERENCES tasks(id),
  related_order_id uuid REFERENCES orders(id),
  status text DEFAULT 'draft',
  confirmed_by uuid REFERENCES profiles(id),
  confirmed_at timestamptz,
  note text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE handover_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view handover_records"
  ON handover_records FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert handover_records"
  ON handover_records FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update handover_records"
  ON handover_records FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 14. HANDOVER ITEMS
-- ============================================================
CREATE TABLE IF NOT EXISTS handover_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  handover_id uuid REFERENCES handover_records(id) ON DELETE CASCADE,
  inventory_item_id uuid REFERENCES inventory_items(id),
  quantity numeric NOT NULL,
  condition_note text
);

ALTER TABLE handover_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view handover_items"
  ON handover_items FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert handover_items"
  ON handover_items FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 15. WORKSTATION 5S CHECKS
-- ============================================================
CREATE TABLE IF NOT EXISTS workstation_5s_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id uuid REFERENCES tasks(id),
  staff_id uuid REFERENCES profiles(id),
  checked_by uuid REFERENCES profiles(id),
  result text NOT NULL,
  note text,
  photo_url text,
  checked_at timestamptz DEFAULT now()
);

ALTER TABLE workstation_5s_checks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view workstation_5s_checks"
  ON workstation_5s_checks FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert workstation_5s_checks"
  ON workstation_5s_checks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 16. LOGISTICS TASKS
-- ============================================================
CREATE TABLE IF NOT EXISTS logistics_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  task_type text NOT NULL,
  related_order_id uuid REFERENCES orders(id),
  assigned_shipper_id uuid REFERENCES profiles(id),
  status text DEFAULT 'planned',
  pickup_note text,
  delivery_note text,
  proof_image_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE logistics_tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view logistics_tasks"
  ON logistics_tasks FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert logistics_tasks"
  ON logistics_tasks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update logistics_tasks"
  ON logistics_tasks FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 17. CASH ACCOUNTS
-- ============================================================
CREATE TABLE IF NOT EXISTS cash_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  account_type text DEFAULT 'cash',
  current_balance numeric DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE cash_accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view cash_accounts"
  ON cash_accounts FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert cash_accounts"
  ON cash_accounts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update cash_accounts"
  ON cash_accounts FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 18. TRANSACTION CATEGORIES
-- ============================================================
CREATE TABLE IF NOT EXISTS transaction_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category_type text DEFAULT 'expense',
  group_name text
);

ALTER TABLE transaction_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view transaction_categories"
  ON transaction_categories FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert transaction_categories"
  ON transaction_categories FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update transaction_categories"
  ON transaction_categories FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 19. FINANCIAL TRANSACTIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS financial_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_type text NOT NULL,
  amount numeric NOT NULL,
  transaction_date date DEFAULT CURRENT_DATE,
  cash_account_id uuid REFERENCES cash_accounts(id),
  category_id uuid REFERENCES transaction_categories(id),
  description text,
  related_order_id uuid REFERENCES orders(id),
  related_task_id uuid REFERENCES tasks(id),
  related_inventory_transaction_id uuid REFERENCES inventory_transactions(id),
  related_logistics_task_id uuid REFERENCES logistics_tasks(id),
  created_by uuid REFERENCES profiles(id),
  confirmed_by uuid REFERENCES profiles(id),
  status text DEFAULT 'draft',
  has_tax_document boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE financial_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view financial_transactions"
  ON financial_transactions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert financial_transactions"
  ON financial_transactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update financial_transactions"
  ON financial_transactions FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 20. TAX DOCUMENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS tax_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  financial_transaction_id uuid REFERENCES financial_transactions(id) ON DELETE CASCADE,
  document_type text DEFAULT 'receipt',
  document_number text,
  document_date date,
  supplier_or_customer_name text,
  tax_code text,
  file_url text,
  status text DEFAULT 'missing',
  note text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE tax_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view tax_documents"
  ON tax_documents FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert tax_documents"
  ON tax_documents FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update tax_documents"
  ON tax_documents FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- 21. WORKSHOP LEDGER ENTRIES
-- ============================================================
CREATE TABLE IF NOT EXISTS workshop_ledger_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_date date DEFAULT CURRENT_DATE,
  entry_type text NOT NULL,
  amount numeric NOT NULL,
  description text,
  source_type text,
  source_id uuid,
  workshop_id uuid REFERENCES workshops(id),
  order_id uuid REFERENCES orders(id),
  task_id uuid REFERENCES tasks(id),
  financial_transaction_id uuid REFERENCES financial_transactions(id),
  is_tax_reportable boolean DEFAULT false,
  document_status text,
  created_by uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE workshop_ledger_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view workshop_ledger_entries"
  ON workshop_ledger_entries FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert workshop_ledger_entries"
  ON workshop_ledger_entries FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update workshop_ledger_entries"
  ON workshop_ledger_entries FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================================
-- INDEXES for common queries
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_assigned_to ON leads(assigned_to);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_assigned_to ON tasks(assigned_to);
CREATE INDEX IF NOT EXISTS idx_tasks_order_id ON tasks(order_id);
CREATE INDEX IF NOT EXISTS idx_inventory_transactions_item_id ON inventory_transactions(inventory_item_id);
CREATE INDEX IF NOT EXISTS idx_financial_transactions_date ON financial_transactions(transaction_date);
CREATE INDEX IF NOT EXISTS idx_financial_transactions_status ON financial_transactions(status);
