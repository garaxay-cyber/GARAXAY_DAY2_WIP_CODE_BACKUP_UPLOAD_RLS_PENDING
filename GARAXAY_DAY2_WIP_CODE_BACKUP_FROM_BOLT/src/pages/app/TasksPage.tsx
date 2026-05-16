import { useEffect, useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { fetchTasks } from '../../services/tasks.service';
import type { Task } from '../../types/database';

const statusColors: Record<string, string> = {
  planned: 'bg-stone-100 text-stone-600',
  in_progress: 'bg-amber-100 text-amber-700',
  paused: 'bg-yellow-100 text-yellow-700',
  done: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const statusLabels: Record<string, string> = {
  planned: 'Kế hoạch',
  in_progress: 'Đang làm',
  paused: 'Tạm dừng',
  done: 'Hoàn thành',
  cancelled: 'Huỷ',
};

const priorityColors: Record<string, string> = {
  low: 'text-stone-400',
  normal: 'text-blue-500',
  high: 'text-amber-600',
  urgent: 'text-red-600',
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setTasks(await fetchTasks());
    } catch {
      setError('Không thể tải dữ liệu công việc từ Supabase.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Công Việc</h1>
          <p className="text-stone-500 text-sm mt-1">Theo dõi tiến độ công việc xưởng</p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-50 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors">
            <Plus className="w-4 h-4" /> Thêm Công Việc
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
        ) : tasks.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-stone-400 font-medium">Chưa có công việc nào</p>
            <p className="text-stone-400 text-sm mt-1">Công việc sẽ được tạo từ đơn hàng</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100 text-left">
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Tiêu Đề</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Trạng Thái</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Ưu Tiên</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Deadline</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Ngày Tạo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {tasks.map(task => (
                <tr key={task.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-stone-700">{task.title}</td>
                  <td className="px-5 py-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[task.status] ?? 'bg-stone-100 text-stone-600'}`}>
                      {statusLabels[task.status] ?? task.status}
                    </span>
                  </td>
                  <td className={`px-5 py-3.5 text-xs font-semibold capitalize ${priorityColors[task.priority] ?? ''}`}>
                    {task.priority}
                  </td>
                  <td className="px-5 py-3.5 text-stone-500 text-xs">
                    {task.due_at ? new Date(task.due_at).toLocaleDateString('vi-VN') : '—'}
                  </td>
                  <td className="px-5 py-3.5 text-stone-400 text-xs">{new Date(task.created_at).toLocaleDateString('vi-VN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
