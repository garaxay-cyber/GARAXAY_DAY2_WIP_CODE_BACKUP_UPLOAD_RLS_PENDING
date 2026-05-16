import { supabase } from '../lib/supabase';
import type { Customer, Lead, Order } from '../types/database';

export type CustomerWithRelations = Customer & {
  leads: Pick<Lead, 'id' | 'source_channel' | 'need_summary' | 'status' | 'created_at'>[];
  orders: Pick<Order, 'id' | 'order_code' | 'status' | 'total_amount' | 'created_at'>[];
};

export async function fetchCustomers(): Promise<Customer[]> {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchCustomerById(id: string): Promise<CustomerWithRelations | null> {
  const { data, error } = await supabase
    .from('customers')
    .select('*, leads(id, source_channel, need_summary, status, created_at), orders(id, order_code, status, total_amount, created_at)')
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function findCustomerByPhone(phone: string): Promise<Customer | null> {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .eq('phone', phone)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function findCustomerByEmail(email: string): Promise<Customer | null> {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .eq('email', email)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function createCustomer(customer: Partial<Customer>): Promise<Customer> {
  const { data, error } = await supabase
    .from('customers')
    .insert(customer)
    .select()
    .maybeSingle();
  if (error || !data) throw error ?? new Error('Failed to create customer');
  return data;
}

export async function updateCustomer(id: string, updates: Partial<Customer>): Promise<void> {
  const { error } = await supabase.from('customers').update(updates).eq('id', id);
  if (error) throw error;
}

export async function convertLeadToCustomer(lead: {
  id: string;
  customer_id: string | null;
  customers?: { full_name: string | null; phone: string | null; email: string | null; address: string | null } | null;
}): Promise<{ customer: Customer; created: boolean }> {
  const phone = lead.customers?.phone ?? null;
  const email = lead.customers?.email ?? null;

  // Try to find existing customer by phone or email
  let existing: Customer | null = null;
  if (phone) existing = await findCustomerByPhone(phone);
  if (!existing && email) existing = await findCustomerByEmail(email);

  if (existing) {
    // Link lead to existing customer
    const { error } = await supabase
      .from('leads')
      .update({ customer_id: existing.id, status: 'converted' })
      .eq('id', lead.id);
    if (error) throw error;
    return { customer: existing, created: false };
  }

  // Create new customer from lead info
  const newCustomer = await createCustomer({
    full_name: lead.customers?.full_name ?? '',
    phone,
    email,
    address: lead.customers?.address ?? null,
    customer_level: 'regular',
  });

  // Link lead to new customer and set status to converted
  const { error } = await supabase
    .from('leads')
    .update({ customer_id: newCustomer.id, status: 'converted' })
    .eq('id', lead.id);
  if (error) throw error;

  return { customer: newCustomer, created: true };
}
