import { useEffect, useState } from 'react';
import { Hammer, MapPin, RefreshCw } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { Workshop, WorkTemplate } from '../../types/database';

export default function WorkshopPage() {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [templates, setTemplates] = useState<WorkTemplate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const [w, t] = await Promise.all([
        supabase.from('workshops').select('*').order('created_at'),
        supabase.from('work_templates').select('*').order('name'),
      ]);
      setWorkshops(w.data ?? []);
      setTemplates(t.data ?? []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Xưởng</h1>
          <p className="text-stone-500 text-sm mt-1">Quản lý xưởng sản xuất và quy trình làm việc</p>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-50 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-stone-400 text-sm mt-3">Đang tải...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Workshops */}
          <section>
            <h2 className="text-lg font-semibold text-stone-700 mb-4">Danh Sách Xưởng</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {workshops.map(w => (
                <div key={w.id} className="bg-white rounded-xl border border-stone-100 shadow-sm p-5">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center mb-3">
                    <Hammer className="w-5 h-5 text-amber-700" />
                  </div>
                  <h3 className="font-semibold text-stone-800">{w.name}</h3>
                  {w.address && (
                    <p className="text-sm text-stone-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5" />{w.address}
                    </p>
                  )}
                </div>
              ))}
              {workshops.length === 0 && (
                <p className="text-stone-400 text-sm col-span-full">Chưa có xưởng nào.</p>
              )}
            </div>
          </section>

          {/* Work Templates */}
          <section>
            <h2 className="text-lg font-semibold text-stone-700 mb-4">Quy Trình Mẫu</h2>
            <div className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden">
              {templates.length === 0 ? (
                <p className="text-stone-400 text-sm p-6">Chưa có quy trình mẫu.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-stone-50 border-b border-stone-100 text-left">
                      <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Tên Quy Trình</th>
                      <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Mô Tả</th>
                      <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Thời Gian Chuẩn</th>
                      <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Song Song</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-50">
                    {templates.map(t => (
                      <tr key={t.id} className="hover:bg-stone-50 transition-colors">
                        <td className="px-5 py-3.5 font-medium text-stone-700">{t.name}</td>
                        <td className="px-5 py-3.5 text-stone-500 max-w-xs truncate">{t.description ?? '—'}</td>
                        <td className="px-5 py-3.5 text-stone-600">
                          {t.standard_duration_minutes > 0 ? `${t.standard_duration_minutes} phút` : '—'}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`px-2 py-0.5 rounded-full text-xs ${t.allow_parallel ? 'bg-green-100 text-green-700' : 'bg-stone-100 text-stone-500'}`}>
                            {t.allow_parallel ? 'Có' : 'Không'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
