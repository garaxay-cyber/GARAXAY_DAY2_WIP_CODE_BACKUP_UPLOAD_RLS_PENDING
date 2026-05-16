export type UserRole =
  | 'admin'
  | 'xuong_truong'
  | 'xuong_pho'
  | 'part_time'
  | 'shipper'
  | 'sales'
  | 'viewer'
  | 'pending';

export type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: UserRole;
  phone: string | null;
  active: boolean;
  created_at: string;
};

export type Customer = {
  id: string;
  full_name: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  customer_level: string | null;
  note: string | null;
  created_at: string;
};

export type Lead = {
  id: string;
  customer_id: string | null;
  source_channel: string | null;
  need_summary: string | null;
  status: string;
  assigned_to: string | null;
  internal_notes: string | null;
  created_at: string;
};

export type Order = {
  id: string;
  customer_id: string | null;
  lead_id: string | null;
  order_code: string | null;
  status: string;
  priority: string;
  deadline: string | null;
  total_amount: number;
  deposit_amount: number;
  sales_channel: string | null;
  note: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string | null;
};

export type OrderItem = {
  id: string;
  order_id: string | null;
  item_name: string;
  item_description: string | null;
  fulfillment_type: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  design_required: boolean;
  production_required: boolean;
  custom_requirements: string | null;
  packaging_requirements: string | null;
  delivery_requirements: string | null;
  inventory_item_id: string | null;
  note: string | null;
  status: string;
  created_at: string;
};

export type Workshop = {
  id: string;
  name: string;
  address: string | null;
  manager_id: string | null;
  created_at: string;
};

export type WorkTemplate = {
  id: string;
  name: string;
  description: string | null;
  standard_duration_minutes: number;
  allow_parallel: boolean;
  checklist: string | null;
  guide_url: string | null;
  created_at: string;
};

export type Task = {
  id: string;
  order_id: string | null;
  order_item_id: string | null;
  work_template_id: string | null;
  workshop_id: string | null;
  title: string;
  status: string;
  assigned_to: string | null;
  priority: string;
  due_at: string | null;
  created_by: string | null;
  created_at: string;
};

export type InventoryItem = {
  id: string;
  name: string;
  item_type: string | null;
  unit: string | null;
  current_quantity: number;
  current_unit_cost: number;
  location_note: string | null;
  image_url: string | null;
  active: boolean;
  created_at: string;
};

export type InventoryLocation = {
  id: string;
  name: string;
  location_type: string | null;
  workshop_id: string | null;
  created_at: string;
};

export type InventoryTransaction = {
  id: string;
  inventory_item_id: string | null;
  transaction_type: string;
  quantity_change: number;
  quantity_before: number | null;
  quantity_after: number | null;
  from_location_id: string | null;
  to_location_id: string | null;
  related_task_id: string | null;
  related_order_id: string | null;
  recorded_by: string | null;
  note: string | null;
  created_at: string;
};

export type LogisticsTask = {
  id: string;
  task_type: string;
  related_order_id: string | null;
  assigned_shipper_id: string | null;
  status: string;
  pickup_note: string | null;
  delivery_note: string | null;
  proof_image_url: string | null;
  created_at: string;
};

export type CashAccount = {
  id: string;
  name: string;
  account_type: string | null;
  current_balance: number;
  created_at: string;
};

export type TransactionCategory = {
  id: string;
  name: string;
  category_type: string | null;
  group_name: string | null;
};

export type FinancialTransaction = {
  id: string;
  transaction_type: string;
  amount: number;
  transaction_date: string;
  cash_account_id: string | null;
  category_id: string | null;
  description: string | null;
  related_order_id: string | null;
  related_task_id: string | null;
  related_inventory_transaction_id: string | null;
  related_logistics_task_id: string | null;
  created_by: string | null;
  confirmed_by: string | null;
  status: string;
  has_tax_document: boolean;
  created_at: string;
};

export type TaskTimeLog = {
  id: string;
  task_id: string | null;
  user_id: string | null;
  event_type: string;
  event_time: string;
  note: string | null;
};

export type HandoverRecord = {
  id: string;
  handover_type: string;
  from_profile_id: string | null;
  to_profile_id: string | null;
  related_task_id: string | null;
  related_order_id: string | null;
  status: string;
  confirmed_by: string | null;
  confirmed_at: string | null;
  note: string | null;
  created_at: string;
};

export type HandoverItem = {
  id: string;
  handover_id: string | null;
  inventory_item_id: string | null;
  quantity: number;
  condition_note: string | null;
};

export type Workstation5sCheck = {
  id: string;
  task_id: string | null;
  staff_id: string | null;
  checked_by: string | null;
  result: string;
  note: string | null;
  photo_url: string | null;
  checked_at: string;
};

export type TaxDocument = {
  id: string;
  financial_transaction_id: string | null;
  document_type: string;
  document_number: string | null;
  document_date: string | null;
  supplier_or_customer_name: string | null;
  tax_code: string | null;
  file_url: string | null;
  status: string;
  note: string | null;
  created_at: string;
};

export type WorkshopLedgerEntry = {
  id: string;
  entry_date: string;
  entry_type: string;
  amount: number;
  description: string | null;
  source_type: string | null;
  source_id: string | null;
  workshop_id: string | null;
  order_id: string | null;
  task_id: string | null;
  financial_transaction_id: string | null;
  is_tax_reportable: boolean;
  document_status: string | null;
  created_by: string | null;
  created_at: string;
};

// Supabase Database type for typed client
export type Database = {
  public: {
    Tables: {
      profiles: { Row: Profile; Insert: Partial<Profile>; Update: Partial<Profile> };
      customers: { Row: Customer; Insert: Partial<Customer>; Update: Partial<Customer> };
      leads: { Row: Lead; Insert: Partial<Lead>; Update: Partial<Lead> };
      orders: { Row: Order; Insert: Partial<Order>; Update: Partial<Order> };
      order_items: { Row: OrderItem; Insert: Partial<OrderItem>; Update: Partial<OrderItem> };
      workshops: { Row: Workshop; Insert: Partial<Workshop>; Update: Partial<Workshop> };
      work_templates: { Row: WorkTemplate; Insert: Partial<WorkTemplate>; Update: Partial<WorkTemplate> };
      tasks: { Row: Task; Insert: Partial<Task>; Update: Partial<Task> };
      inventory_items: { Row: InventoryItem; Insert: Partial<InventoryItem>; Update: Partial<InventoryItem> };
      inventory_locations: { Row: InventoryLocation; Insert: Partial<InventoryLocation>; Update: Partial<InventoryLocation> };
      inventory_transactions: { Row: InventoryTransaction; Insert: Partial<InventoryTransaction>; Update: Partial<InventoryTransaction> };
      logistics_tasks: { Row: LogisticsTask; Insert: Partial<LogisticsTask>; Update: Partial<LogisticsTask> };
      cash_accounts: { Row: CashAccount; Insert: Partial<CashAccount>; Update: Partial<CashAccount> };
      transaction_categories: { Row: TransactionCategory; Insert: Partial<TransactionCategory>; Update: Partial<TransactionCategory> };
      financial_transactions: { Row: FinancialTransaction; Insert: Partial<FinancialTransaction>; Update: Partial<FinancialTransaction> };
      task_time_logs: { Row: TaskTimeLog; Insert: Partial<TaskTimeLog>; Update: Partial<TaskTimeLog> };
      handover_records: { Row: HandoverRecord; Insert: Partial<HandoverRecord>; Update: Partial<HandoverRecord> };
      handover_items: { Row: HandoverItem; Insert: Partial<HandoverItem>; Update: Partial<HandoverItem> };
      workstation_5s_checks: { Row: Workstation5sCheck; Insert: Partial<Workstation5sCheck>; Update: Partial<Workstation5sCheck> };
      tax_documents: { Row: TaxDocument; Insert: Partial<TaxDocument>; Update: Partial<TaxDocument> };
      workshop_ledger_entries: { Row: WorkshopLedgerEntry; Insert: Partial<WorkshopLedgerEntry>; Update: Partial<WorkshopLedgerEntry> };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};
