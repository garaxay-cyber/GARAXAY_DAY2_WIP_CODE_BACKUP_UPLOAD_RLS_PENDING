import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { RefreshCw, ChevronRight, X, ShoppingCart, User } from 'lucide-react';
import { fetchCustomers, fetchCustomerById, type CustomerWithRelations } from '../../services/customers.service';
import type { Customer } from '../../types/database';

const levelLabels: Record<string, string> = {
  regular: 'Thường',
  vip: 'VIP',
  wholesale: 'Sỉ',
};

const levelColors: Record<string, string> = {
  regular: 'bg-stone-100 text-stone-600',
  vip: 'bg-amber-100 text-amber-700',
  wholesale: 'bg-blue-100 text-blue-700',
};

const leadStatusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-yellow-100 text-yellow-700',
  consulting: 'bg-orange-100 text-orange-700',
  quoted: 'bg-cyan-100 text-cyan-700',
  qualified: 'bg-green-100 text-green-700',
  converted: 'bg-teal-100 text-teal-700',
  lost: 'bg-red-100 text-red-700',
};

const leadStatusLabels: Record<string, string> = {
  new: 'Mới',
  contacted: 'Đã liên hệ',
  consulting: 'Đang tư vấn',
  quoted: 'Đã báo giá',
  qualified: 'Tiềm năng',
  converted: 'Chuyển đổi',
  lost: 'Thất bại',
};

const orderStatusColors: Record<string, string> = {
  draft: 'bg-stone-100 text-stone-600',
  confirmed: 'bg-blue-100 text-blue-700',
  in_production: 'bg-amber-100 text-amber-700',
  ready: 'bg-teal-100 text-teal-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const orderStatusLabels: Record<string, string> = {
  draft: 'Nháp',
  confirmed: 'Đã xác nhận',
  in_production: 'Đang sản xuất',
  ready: 'Sẵn giao',
  delivered: 'Đã giao',
  cancelled: 'Huỷ',
};

function formatCurrency(n: number) {
  return n.toLocaleString('vi-VN') + ' đ';
}

export default function CustomersPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerWithRelations | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setCustomers(await fetchCustomers());
    } catch {
      setError('Không thể tải danh sách khách hàng.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  // Handle highlight param from lead conversion
  useEffect(() => {
    const highlightId = searchParams.get('highlight');
    if (highlightId) {
      setSearchParams({}, { replace: true });
      openDetail({ id: highlightId } as Customer);
    }
  }, [searchParams]);

  async function openDetail(customer: Customer) {
    setDetailLoading(true);
    setSelectedCustomer(null);
    try {
      const detail = await fetchCustomerById(customer.id);
      setSelectedCustomer(detail);
    } catch {
      // fallback: show basic info
      setSelectedCustomer({ ...customer, leads: [], orders: [] } as CustomerWithRelations);
    } finally {
      setDetailLoading(false);
    }
  }

  function closeDetail() {
    setSelectedCustomer(null);
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Khách Hàng</h1>
          <p className="text-stone-500 text-sm mt-1">Quản lý thông tin khách hàng</p>
        </div>
        <button onClick={load} className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-50 transition-colors">
          <RefreshCw className="w-4 h-4" />
        </button>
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
        ) : customers.length === 0 ? (
          <div className="py-20 text-center">
            <User className="w-10 h-10 text-stone-300 mx-auto mb-3" />
            <p className="text-stone-400 font-medium">Chưa có khách hàng nào</p>
            <p className="text-stone-400 text-sm mt-1">Chuyển lead thành khách hàng để bắt đầu</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100 text-left">
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Họ Tên</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">SĐT</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Email</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Địa chỉ</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Cấp</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Ngày Tạo</th>
                <th className="px-5 py-3 w-8"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {customers.map(c => (
                <tr
                  key={c.id}
                  className="hover:bg-stone-50 transition-colors cursor-pointer"
                  onClick={() => openDetail(c)}
                >
                  <td className="px-5 py-3.5 text-stone-700 font-medium">{c.full_name || '—'}</td>
                  <td className="px-5 py-3.5 text-stone-600">{c.phone || '—'}</td>
                  <td className="px-5 py-3.5 text-stone-600">{c.email || '—'}</td>
                  <td className="px-5 py-3.5 text-stone-600 max-w-xs truncate">{c.address || '—'}</td>
                  <td className="px-5 py-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${levelColors[c.customer_level ?? 'regular'] ?? 'bg-stone-100 text-stone-600'}`}>
                      {levelLabels[c.customer_level ?? 'regular'] ?? c.customer_level}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-stone-400 text-xs">{new Date(c.created_at).toLocaleDateString('vi-VN')}</td>
                  <td className="px-5 py-3.5 text-stone-400">
                    <ChevronRight className="w-4 h-4" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Customer Detail Drawer */}
      {selectedCustomer && (
        <>
          <div className="fixed inset-0 bg-black/40 z-40" onClick={closeDetail} />
          <div className="fixed top-0 right-0 h-full w-full sm:w-[520px] bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-stone-100 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-stone-800">Chi tiết Khách hàng</h2>
              <button onClick={closeDetail} className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            {detailLoading ? (
              <div className="py-20 text-center">
                <div className="w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto" />
              </div>
            ) : (
              <div className="p-6 space-y-6">
                {/* Customer Info */}
                <div>
                  <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Thông tin khách hàng</h3>
                  <div className="bg-stone-50 rounded-lg p-4 space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-stone-500">Họ tên</span><span className="text-stone-800 font-medium">{selectedCustomer.full_name || '—'}</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">SĐT/Zalo</span><span className="text-stone-800">{selectedCustomer.phone || '—'}</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">Email</span><span className="text-stone-800">{selectedCustomer.email || '—'}</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">Địa chỉ</span><span className="text-stone-800">{selectedCustomer.address || '—'}</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">Cấp</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${levelColors[selectedCustomer.customer_level ?? 'regular'] ?? 'bg-stone-100 text-stone-600'}`}>
                        {levelLabels[selectedCustomer.customer_level ?? 'regular'] ?? selectedCustomer.customer_level}
                      </span>
                    </div>
                    <div className="flex justify-between"><span className="text-stone-500">Ngày tạo</span><span className="text-stone-800 text-xs">{new Date(selectedCustomer.created_at).toLocaleDateString('vi-VN')}</span></div>
                  </div>
                </div>

                {/* Create Order Button */}
                <button
                  onClick={() => navigate(`/app/orders?customer_id=${selectedCustomer.id}`)}
                  className="w-full py-2.5 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Tạo đơn hàng
                </button>

                {/* Related Leads */}
                <div>
                  <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Leads liên quan</h3>
                  {selectedCustomer.leads && selectedCustomer.leads.length > 0 ? (
                    <div className="space-y-2">
                      {selectedCustomer.leads.map(lead => (
                        <div key={lead.id} className="bg-stone-50 rounded-lg p-3 text-sm">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-mono text-stone-400">{lead.id.slice(0, 8).toUpperCase()}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${leadStatusColors[lead.status] ?? 'bg-stone-100 text-stone-600'}`}>
                              {leadStatusLabels[lead.status] ?? lead.status}
                            </span>
                          </div>
                          <p className="text-stone-700 line-clamp-2">{lead.need_summary || '—'}</p>
                          <p className="text-stone-400 text-xs mt-1">{new Date(lead.created_at).toLocaleDateString('vi-VN')}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-stone-400 italic">Chưa có lead nào</p>
                  )}
                </div>

                {/* Related Orders */}
                <div>
                  <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Đơn hàng liên quan</h3>
                  {selectedCustomer.orders && selectedCustomer.orders.length > 0 ? (
                    <div className="space-y-2">
                      {selectedCustomer.orders.map(order => (
                        <div
                          key={order.id}
                          className="bg-stone-50 rounded-lg p-3 text-sm cursor-pointer hover:bg-stone-100 transition-colors"
                          onClick={() => { closeDetail(); navigate(`/app/orders?order_id=${order.id}`); }}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-stone-700 font-medium">{order.order_code ?? order.id.slice(0, 8)}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${orderStatusColors[order.status] ?? 'bg-stone-100 text-stone-600'}`}>
                              {orderStatusLabels[order.status] ?? order.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-stone-400 text-xs">{new Date(order.created_at).toLocaleDateString('vi-VN')}</span>
                            <span className="text-stone-700 font-medium">{formatCurrency(order.total_amount)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-stone-400 italic">Chưa có đơn hàng nào</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
