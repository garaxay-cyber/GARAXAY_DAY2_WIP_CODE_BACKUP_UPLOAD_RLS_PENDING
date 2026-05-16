import { supabase } from '../lib/supabase';
import type { Order, OrderItem, Customer } from '../types/database';

export type OrderWithCustomer = Order & {
  customers: Pick<Customer, 'id' | 'full_name' | 'phone' | 'email' | 'address'> | null;
};

export type OrderDetail = OrderWithCustomer & {
  order_items: OrderItem[];
};

export async function fetchOrders(): Promise<OrderWithCustomer[]> {
  const { data, error } = await supabase
    .from('orders')
    .select('*, customers:customer_id(id, full_name, phone, email, address)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchOrderById(id: string): Promise<OrderDetail | null> {
  const { data, error } = await supabase
    .from('orders')
    .select('*, customers:customer_id(id, full_name, phone, email, address), order_items(*)')
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

function generateOrderCode(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = (now.getMonth() + 1).toString().padStart(2, '0');
  const d = now.getDate().toString().padStart(2, '0');
  const seq = Math.floor(Math.random() * 9000 + 1000);
  return `DH${y}${m}${d}-${seq}`;
}

export async function createOrder(order: {
  customer_id: string;
  lead_id?: string;
  status?: string;
  priority?: string;
  sales_channel?: string;
  note?: string;
  deadline?: string;
}): Promise<Order> {
  const { data, error } = await supabase
    .from('orders')
    .insert({
      customer_id: order.customer_id,
      lead_id: order.lead_id ?? null,
      order_code: generateOrderCode(),
      total_amount: 0,
      deposit_amount: 0,
      status: order.status ?? 'draft',
      priority: order.priority ?? 'normal',
      sales_channel: order.sales_channel ?? null,
      note: order.note ?? null,
      deadline: order.deadline ?? null,
      updated_at: new Date().toISOString(),
    })
    .select()
    .maybeSingle();
  if (error || !data) throw error ?? new Error('Failed to create order');
  return data;
}

export async function updateOrder(id: string, updates: Partial<Order>): Promise<void> {
  const { error } = await supabase
    .from('orders')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) throw error;
}

export async function recalcOrderTotal(orderId: string): Promise<number> {
  const { data, error } = await supabase
    .from('order_items')
    .select('total_price')
    .eq('order_id', orderId);
  if (error) throw error;
  const total = (data ?? []).reduce((sum, item) => sum + (Number(item.total_price) || 0), 0);
  await updateOrder(orderId, { total_amount: total });
  return total;
}

// Order Items

export type OrderItemInput = {
  order_id: string;
  item_name: string;
  item_description?: string;
  fulfillment_type: string;
  quantity: number;
  unit_price: number;
  design_required?: boolean;
  production_required?: boolean;
  custom_requirements?: string;
  packaging_requirements?: string;
  delivery_requirements?: string;
  note?: string;
};

export async function addOrderItem(item: OrderItemInput): Promise<OrderItem> {
  const line_total = item.quantity * item.unit_price;
  const { data, error } = await supabase
    .from('order_items')
    .insert({
      order_id: item.order_id,
      item_name: item.item_name,
      item_description: item.item_description ?? null,
      fulfillment_type: item.fulfillment_type,
      quantity: item.quantity,
      unit_price: item.unit_price,
      total_price: line_total,
      design_required: item.design_required ?? false,
      production_required: item.production_required ?? true,
      custom_requirements: item.custom_requirements ?? null,
      packaging_requirements: item.packaging_requirements ?? null,
      delivery_requirements: item.delivery_requirements ?? null,
      note: item.note ?? null,
      status: 'pending',
    })
    .select()
    .maybeSingle();
  if (error || !data) throw error ?? new Error('Failed to add order item');
  await recalcOrderTotal(item.order_id);
  return data;
}

export async function updateOrderItem(
  id: string,
  updates: Partial<OrderItem>,
  orderId: string
): Promise<void> {
  const { error } = await supabase.from('order_items').update(updates).eq('id', id);
  if (error) throw error;
  // Recalculate line_total if quantity or unit_price changed
  if (updates.quantity !== undefined || updates.unit_price !== undefined) {
    const { data: item, error: fetchError } = await supabase
      .from('order_items')
      .select('quantity, unit_price')
      .eq('id', id)
      .maybeSingle();
    if (fetchError) throw fetchError;
    if (item) {
      const lineTotal = (Number(item.quantity) || 0) * (Number(item.unit_price) || 0);
      const { error: updateError } = await supabase
        .from('order_items')
        .update({ total_price: lineTotal })
        .eq('id', id);
      if (updateError) throw updateError;
    }
  }
  await recalcOrderTotal(orderId);
}

export async function deleteOrderItem(id: string, orderId: string): Promise<void> {
  const { error } = await supabase.from('order_items').delete().eq('id', id);
  if (error) throw error;
  await recalcOrderTotal(orderId);
}
