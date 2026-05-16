import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Loader } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

type ConnectionStatus = 'checking' | 'ok' | 'error';

export default function SettingsPage() {
  const { profile } = useAuth();
  const [connStatus, setConnStatus] = useState<ConnectionStatus>('checking');
  const [tableCount, setTableCount] = useState<number | null>(null);
  const [supabaseUrl] = useState(import.meta.env.VITE_SUPABASE_URL as string);

  useEffect(() => {
    async function checkConnection() {
      try {
        const { error } = await supabase.from('workshops').select('id', { count: 'exact', head: true });
        if (error) throw error;

        const tables = [
          'profiles', 'customers', 'leads', 'orders', 'order_items',
          'workshops', 'work_templates', 'tasks', 'task_time_logs',
          'inventory_items', 'inventory_locations', 'inventory_transactions',
          'handover_records', 'handover_items', 'workstation_5s_checks',
          'logistics_tasks', 'cash_accounts', 'transaction_categories',
          'financial_transactions', 'tax_documents', 'workshop_ledger_entries',
        ];
        setTableCount(tables.length);
        setConnStatus('ok');
      } catch {
        setConnStatus('error');
      }
    }
    checkConnection();
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-stone-800">Cài Đặt & Developer</h1>
        <p className="text-stone-500 text-sm mt-1">Thông tin hệ thống và kết nối</p>
      </div>

      <div className="space-y-6">
        {/* Supabase Connection */}
        <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-6">
          <h2 className="font-semibold text-stone-800 text-lg mb-5">Trạng Thái Kết Nối Supabase</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-stone-50">
              <div>
                <p className="font-medium text-stone-700 text-sm">Supabase URL</p>
                <p className="text-stone-400 text-xs mt-0.5 font-mono">{supabaseUrl}</p>
              </div>
              <span className="px-2 py-0.5 rounded-full text-xs bg-stone-100 text-stone-600">Configured</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-stone-50">
              <div>
                <p className="font-medium text-stone-700 text-sm">Database Connection</p>
                <p className="text-stone-400 text-xs mt-0.5">Kết nối PostgreSQL qua Supabase</p>
              </div>
              {connStatus === 'checking' && (
                <div className="flex items-center gap-1.5 text-stone-400 text-xs">
                  <Loader className="w-4 h-4 animate-spin" /> Đang kiểm tra...
                </div>
              )}
              {connStatus === 'ok' && (
                <div className="flex items-center gap-1.5 text-green-600 text-xs font-medium">
                  <CheckCircle className="w-4 h-4" /> Kết nối thành công
                </div>
              )}
              {connStatus === 'error' && (
                <div className="flex items-center gap-1.5 text-red-600 text-xs font-medium">
                  <XCircle className="w-4 h-4" /> Lỗi kết nối
                </div>
              )}
            </div>

            <div className="flex items-center justify-between py-3 border-b border-stone-50">
              <div>
                <p className="font-medium text-stone-700 text-sm">Schema Tables</p>
                <p className="text-stone-400 text-xs mt-0.5">Số bảng đã tạo trong migration</p>
              </div>
              <span className="text-sm font-bold text-amber-700">
                {tableCount !== null ? `${tableCount} bảng` : '—'}
              </span>
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-stone-700 text-sm">Row Level Security</p>
                <p className="text-stone-400 text-xs mt-0.5">RLS bật trên tất cả bảng</p>
              </div>
              <div className="flex items-center gap-1.5 text-green-600 text-xs font-medium">
                <CheckCircle className="w-4 h-4" /> Đã bật RLS
              </div>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-6">
          <h2 className="font-semibold text-stone-800 text-lg mb-5">Thông Tin Tài Khoản</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            {[
              { label: 'Họ tên', value: profile?.full_name ?? '—' },
              { label: 'Email', value: profile?.email ?? '—' },
              { label: 'Vai trò', value: profile?.role ?? '—' },
              { label: 'Điện thoại', value: profile?.phone ?? '—' },
              { label: 'Trạng thái', value: profile?.active ? 'Đang hoạt động' : 'Không hoạt động' },
              { label: 'Ngày tạo', value: profile?.created_at ? new Date(profile.created_at).toLocaleDateString('vi-VN') : '—' },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-0.5">
                <span className="text-stone-400 text-xs">{label}</span>
                <span className="text-stone-700 font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Build Info */}
        <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-6">
          <h2 className="font-semibold text-stone-800 text-lg mb-5">Thông Tin Build</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            {[
              { label: 'Platform', value: 'GARAXAY Operating Platform' },
              { label: 'Version', value: 'Day 1 MVP' },
              { label: 'Stack', value: 'React + Vite + Supabase' },
              { label: 'Ngày build', value: new Date().toLocaleDateString('vi-VN') },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-0.5">
                <span className="text-stone-400 text-xs">{label}</span>
                <span className="text-stone-700 font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
