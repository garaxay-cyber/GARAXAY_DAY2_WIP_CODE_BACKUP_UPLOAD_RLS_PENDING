import { useEffect, useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { fetchInventoryItems } from '../../services/inventory.service';
import type { InventoryItem } from '../../types/database';

const typeLabels: Record<string, string> = {
  raw_material: 'Nguyên liệu thô',
  finished_product: 'Thành phẩm',
  tool: 'Dụng cụ',
  packaging: 'Bao bì',
  semi_finished: 'Bán thành phẩm',
};

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setItems(await fetchInventoryItems());
    } catch {
      setError('Không thể tải dữ liệu kho từ Supabase.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Kho</h1>
          <p className="text-stone-500 text-sm mt-1">Quản lý tồn kho và vật tư</p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-50 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors">
            <Plus className="w-4 h-4" /> Thêm Mặt Hàng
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
        ) : items.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-stone-400 font-medium">Kho đang trống</p>
            <p className="text-stone-400 text-sm mt-1">Thêm mặt hàng để bắt đầu quản lý kho</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100 text-left">
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Tên</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Loại</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Đơn Vị</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Tồn Kho</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Đơn Giá</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-stone-700">{item.name}</td>
                  <td className="px-5 py-3.5 text-stone-500 text-xs">{typeLabels[item.item_type ?? ''] ?? item.item_type ?? '—'}</td>
                  <td className="px-5 py-3.5 text-stone-500">{item.unit ?? '—'}</td>
                  <td className="px-5 py-3.5 font-semibold text-stone-800">{item.current_quantity}</td>
                  <td className="px-5 py-3.5 text-stone-600">
                    {item.current_unit_cost > 0 ? item.current_unit_cost.toLocaleString('vi-VN') + ' đ' : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
