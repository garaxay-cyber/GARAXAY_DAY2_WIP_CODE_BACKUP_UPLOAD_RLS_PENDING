import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, RefreshCw, Paperclip, X, Copy, MessageCircle, ChevronRight, Save, UserPlus, ShoppingCart } from 'lucide-react';
import { fetchLeads, updateLead, type LeadWithCustomer } from '../../services/leads.service';
import { convertLeadToCustomer } from '../../services/customers.service';
import { createZaloMessage, openZaloChat } from '../../lib/zalo';

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-yellow-100 text-yellow-700',
  consulting: 'bg-orange-100 text-orange-700',
  quoted: 'bg-cyan-100 text-cyan-700',
  qualified: 'bg-green-100 text-green-700',
  converted: 'bg-teal-100 text-teal-700',
  lost: 'bg-red-100 text-red-700',
};

const statusLabels: Record<string, string> = {
  new: 'Mới',
  contacted: 'Đã liên hệ',
  consulting: 'Đang tư vấn',
  quoted: 'Đã báo giá',
  qualified: 'Tiềm năng',
  converted: 'Chuyển đổi',
  lost: 'Thất bại',
};

const allStatuses = ['new', 'contacted', 'consulting', 'quoted', 'qualified', 'converted', 'lost'];

export default function LeadsPage() {
  const navigate = useNavigate();
  const [leads, setLeads] = useState<LeadWithCustomer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedLead, setSelectedLead] = useState<LeadWithCustomer | null>(null);
  const [editStatus, setEditStatus] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [copyMsg, setCopyMsg] = useState<string | null>(null);
  const [converting, setConverting] = useState(false);
  const [convertMsg, setConvertMsg] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setLeads(await fetchLeads());
    } catch {
      setError('Không thể tải dữ liệu leads từ Supabase.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function openDetail(lead: LeadWithCustomer) {
    setSelectedLead(lead);
    setEditStatus(lead.status);
    setEditNotes(lead.internal_notes ?? '');
  }

  function closeDetail() {
    setSelectedLead(null);
    setPreviewImage(null);
  }

  async function saveLeadChanges() {
    if (!selectedLead) return;
    setSaving(true);
    try {
      await updateLead(selectedLead.id, { status: editStatus, internal_notes: editNotes || null });
      setSelectedLead(prev => prev ? { ...prev, status: editStatus, internal_notes: editNotes || null } : null);
      setLeads(prev => prev.map(l => l.id === selectedLead.id ? { ...l, status: editStatus, internal_notes: editNotes || null } : l));
    } catch {
      // silent fail for now
    } finally {
      setSaving(false);
    }
  }

  async function handleCopyMessage() {
    if (!selectedLead) return;
    const msg = createZaloMessage(selectedLead, selectedLead.customers, selectedLead.lead_attachments, true);
    try {
      await navigator.clipboard.writeText(msg);
      setCopyMsg('Đã sao chép!');
    } catch {
      setCopyMsg('Sao chép thất bại');
    }
    setTimeout(() => setCopyMsg(null), 2000);
  }

  async function handleOpenZalo() {
    if (!selectedLead) return;
    const msg = createZaloMessage(selectedLead, selectedLead.customers, selectedLead.lead_attachments, true);
    await openZaloChat(msg);
  }

  async function handleConvertToCustomer() {
    if (!selectedLead) return;
    setConverting(true);
    setConvertMsg(null);
    try {
      const { customer, created } = await convertLeadToCustomer(selectedLead);
      const msg = created
        ? 'Đã tạo khách hàng mới!'
        : 'Đã liên kết với khách hàng có sẵn!';
      setConvertMsg(msg);
      // Update lead in local state
      const updatedLead = {
        ...selectedLead,
        customer_id: customer.id,
        status: 'converted',
      };
      setSelectedLead(updatedLead);
      setEditStatus('converted');
      setLeads(prev => prev.map(l => l.id === selectedLead.id ? { ...l, customer_id: customer.id, status: 'converted' } : l));
      // Auto-navigate to customer after short delay
      setTimeout(() => {
        closeDetail();
        navigate(`/app/customers?highlight=${customer.id}`);
      }, 1500);
    } catch {
      setConvertMsg('Chuyển đổi thất bại. Vui lòng thử lại.');
    } finally {
      setConverting(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Leads</h1>
          <p className="text-stone-500 text-sm mt-1">Quản lý khách hàng tiềm năng</p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-50 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors">
            <Plus className="w-4 h-4" /> Thêm Lead
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">{error}</div>
      )}

      <div className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 text-center">
            <div className="w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-stone-400 text-sm mt-3">Đang tải từ Supabase...</p>
          </div>
        ) : leads.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-stone-400 font-medium">Chưa có leads nào</p>
            <p className="text-stone-400 text-sm mt-1">Bấm "Thêm Lead" để tạo leads đầu tiên</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100 text-left">
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Khách Hàng</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">SĐT</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Kênh</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Nhu Cầu</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Ảnh</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Trạng Thái</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Ngày Tạo</th>
                <th className="px-5 py-3 w-8"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {leads.map(lead => (
                <tr
                  key={lead.id}
                  className="hover:bg-stone-50 transition-colors cursor-pointer"
                  onClick={() => openDetail(lead)}
                >
                  <td className="px-5 py-3.5 text-stone-700 font-medium">{lead.customers?.full_name ?? '—'}</td>
                  <td className="px-5 py-3.5 text-stone-600">{lead.customers?.phone ?? '—'}</td>
                  <td className="px-5 py-3.5 text-stone-600">{lead.source_channel ?? '—'}</td>
                  <td className="px-5 py-3.5 text-stone-700 max-w-xs truncate">{lead.need_summary ?? '—'}</td>
                  <td className="px-5 py-3.5">
                    {lead.lead_attachments && lead.lead_attachments.length > 0 ? (
                      <span className="inline-flex items-center gap-1 text-stone-500">
                        <Paperclip className="w-3.5 h-3.5" />
                        {lead.lead_attachments.length}
                      </span>
                    ) : (
                      <span className="text-stone-300">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[lead.status] ?? 'bg-stone-100 text-stone-600'}`}>
                      {statusLabels[lead.status] ?? lead.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-stone-400 text-xs">{new Date(lead.created_at).toLocaleDateString('vi-VN')}</td>
                  <td className="px-5 py-3.5 text-stone-400">
                    <ChevronRight className="w-4 h-4" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Lead Detail Drawer */}
      {selectedLead && (
        <>
          <div className="fixed inset-0 bg-black/40 z-40" onClick={closeDetail} />
          <div className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-stone-100 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-stone-800">Chi tiết Lead</h2>
              <button onClick={closeDetail} className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Lead ID & Date */}
              <div className="flex items-center justify-between">
                <p className="text-xs font-mono text-stone-400">Mã: {selectedLead.id.slice(0, 8).toUpperCase()}</p>
                <p className="text-xs text-stone-400">{new Date(selectedLead.created_at).toLocaleString('vi-VN')}</p>
              </div>

              {/* Status */}
              <div>
                <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1.5">Trạng thái</label>
                <select
                  value={editStatus}
                  onChange={e => setEditStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
                >
                  {allStatuses.map(s => (
                    <option key={s} value={s}>{statusLabels[s] ?? s}</option>
                  ))}
                </select>
              </div>

              {/* Customer Info */}
              <div>
                <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Thông tin khách hàng</h3>
                <div className="bg-stone-50 rounded-lg p-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-stone-500">Họ tên</span><span className="text-stone-800 font-medium">{selectedLead.customers?.full_name ?? '—'}</span></div>
                  <div className="flex justify-between"><span className="text-stone-500">SĐT/Zalo</span><span className="text-stone-800">{selectedLead.customers?.phone ?? '—'}</span></div>
                  <div className="flex justify-between"><span className="text-stone-500">Email</span><span className="text-stone-800">{selectedLead.customers?.email ?? '—'}</span></div>
                  <div className="flex justify-between"><span className="text-stone-500">Địa chỉ</span><span className="text-stone-800">{selectedLead.customers?.address ?? '—'}</span></div>
                </div>
              </div>

              {/* Source */}
              <div>
                <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Nguồn</h3>
                <p className="text-sm text-stone-700">{selectedLead.source_channel ?? '—'}</p>
              </div>

              {/* Need Summary */}
              <div>
                <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Nhu cầu</h3>
                <div className="bg-stone-50 rounded-lg p-4 text-sm text-stone-700 whitespace-pre-wrap">
                  {selectedLead.need_summary
                    ? selectedLead.need_summary.split(' | ').map((part, i) => (
                        <p key={i}>{part}</p>
                      ))
                    : '—'}
                </div>
              </div>

              {/* Attachments */}
              <div>
                <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Ảnh tham khảo</h3>
                {selectedLead.lead_attachments && selectedLead.lead_attachments.length > 0 ? (
                  <div className="grid grid-cols-3 gap-2">
                    {selectedLead.lead_attachments.map(att => (
                      <div
                        key={att.id}
                        className="aspect-square rounded-lg overflow-hidden border border-stone-200 cursor-pointer hover:ring-2 hover:ring-amber-500/50 transition-all"
                        onClick={() => att.file_url && setPreviewImage(att.file_url)}
                      >
                        {att.file_url ? (
                          <img src={att.file_url} alt={att.file_name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-stone-100 flex items-center justify-center">
                            <Paperclip className="w-5 h-5 text-stone-400" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-stone-400 italic">Chưa có ảnh tham khảo</p>
                )}
              </div>

              {/* Internal Notes */}
              <div>
                <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1.5">Ghi chú nội bộ</label>
                <textarea
                  value={editNotes}
                  onChange={e => setEditNotes(e.target.value)}
                  rows={3}
                  placeholder="Ghi chú cho sales/xưởng trưởng..."
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 resize-none"
                />
              </div>

              {/* Save Button */}
              <button
                onClick={saveLeadChanges}
                disabled={saving}
                className="w-full py-2.5 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
              </button>

              {/* Convert to Customer / Create Order */}
              <div className="border-t border-stone-100 pt-4 space-y-2">
                {selectedLead.status !== 'converted' && (
                  <button
                    onClick={handleConvertToCustomer}
                    disabled={converting}
                    className="w-full py-2.5 rounded-lg bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    {converting ? 'Đang chuyển...' : 'Chuyển thành khách hàng'}
                  </button>
                )}
                {selectedLead.status === 'converted' && selectedLead.customer_id && (
                  <button
                    onClick={() => navigate(`/app/orders?customer_id=${selectedLead.customer_id}&lead_id=${selectedLead.id}`)}
                    className="w-full py-2.5 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Tạo đơn hàng
                  </button>
                )}
                {convertMsg && (
                  <p className={`text-xs text-center ${convertMsg.includes('thất bại') ? 'text-red-600' : 'text-teal-600'} font-medium`}>
                    {convertMsg}
                  </p>
                )}
              </div>

              {/* Zalo Actions */}
              <div className="pt-2 space-y-2">
                <button
                  onClick={handleOpenZalo}
                  className="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Mở Zalo tư vấn
                </button>
                <button
                  onClick={handleCopyMessage}
                  className="w-full py-2.5 rounded-lg border border-stone-200 text-stone-600 text-sm font-medium hover:bg-stone-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  {copyMsg ?? 'Copy nội dung tư vấn'}
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Image Preview Modal */}
      {previewImage && (
        <>
          <div className="fixed inset-0 bg-black/70 z-[60]" onClick={() => setPreviewImage(null)} />
          <div className="fixed inset-4 z-[60] flex items-center justify-center">
            <img src={previewImage} alt="Preview" className="max-w-full max-h-full object-contain rounded-lg" />
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
