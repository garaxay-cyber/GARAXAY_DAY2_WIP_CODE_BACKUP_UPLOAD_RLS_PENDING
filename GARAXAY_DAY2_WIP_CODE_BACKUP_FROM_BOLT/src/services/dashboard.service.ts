import { supabase } from '../lib/supabase';

export type DashboardCounts = {
  leads: number;
  orders: number;
  tasks: number;
  inventory_items: number;
  financial_transactions: number;
};

export async function fetchDashboardCounts(): Promise<DashboardCounts> {
  const [leads, orders, tasks, inventory_items, financial_transactions] = await Promise.all([
    supabase.from('leads').select('id', { count: 'exact', head: true }),
    supabase.from('orders').select('id', { count: 'exact', head: true }),
    supabase.from('tasks').select('id', { count: 'exact', head: true }),
    supabase.from('inventory_items').select('id', { count: 'exact', head: true }),
    supabase.from('financial_transactions').select('id', { count: 'exact', head: true }),
  ]);

  return {
    leads: leads.count ?? 0,
    orders: orders.count ?? 0,
    tasks: tasks.count ?? 0,
    inventory_items: inventory_items.count ?? 0,
    financial_transactions: financial_transactions.count ?? 0,
  };
}
