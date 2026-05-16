import { supabase } from '../lib/supabase';
import type { Lead, Customer } from '../types/database';

type LeadAttachment = {
  id: string;
  file_name: string;
  file_url: string | null;
};

export type LeadWithCustomer = Lead & {
  customers: Customer | null;
  lead_attachments: LeadAttachment[];
};

export async function fetchLeads(): Promise<LeadWithCustomer[]> {
  const { data, error } = await supabase
    .from('leads')
    .select('*, customers:customer_id(id, full_name, phone, email, address), lead_attachments(id, file_name, file_url)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createLead(lead: Partial<Lead>): Promise<Lead> {
  const { data, error } = await supabase
    .from('leads')
    .insert(lead)
    .select()
    .maybeSingle();
  if (error || !data) throw error ?? new Error('Failed to create lead');
  return data;
}

export async function updateLead(id: string, updates: Partial<Lead>): Promise<void> {
  const { error } = await supabase.from('leads').update(updates).eq('id', id);
  if (error) throw error;
}
