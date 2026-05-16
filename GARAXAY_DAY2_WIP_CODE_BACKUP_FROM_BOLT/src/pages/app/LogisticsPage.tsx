import { useEffect, useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { LogisticsTask } from '../../types/database';

const statusLabels: Record<string, string> = {
  planned: 'Kế hoạch',
  assigned: 'Đã giao',
  in_transit: 'Đang giao',
  delivered: 'Đã giao hàng',
  failed: 'Thất bại',
};

const typeLabels: Record<string, string> = {
  customer_delivery: 'Giao khách',
  supplier_pickup: 'Lấy từ NCC',
  purchase_delivery: 'Nhận hàng mua',
  interwarehouse_transfer: 'Chuyển kho',
  outsourcing_dropoff: 'Giao gia công',
  outsourcing_pickup: 'Lấy gia công',
};

export default function LogisticsPage() {
  const [tasks, setTasks] = useState<LogisticsTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('logistics_tasks').select('*').order('created_at', { ascending: false });
      setTasks(data ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Vận Chuyển</h1>
          <p className="text-stone-500 text-sm mt-1">Phân công và theo dõi các chuyến giao nhận</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => window.location.reload()} className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-50 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors">
            <Plus className="w-4 h-4" /> Tạo Chuyến
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 text-center">
            <div className="w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : tasks.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-stone-400 font-medium">Chưa có chuyến vận chuyển</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100 text-left">
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Loại</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Trạng Thái</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Ghi Chú Giao</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Ngày Tạo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {tasks.map(t => (
                <tr key={t.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-stone-700">{typeLabels[t.task_type] ?? t.task_type}</td>
                  <td className="px-5 py-3.5">
                    <span className="px-2 py-0.5 rounded-full text-xs bg-stone-100 text-stone-600">
                      {statusLabels[t.status] ?? t.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-stone-500 text-xs truncate max-w-xs">{t.delivery_note ?? '—'}</td>
                  <td className="px-5 py-3.5 text-stone-400 text-xs">{new Date(t.created_at).toLocaleDateString('vi-VN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
