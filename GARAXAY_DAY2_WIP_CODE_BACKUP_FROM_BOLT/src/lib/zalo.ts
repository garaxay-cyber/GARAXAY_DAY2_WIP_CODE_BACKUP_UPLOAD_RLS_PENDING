import type { Lead, Customer } from '../types/database';

type LeadAttachment = {
  id: string;
  file_name: string;
  file_url: string | null;
};

const ZALO_PHONE = '+84939941588';
const ZALO_CONSULTANT = 'KHÁNH CHI';

export function createZaloMessage(
  lead: Lead,
  customer: Customer | null,
  attachments: LeadAttachment[] = [],
  isInternal = false
): string {
  const lines: string[] = [];

  if (isInternal) {
    lines.push(`Thông tin lead GARAXAY cần tư vấn`);
  } else {
    lines.push(`Xin chào ${ZALO_CONSULTANT}, tôi muốn được tư vấn đặt tranh GARAXAY.`);
  }

  lines.push('');
  lines.push(`Nguồn: GARAXAY Webapp`);
  lines.push(`Mã yêu cầu: ${lead.id.slice(0, 8).toUpperCase()}`);
  lines.push('');

  lines.push('THÔNG TIN KHÁCH:');
  if (customer) {
    lines.push(`- Họ tên: ${customer.full_name}`);
    lines.push(`- Số điện thoại/Zalo: ${customer.phone ?? '—'}`);
    lines.push(`- Email: ${customer.email ?? '—'}`);
    lines.push(`- Địa chỉ/Tỉnh thành: ${customer.address ?? '—'}`);
  }

  lines.push('');
  lines.push('NHU CẦU:');

  if (lead.need_summary) {
    const parts = lead.need_summary.split(' | ');
    for (const part of parts) {
      lines.push(`- ${part}`);
    }
  }

  lines.push('');
  lines.push('ẢNH THAM KHẢO:');
  if (attachments.length > 0) {
    const withUrl = attachments.filter(a => a.file_url);
    if (withUrl.length > 0) {
      for (const att of withUrl) {
        lines.push(`- ${att.file_name}: ${att.file_url}`);
      }
    } else {
      lines.push('- Khách đã gửi ảnh tham khảo trong hệ thống GARAXAY.');
    }
  } else {
    lines.push('- Chưa có ảnh tham khảo.');
  }

  if (!isInternal) {
    lines.push('');
    lines.push('Vui lòng tư vấn giúp tôi.');
  }

  return lines.join('\n');
}

export async function openZaloChat(message: string): Promise<{ copied: boolean; opened: boolean }> {
  // Try to copy to clipboard first
  let copied = false;
  try {
    await navigator.clipboard.writeText(message);
    copied = true;
  } catch {
    // Fallback: create a temporary textarea
    const textarea = document.createElement('textarea');
    textarea.value = message;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      copied = true;
    } catch {
      copied = false;
    }
    document.body.removeChild(textarea);
  }

  // Open Zalo chat
  const zaloUrl = `https://zalo.me/${ZALO_PHONE.replace('+', '')}`;
  let opened = false;
  try {
    window.open(zaloUrl, '_blank');
    opened = true;
  } catch {
    opened = false;
  }

  return { copied, opened };
}

export { ZALO_PHONE, ZALO_CONSULTANT };
