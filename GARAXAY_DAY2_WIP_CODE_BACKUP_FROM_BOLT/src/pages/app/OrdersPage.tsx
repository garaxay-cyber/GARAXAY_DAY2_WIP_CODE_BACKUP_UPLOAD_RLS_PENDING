import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { RefreshCw, Plus, X, Trash2, ShoppingCart, ChevronRight, Save, Package, User, DollarSign, Tag, Link2, CreditCard as Edit3, AlertCircle } from 'lucide-react';
import {
  fetchOrders, fetchOrderById, createOrder, updateOrder,
  addOrderItem, updateOrderItem, deleteOrderItem,
  type OrderWithCustomer, type OrderDetail,
} from '../../services/orders.service';
import { fetchCustomerById, type CustomerWithRelations } from '../../services/customers.service';
import type { OrderItem } from '../../types/database';

const statusColors: Record<string, string> = {
  draft: 'bg-stone-100 text-stone-600',
  confirmed: 'bg-blue-100 text-blue-700',
  in_production: 'bg-amber-100 text-amber-700',
  ready: 'bg-teal-100 text-teal-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const statusLabels: Record<string, string> = {
  draft: 'Nháp',
  confirmed: 'Đã xác nhận',
  in_production: 'Đang sản xuất',
  ready: 'Sẵn giao',
  delivered: 'Đã giao',
  cancelled: 'Huỷ',
};

const allStatuses = ['draft', 'confirmed', 'in_production', 'ready', 'delivered', 'cancelled'];

const priorityLabels: Record<string, string> = {
  low: 'Thấp',
  normal: 'Bình thường',
  high: 'Cao',
  urgent: 'Khẩn cấp',
};

const priorityColors: Record<string, string> = {
  low: 'bg-stone-100 text-stone-600',
  normal: 'bg-blue-50 text-blue-600',
  high: 'bg-orange-100 text-orange-700',
  urgent: 'bg-red-100 text-red-700',
};

const fulfillmentLabels: Record<string, string> = {
  ready_stock: 'Lấy từ kho',
  remake_existing_design: 'Làm lại mẫu cũ',
  custom_new_design: 'Thiết kế mới',
};

const fulfillmentColors: Record<string, string> = {
  ready_stock: 'bg-green-50 text-green-700 border-green-200',
  remake_existing_design: 'bg-blue-50 text-blue-700 border-blue-200',
  custom_new_design: 'bg-amber-50 text-amber-700 border-amber-200',
};

const itemStatusLabels: Record<string, string> = {
  pending: 'Chờ xử lý',
  in_design: 'Đang thiết kế',
  in_production: 'Đang sản xuất',
  ready: 'Hoàn thành',
  delivered: 'Đã giao',
};

const itemStatusColors: Record<string, string> = {
  pending: 'bg-stone-100 text-stone-600',
  in_design: 'bg-purple-100 text-purple-700',
  in_production: 'bg-amber-100 text-amber-700',
  ready: 'bg-teal-100 text-teal-700',
  delivered: 'bg-green-100 text-green-700',
};

function formatCurrency(n: number) {
  return n.toLocaleString('vi-VN') + ' đ';
}

type NewItemForm = {
  item_name: string;
  item_description: string;
  fulfillment_type: string;
  quantity: string;
  unit_price: string;
  design_required: boolean;
  production_required: boolean;
  custom_requirements: string;
  packaging_requirements: string;
  delivery_requirements: string;
  note: string;
};

function getDefaultItemForm(ft: string): NewItemForm {
  return {
    item_name: '',
    item_description: '',
    fulfillment_type: ft,
    quantity: '1',
    unit_price: '0',
    design_required: ft === 'custom_new_design',
    production_required: ft !== 'ready_stock',
    custom_requirements: '',
    packaging_requirements: '',
    delivery_requirements: '',
    note: '',
  };
}

function itemToForm(item: OrderItem): NewItemForm {
  return {
    item_name: item.item_name,
    item_description: item.item_description ?? '',
    fulfillment_type: item.fulfillment_type,
    quantity: String(item.quantity),
    unit_price: String(item.unit_price),
    design_required: item.design_required ?? false,
    production_required: item.production_required ?? true,
    custom_requirements: item.custom_requirements ?? '',
    packaging_requirements: item.packaging_requirements ?? '',
    delivery_requirements: item.delivery_requirements ?? '',
    note: item.note ?? '',
  };
}

export default function OrdersPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [orders, setOrders] = useState<OrderWithCustomer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Detail state
  const [selectedOrder, setSelectedOrder] = useState<OrderDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [editStatus, setEditStatus] = useState('');
  const [editPriority, setEditPriority] = useState('');
  const [editNote, setEditNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  // Order item form
  const [itemForm, setItemForm] = useState<NewItemForm>(getDefaultItemForm('custom_new_design'));
  const [addingItem, setAddingItem] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editItemForm, setEditItemForm] = useState<NewItemForm>(getDefaultItemForm('custom_new_design'));

  // Create order modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createCustomerId, setCreateCustomerId] = useState('');
  const [createLeadId, setCreateLeadId] = useState<string | null>(null);
  const [createCustomerInfo, setCreateCustomerInfo] = useState<CustomerWithRelations | null>(null);
  const [createNote, setCreateNote] = useState('');
  const [creating, setCreating] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setOrders(await fetchOrders());
    } catch {
      setError('Không thể tải dữ liệu đơn hàng từ Supabase.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  // Handle query params
  useEffect(() => {
    const customerId = searchParams.get('customer_id');
    const orderId = searchParams.get('order_id');
    if (customerId) {
      setSearchParams({}, { replace: true });
      setCreateCustomerId(customerId);
      setCreateLeadId(searchParams.get('lead_id'));
      fetchCustomerById(customerId).then(c => { if (c) setCreateCustomerInfo(c); });
      setShowCreateModal(true);
    } else if (orderId) {
      setSearchParams({}, { replace: true });
      openDetailById(orderId);
    }
  }, [searchParams]);

  async function openDetailById(id: string) {
    setDetailLoading(true);
    setSelectedOrder(null);
    setActionError(null);
    setEditingItemId(null);
    try {
      const detail = await fetchOrderById(id);
      if (detail) {
        setSelectedOrder(detail);
        setEditStatus(detail.status);
        setEditPriority(detail.priority ?? 'normal');
        setEditNote(detail.note ?? '');
      }
    } catch {
      setActionError('Không thể tải chi tiết đơn hàng.');
    } finally {
      setDetailLoading(false);
    }
  }

  async function openDetail(order: OrderWithCustomer) {
    await openDetailById(order.id);
  }

  function closeDetail() {
    setSelectedOrder(null);
    setEditingItemId(null);
    setActionError(null);
  }

  async function saveOrderChanges() {
    if (!selectedOrder) return;
    setSaving(true);
    setActionError(null);
    try {
      await updateOrder(selectedOrder.id, {
        status: editStatus,
        priority: editPriority,
        note: editNote || null,
      });
      setSelectedOrder(prev => prev ? { ...prev, status: editStatus, priority: editPriority, note: editNote || null } : null);
      setOrders(prev => prev.map(o => o.id === selectedOrder.id ? { ...o, status: editStatus, priority: editPriority } : o));
    } catch (e) {
      setActionError('Lưu thất bại: ' + (e instanceof Error ? e.message : 'Lỗi không xác định'));
    } finally {
      setSaving(false);
    }
  }

  async function reloadDetail() {
    if (!selectedOrder) return;
    const detail = await fetchOrderById(selectedOrder.id);
    if (detail) {
      setSelectedOrder(detail);
      setEditStatus(detail.status);
      setEditPriority(detail.priority ?? 'normal');
      setEditNote(detail.note ?? '');
    }
  }

  async function updateListTotal(orderId: string) {
    const updated = await fetchOrderById(orderId);
    if (updated) {
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, total_amount: updated.total_amount, status: updated.status } : o));
    }
  }

  // Add order item
  async function handleAddItem() {
    if (!selectedOrder || !itemForm.item_name) return;
    setAddingItem(true);
    setActionError(null);
    try {
      await addOrderItem({
        order_id: selectedOrder.id,
        item_name: itemForm.item_name,
        item_description: itemForm.item_description || undefined,
        fulfillment_type: itemForm.fulfillment_type,
        quantity: Number(itemForm.quantity) || 1,
        unit_price: Number(itemForm.unit_price) || 0,
        design_required: itemForm.design_required,
        production_required: itemForm.production_required,
        custom_requirements: itemForm.custom_requirements || undefined,
        packaging_requirements: itemForm.packaging_requirements || undefined,
        delivery_requirements: itemForm.delivery_requirements || undefined,
        note: itemForm.note || undefined,
      });
      setItemForm(getDefaultItemForm('custom_new_design'));
      await reloadDetail();
      await updateListTotal(selectedOrder.id);
    } catch (e) {
      setActionError('Thêm item thất bại: ' + (e instanceof Error ? e.message : 'Lỗi không xác định'));
    } finally {
      setAddingItem(false);
    }
  }

  // Edit order item
  function startEditItem(item: OrderItem) {
    setEditingItemId(item.id);
    setEditItemForm(itemToForm(item));
    setActionError(null);
  }

  function cancelEditItem() {
    setEditingItemId(null);
    setActionError(null);
  }

  async function handleSaveEditItem() {
    if (!selectedOrder || !editingItemId) return;
    setSaving(true);
    setActionError(null);
    try {
      await updateOrderItem(editingItemId, {
        item_name: editItemForm.item_name,
        item_description: editItemForm.item_description || null,
        fulfillment_type: editItemForm.fulfillment_type,
        quantity: Number(editItemForm.quantity) || 1,
        unit_price: Number(editItemForm.unit_price) || 0,
        design_required: editItemForm.design_required,
        production_required: editItemForm.production_required,
        custom_requirements: editItemForm.custom_requirements || null,
        packaging_requirements: editItemForm.packaging_requirements || null,
        delivery_requirements: editItemForm.delivery_requirements || null,
        note: editItemForm.note || null,
      }, selectedOrder.id);
      setEditingItemId(null);
      await reloadDetail();
      await updateListTotal(selectedOrder.id);
    } catch (e) {
      setActionError('Sửa item thất bại: ' + (e instanceof Error ? e.message : 'Lỗi không xác định'));
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteItem(itemId: string) {
    if (!selectedOrder) return;
    setActionError(null);
    try {
      await deleteOrderItem(itemId, selectedOrder.id);
      await reloadDetail();
      await updateListTotal(selectedOrder.id);
    } catch (e) {
      setActionError('Xoá item thất bại: ' + (e instanceof Error ? e.message : 'Lỗi không xác định'));
    }
  }

  // Create order
  async function handleCreateOrder() {
    if (!createCustomerId) return;
    setCreating(true);
    setActionError(null);
    try {
      const order = await createOrder({
        customer_id: createCustomerId,
        lead_id: createLeadId ?? undefined,
        note: createNote || undefined,
      });
      setShowCreateModal(false);
      setCreateNote('');
      setCreateCustomerInfo(null);
      await load();
      await openDetailById(order.id);
    } catch (e) {
      setActionError('Tạo đơn thất bại: ' + (e instanceof Error ? e.message : 'Lỗi không xác định'));
    } finally {
      setCreating(false);
    }
  }

  function handleFulfillmentTypeChange(form: NewItemForm, ft: string, setForm: (f: NewItemForm) => void) {
    const updated = { ...form, fulfillment_type: ft };
    if (ft === 'ready_stock') {
      updated.design_required = false;
      updated.production_required = false;
    } else if (ft === 'remake_existing_design') {
      updated.design_required = false;
      updated.production_required = true;
    } else {
      updated.design_required = true;
      updated.production_required = true;
    }
    setForm(updated);
  }

  // Computed values
  const orderItems = selectedOrder?.order_items ?? [];
  const totalItems = orderItems.length;
  const totalQuantity = orderItems.reduce((s, i) => s + (Number(i.quantity) || 0), 0);
  const depositAmount = Number(selectedOrder?.deposit_amount) || 0;
  const totalAmount = Number(selectedOrder?.total_amount) || 0;
  const remainingAmount = totalAmount - depositAmount;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Đơn Hàng</h1>
          <p className="text-stone-500 text-sm mt-1">Quản lý toàn bộ đơn hàng của xưởng</p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-50 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => { setCreateCustomerId(''); setCreateCustomerInfo(null); setCreateNote(''); setShowCreateModal(true); }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors"
          >
            <Plus className="w-4 h-4" /> Tạo Đơn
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
        ) : orders.length === 0 ? (
          <div className="py-20 text-center">
            <ShoppingCart className="w-10 h-10 text-stone-300 mx-auto mb-3" />
            <p className="text-stone-400 font-medium">Chưa có đơn hàng nào</p>
            <p className="text-stone-400 text-sm mt-1">Bấm "Tạo Đơn" để thêm đơn hàng đầu tiên</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100 text-left">
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Mã Đơn</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Khách Hàng</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Trạng Thái</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Tổng Tiền</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Ngày Tạo</th>
                <th className="px-5 py-3 w-8"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {orders.map(order => (
                <tr
                  key={order.id}
                  className="hover:bg-stone-50 transition-colors cursor-pointer"
                  onClick={() => openDetail(order)}
                >
                  <td className="px-5 py-3.5 font-medium text-stone-700">{order.order_code ?? order.id.slice(0, 8)}</td>
                  <td className="px-5 py-3.5 text-stone-600">{order.customers?.full_name ?? '—'}</td>
                  <td className="px-5 py-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status] ?? 'bg-stone-100 text-stone-600'}`}>
                      {statusLabels[order.status] ?? order.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-stone-700 font-medium">{formatCurrency(order.total_amount)}</td>
                  <td className="px-5 py-3.5 text-stone-400 text-xs">{new Date(order.created_at).toLocaleDateString('vi-VN')}</td>
                  <td className="px-5 py-3.5 text-stone-400">
                    <ChevronRight className="w-4 h-4" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Order Detail Drawer */}
      {selectedOrder && (
        <>
          <div className="fixed inset-0 bg-black/40 z-40" onClick={closeDetail} />
          <div className="fixed top-0 right-0 h-full w-full sm:w-[600px] bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-stone-100 px-6 py-4 flex items-center justify-between z-10">
              <h2 className="text-lg font-bold text-stone-800">Chi tiết Đơn hàng</h2>
              <button onClick={closeDetail} className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            {detailLoading ? (
              <div className="py-20 text-center">
                <div className="w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto" />
              </div>
            ) : (
              <div className="p-6 space-y-5">
                {/* Action Error */}
                {actionError && (
                  <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    {actionError}
                  </div>
                )}

                {/* Order Code & Date */}
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-stone-800">{selectedOrder.order_code ?? selectedOrder.id.slice(0, 8)}</p>
                  <p className="text-xs text-stone-400">{new Date(selectedOrder.created_at).toLocaleString('vi-VN')}</p>
                </div>

                {/* 1. Order Info */}
                <div>
                  <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" /> Thông tin đơn hàng
                  </h3>
                  <div className="bg-stone-50 rounded-lg p-4 space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-stone-500">Mã đơn</span><span className="text-stone-800 font-mono text-xs">{selectedOrder.order_code ?? '—'}</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">Trạng thái</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[selectedOrder.status] ?? 'bg-stone-100 text-stone-600'}`}>
                        {statusLabels[selectedOrder.status] ?? selectedOrder.status}
                      </span>
                    </div>
                    <div className="flex justify-between"><span className="text-stone-500">Ưu tiên</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[selectedOrder.priority ?? 'normal'] ?? 'bg-stone-100 text-stone-600'}`}>
                        {priorityLabels[selectedOrder.priority ?? 'normal'] ?? selectedOrder.priority}
                      </span>
                    </div>
                    {selectedOrder.sales_channel && (
                      <div className="flex justify-between"><span className="text-stone-500">Kênh bán</span><span className="text-stone-800">{selectedOrder.sales_channel}</span></div>
                    )}
                    {selectedOrder.deadline && (
                      <div className="flex justify-between"><span className="text-stone-500">Deadline</span><span className="text-stone-800">{new Date(selectedOrder.deadline).toLocaleDateString('vi-VN')}</span></div>
                    )}
                    <div className="flex justify-between"><span className="text-stone-500">Ngày tạo</span><span className="text-stone-800 text-xs">{new Date(selectedOrder.created_at).toLocaleString('vi-VN')}</span></div>
                    {selectedOrder.updated_at && (
                      <div className="flex justify-between"><span className="text-stone-500">Cập nhật</span><span className="text-stone-800 text-xs">{new Date(selectedOrder.updated_at).toLocaleString('vi-VN')}</span></div>
                    )}
                  </div>
                </div>

                {/* 2. Customer Info */}
                <div>
                  <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Thông tin khách hàng
                  </h3>
                  <div className="bg-stone-50 rounded-lg p-4 space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-stone-500">Họ tên</span><span className="text-stone-800 font-medium">{selectedOrder.customers?.full_name ?? '—'}</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">SĐT/Zalo</span><span className="text-stone-800">{selectedOrder.customers?.phone ?? '—'}</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">Email</span><span className="text-stone-800">{selectedOrder.customers?.email ?? '—'}</span></div>
                    <div className="flex justify-between"><span className="text-stone-500">Địa chỉ</span><span className="text-stone-800 max-w-[250px] truncate">{selectedOrder.customers?.address ?? '—'}</span></div>
                  </div>
                </div>

                {/* 3. Financial Info */}
                <div>
                  <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5" /> Thông tin tài chính
                  </h3>
                  <div className="bg-amber-50 rounded-lg p-4 space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-amber-600">Tổng tiền</span><span className="text-amber-800 font-bold text-base">{formatCurrency(totalAmount)}</span></div>
                    <div className="flex justify-between"><span className="text-amber-600">Đã cọc</span><span className="text-amber-700">{formatCurrency(depositAmount)}</span></div>
                    <div className="flex justify-between"><span className="text-amber-600">Còn lại</span><span className="text-amber-700 font-medium">{formatCurrency(remainingAmount)}</span></div>
                    <div className="border-t border-amber-200 pt-2 mt-2 flex justify-between"><span className="text-amber-600">Tổng số dòng item</span><span className="text-amber-800">{totalItems}</span></div>
                    <div className="flex justify-between"><span className="text-amber-600">Tổng số lượng</span><span className="text-amber-800">{totalQuantity}</span></div>
                  </div>
                </div>

                {/* 4. Source Links */}
                {(selectedOrder.lead_id || selectedOrder.customer_id) && (
                  <div>
                    <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                      <Link2 className="w-3.5 h-3.5" /> Liên kết nguồn
                    </h3>
                    <div className="bg-stone-50 rounded-lg p-4 space-y-2 text-sm">
                      {selectedOrder.customer_id && (
                        <div className="flex justify-between items-center">
                          <span className="text-stone-500">Khách hàng</span>
                          <button
                            onClick={() => { closeDetail(); navigate(`/app/customers?highlight=${selectedOrder.customer_id}`); }}
                            className="text-amber-700 hover:text-amber-800 text-xs font-medium flex items-center gap-1"
                          >
                            Xem chi tiết <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                      {selectedOrder.lead_id && (
                        <div className="flex justify-between items-center">
                          <span className="text-stone-500">Lead nguồn</span>
                          <span className="text-stone-800 font-mono text-xs">{selectedOrder.lead_id.slice(0, 8).toUpperCase()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 5. Edit Order */}
                <div className="border-t border-stone-100 pt-4 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Trạng thái</label>
                      <select
                        value={editStatus}
                        onChange={e => setEditStatus(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
                      >
                        {allStatuses.map(s => <option key={s} value={s}>{statusLabels[s] ?? s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Ưu tiên</label>
                      <select
                        value={editPriority}
                        onChange={e => setEditPriority(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
                      >
                        {['low', 'normal', 'high', 'urgent'].map(p => <option key={p} value={p}>{priorityLabels[p] ?? p}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Ghi chú đơn hàng</label>
                    <textarea
                      value={editNote}
                      onChange={e => setEditNote(e.target.value)}
                      rows={2}
                      placeholder="Ghi chú cho sales/xưởng trưởng..."
                      className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 resize-none"
                    />
                  </div>
                  <button
                    onClick={saveOrderChanges}
                    disabled={saving}
                    className="w-full py-2.5 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
                  </button>
                </div>

                {/* 6. Order Items */}
                <div className="border-t border-stone-100 pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wide flex items-center gap-1.5">
                      <Package className="w-3.5 h-3.5" /> Sản phẩm trong đơn ({totalItems})
                    </h3>
                    <button
                      onClick={() => setItemForm(getDefaultItemForm('custom_new_design'))}
                      className="text-xs text-amber-700 font-medium hover:text-amber-800 flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Thêm sản phẩm
                    </button>
                  </div>

                  {orderItems.length > 0 ? (
                    <div className="space-y-2">
                      {orderItems.map((item, idx) => (
                        <div key={item.id} className="bg-stone-50 rounded-lg p-3">
                          {editingItemId === item.id ? (
                            <OrderItemForm
                              form={editItemForm}
                              setForm={setEditItemForm}
                              onFtChange={(ft) => handleFulfillmentTypeChange(editItemForm, ft, setEditItemForm)}
                              onSave={handleSaveEditItem}
                              onCancel={cancelEditItem}
                              saving={saving}
                              isEdit
                            />
                          ) : (
                            <>
                              <div className="flex items-start justify-between mb-1">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs text-stone-400 font-mono">#{idx + 1}</span>
                                    <p className="text-sm font-medium text-stone-800">{item.item_name}</p>
                                  </div>
                                  <div className="flex flex-wrap gap-1.5 mb-1">
                                    <span className={`px-1.5 py-0.5 rounded text-xs font-medium border ${fulfillmentColors[item.fulfillment_type] ?? 'bg-stone-50 text-stone-600 border-stone-200'}`}>
                                      {fulfillmentLabels[item.fulfillment_type] ?? item.fulfillment_type}
                                    </span>
                                    <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${itemStatusColors[item.status] ?? 'bg-stone-100 text-stone-600'}`}>
                                      {itemStatusLabels[item.status] ?? item.status}
                                    </span>
                                    {item.design_required && (
                                      <span className="px-1.5 py-0.5 rounded text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">Cần thiết kế</span>
                                    )}
                                    {item.production_required && (
                                      <span className="px-1.5 py-0.5 rounded text-xs font-medium bg-orange-50 text-orange-700 border border-orange-200">Cần sản xuất</span>
                                    )}
                                  </div>
                                  {item.item_description && <p className="text-xs text-stone-500 mb-1">{item.item_description}</p>}
                                </div>
                                <div className="flex gap-1 ml-2">
                                  <button onClick={() => startEditItem(item)} className="p-1 rounded hover:bg-stone-200 text-stone-400 hover:text-stone-600 transition-colors">
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                  <button onClick={() => handleDeleteItem(item.id)} className="p-1 rounded hover:bg-red-50 text-stone-400 hover:text-red-500 transition-colors">
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-stone-500">{Number(item.quantity)} x {formatCurrency(Number(item.unit_price))}</span>
                                <span className="text-stone-800 font-medium">{formatCurrency(Number(item.total_price))}</span>
                              </div>
                              {/* Requirements summary */}
                              {(item.custom_requirements || item.packaging_requirements || item.delivery_requirements) && (
                                <div className="mt-2 text-xs text-stone-500 space-y-0.5">
                                  {item.custom_requirements && <p>YC riêng: {item.custom_requirements}</p>}
                                  {item.packaging_requirements && <p>Đóng gói: {item.packaging_requirements}</p>}
                                  {item.delivery_requirements && <p>Giao hàng: {item.delivery_requirements}</p>}
                                </div>
                              )}
                              {item.note && <p className="text-xs text-stone-400 mt-1">{item.note}</p>}
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-stone-400 italic">Chưa có sản phẩm nào trong đơn</p>
                  )}

                  {/* Add Item Form */}
                  <div className="mt-3 border border-dashed border-stone-300 rounded-lg p-4">
                    <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-3">Thêm sản phẩm mới</p>
                    <OrderItemForm
                      form={itemForm}
                      setForm={setItemForm}
                      onFtChange={(ft) => handleFulfillmentTypeChange(itemForm, ft, setItemForm)}
                      onSave={handleAddItem}
                      onCancel={() => setItemForm(getDefaultItemForm('custom_new_design'))}
                      saving={addingItem}
                      isEdit={false}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Create Order Modal */}
      {showCreateModal && (
        <>
          <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setShowCreateModal(false)} />
          <div className="fixed inset-0 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-[440px] bg-white sm:rounded-xl shadow-2xl z-50 overflow-y-auto sm:max-h-[90vh]">
            <div className="border-b border-stone-100 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-stone-800">Tạo Đơn Hàng</h2>
              <button onClick={() => setShowCreateModal(false)} className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {createCustomerInfo ? (
                <div className="bg-stone-50 rounded-lg p-4 text-sm">
                  <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Khách hàng</p>
                  <p className="text-stone-800 font-medium">{createCustomerInfo.full_name}</p>
                  <p className="text-stone-500">{createCustomerInfo.phone ?? '—'} {createCustomerInfo.email ? `| ${createCustomerInfo.email}` : ''}</p>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1.5">ID Khách hàng</label>
                  <input
                    type="text"
                    value={createCustomerId}
                    onChange={e => setCreateCustomerId(e.target.value)}
                    placeholder="Dán ID khách hàng hoặc tạo từ trang Khách hàng"
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1.5">Ghi chú</label>
                <textarea
                  value={createNote}
                  onChange={e => setCreateNote(e.target.value)}
                  rows={2}
                  placeholder="Ghi chú đơn hàng..."
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 resize-none"
                />
              </div>
              <button
                onClick={handleCreateOrder}
                disabled={creating || !createCustomerId}
                className="w-full py-2.5 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                {creating ? 'Đang tạo...' : 'Tạo đơn hàng'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Reusable Order Item Form component
function OrderItemForm({
  form, setForm, onFtChange, onSave, onCancel, saving, isEdit,
}: {
  form: NewItemForm;
  setForm: (f: NewItemForm) => void;
  onFtChange: (ft: string) => void;
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
  isEdit: boolean;
}) {
  const lineTotal = (Number(form.quantity) || 1) * (Number(form.unit_price) || 0);

  return (
    <div className="space-y-2">
      <input
        type="text"
        value={form.item_name}
        onChange={e => setForm({ ...form, item_name: e.target.value })}
        placeholder="Tên sản phẩm/dịch vụ *"
        className="w-full px-3 py-1.5 rounded border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
      />
      <textarea
        value={form.item_description}
        onChange={e => setForm({ ...form, item_description: e.target.value })}
        placeholder="Mô tả chi tiết (tuỳ chọn)"
        rows={2}
        className="w-full px-3 py-1.5 rounded border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 resize-none"
      />
      <select
        value={form.fulfillment_type}
        onChange={e => onFtChange(e.target.value)}
        className="w-full px-3 py-1.5 rounded border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
      >
        <option value="ready_stock">Lấy từ kho (ready_stock)</option>
        <option value="remake_existing_design">Làm lại mẫu cũ (remake_existing_design)</option>
        <option value="custom_new_design">Thiết kế mới (custom_new_design)</option>
      </select>
      <div className="grid grid-cols-2 gap-2">
        <input
          type="number"
          value={form.quantity}
          onChange={e => setForm({ ...form, quantity: e.target.value })}
          placeholder="Số lượng"
          min="1"
          className="px-3 py-1.5 rounded border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
        />
        <input
          type="number"
          value={form.unit_price}
          onChange={e => setForm({ ...form, unit_price: e.target.value })}
          placeholder="Đơn giá"
          min="0"
          className="px-3 py-1.5 rounded border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
        />
      </div>
      {form.item_name && (
        <div className="text-xs text-stone-500 bg-stone-50 rounded p-2">
          Thành tiền: {formatCurrency(lineTotal)}
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        <label className="flex items-center gap-2 text-xs text-stone-600 cursor-pointer">
          <input
            type="checkbox"
            checked={form.design_required}
            onChange={e => setForm({ ...form, design_required: e.target.checked })}
            className="rounded border-stone-300 text-amber-600 focus:ring-amber-500"
          />
          Cần thiết kế
        </label>
        <label className="flex items-center gap-2 text-xs text-stone-600 cursor-pointer">
          <input
            type="checkbox"
            checked={form.production_required}
            onChange={e => setForm({ ...form, production_required: e.target.checked })}
            className="rounded border-stone-300 text-amber-600 focus:ring-amber-500"
          />
          Cần sản xuất
        </label>
      </div>
      <input
        type="text"
        value={form.custom_requirements}
        onChange={e => setForm({ ...form, custom_requirements: e.target.value })}
        placeholder="Yêu cầu riêng (tuỳ chọn)"
        className="w-full px-3 py-1.5 rounded border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
      />
      <input
        type="text"
        value={form.packaging_requirements}
        onChange={e => setForm({ ...form, packaging_requirements: e.target.value })}
        placeholder="Yêu cầu đóng gói (tuỳ chọn)"
        className="w-full px-3 py-1.5 rounded border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
      />
      <input
        type="text"
        value={form.delivery_requirements}
        onChange={e => setForm({ ...form, delivery_requirements: e.target.value })}
        placeholder="Yêu cầu giao hàng (tuỳ chọn)"
        className="w-full px-3 py-1.5 rounded border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
      />
      <input
        type="text"
        value={form.note}
        onChange={e => setForm({ ...form, note: e.target.value })}
        placeholder="Ghi chú (tuỳ chọn)"
        className="w-full px-3 py-1.5 rounded border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
      />
      <div className="flex gap-2 pt-1">
        <button
          onClick={onSave}
          disabled={saving || !form.item_name}
          className="flex-1 py-2 rounded bg-amber-700 text-white text-xs font-medium hover:bg-amber-800 disabled:opacity-60 transition-colors"
        >
          {saving ? 'Đang lưu...' : isEdit ? 'Lưu thay đổi' : 'Thêm sản phẩm'}
        </button>
        <button
          onClick={onCancel}
          className="flex-1 py-2 rounded border border-stone-200 text-stone-600 text-xs font-medium hover:bg-stone-50 transition-colors"
        >
          {isEdit ? 'Huỷ' : 'Xoá form'}
        </button>
      </div>
    </div>
  );
}
