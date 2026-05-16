import { supabase } from '../lib/supabase';

export type PublicLeadInput = {
  full_name: string;
  phone: string;
  email?: string;
  address?: string;
  source_channel: string;
  need_summary: string;
  product_type?: string;
  size?: string;
  quantity?: number;
  budget?: string;
  deadline?: string;
  purpose?: string;
  personalization?: string;
  packaging_note?: string;
  shipping_note?: string;
  note?: string;
  referral_source?: string;
};

export type LeadAttachmentInput = {
  file: File;
  lead_id: string;
};

function diagnoseError(error: unknown): string {
  if (!supabase) return 'Thiếu cấu hình Supabase. Vui lòng cấu hình VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY.';

  const msg = error instanceof Error ? error.message : String(error);

  if (msg.includes('401') || msg.includes('Unauthorized')) {
    return 'Không có quyền thực hiện thao tác này. Vui lòng thử lại hoặc liên hệ hỗ trợ.';
  }
  if (msg.includes('403') || msg.includes('Forbidden')) {
    return 'Truy cập bị từ chối. Bạn không có quyền cho thao tác này.';
  }
  if (msg.includes('network') || msg.includes('Failed to fetch')) {
    return 'Lỗi kết nối. Vui lòng kiểm tra internet và thử lại.';
  }
  if (msg.includes('customer')) {
    return `Lỗi khi lưu thông tin khách hàng: ${msg}`;
  }
  if (msg.includes('lead')) {
    return `Lỗi khi lưu yêu cầu: ${msg}`;
  }
  return msg || 'Lỗi không xác định. Vui lòng thử lại.';
}

export async function submitPublicLead(input: PublicLeadInput) {
  // Validate Supabase client
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Thiếu cấu hình Supabase. Vui lòng cấu hình VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY.');
  }

  // Step 1: Find or create customer
  const { data: existingCustomer, error: selectError } = await supabase
    .from('customers')
    .select('id')
    .eq('phone', input.phone)
    .maybeSingle();

  if (selectError) {
    throw new Error(diagnoseError(selectError));
  }

  let customerId = existingCustomer?.id;

  if (!customerId) {
    const { data: newCustomer, error: customerError } = await supabase
      .from('customers')
      .insert({
        full_name: input.full_name,
        phone: input.phone,
        email: input.email || null,
        address: input.address || null,
        customer_level: 'regular',
      })
      .select('id')
      .maybeSingle();

    if (customerError) {
      throw new Error(`Không thể tạo khách hàng: ${diagnoseError(customerError)}`);
    }
    if (!newCustomer) {
      throw new Error('Không thể tạo khách hàng: không nhận được dữ liệu trả về.');
    }
    customerId = newCustomer.id;
  }

  // Step 2: Create lead
  const { data: lead, error: leadError } = await supabase
    .from('leads')
    .insert({
      customer_id: customerId,
      source_channel: input.source_channel,
      need_summary: input.need_summary,
      status: 'new',
    })
    .select('id, customer_id, source_channel, need_summary, status, assigned_to, internal_notes, created_at')
    .maybeSingle();

  if (leadError) {
    throw new Error(`Không thể lưu yêu cầu: ${diagnoseError(leadError)}`);
  }
  if (!lead) {
    throw new Error('Không thể lưu yêu cầu: không nhận được dữ liệu trả về.');
  }

  return lead;
}

export async function uploadLeadAttachment(file: File, leadId: string): Promise<{ path: string; url: string | null; error: string | null }> {
  const ext = file.name.split('.').pop();
  const filePath = `leads/${leadId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('lead-attachments')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    return { path: filePath, url: null, error: `Upload thất bại: ${uploadError.message}` };
  }

  const { data: urlData } = supabase.storage
    .from('lead-attachments')
    .getPublicUrl(filePath);

  // Save attachment record
  const { error: dbError } = await supabase
    .from('lead_attachments')
    .insert({
      lead_id: leadId,
      file_name: file.name,
      file_path: filePath,
      file_url: urlData?.publicUrl ?? null,
      mime_type: file.type,
      size_bytes: file.size,
    });

  if (dbError) {
    return { path: filePath, url: urlData?.publicUrl ?? null, error: `Lưu bản ghi thất bại: ${dbError.message}` };
  }

  return { path: filePath, url: urlData?.publicUrl ?? null, error: null };
}
