import { supabase } from '../lib/supabase';
import type { FinancialTransaction, CashAccount } from '../types/database';

export async function fetchFinancialTransactions(): Promise<FinancialTransaction[]> {
  const { data, error } = await supabase
    .from('financial_transactions')
    .select('*')
    .order('transaction_date', { ascending: false })
    .limit(50);
  if (error) throw error;
  return data ?? [];
}

export async function fetchCashAccounts(): Promise<CashAccount[]> {
  const { data, error } = await supabase
    .from('cash_accounts')
    .select('*')
    .order('name');
  if (error) throw error;
  return data ?? [];
}
