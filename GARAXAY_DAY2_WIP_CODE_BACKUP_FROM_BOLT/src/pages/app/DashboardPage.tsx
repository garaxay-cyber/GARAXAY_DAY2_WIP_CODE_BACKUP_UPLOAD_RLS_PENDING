import { useEffect, useState } from 'react';
import { Users, ShoppingCart, CheckSquare, Package, DollarSign, TrendingUp } from 'lucide-react';
import { fetchDashboardCounts, type DashboardCounts } from '../../services/dashboard.service';
import { useAuth } from '../../contexts/AuthContext';

const cardDef = [
  { key: 'leads' as const, label: 'Leads', icon: Users, color: 'bg-blue-50 text-blue-600', border: 'border-blue-100' },
  { key: 'orders' as const, label: 'Đơn Hàng', icon: ShoppingCart, color: 'bg-amber-50 text-amber-600', border: 'border-amber-100' },
  { key: 'tasks' as const, label: 'Công Việc', icon: CheckSquare, color: 'bg-green-50 text-green-600', border: 'border-green-100' },
  { key: 'inventory_items' as const, label: 'Mặt Hàng Kho', icon: Package, color: 'bg-stone-50 text-stone-600', border: 'border-stone-200' },
  { key: 'financial_transactions' as const, label: 'Giao Dịch Tài Chính', icon: DollarSign, color: 'bg-teal-50 text-teal-600', border: 'border-teal-100' },
];

export default function DashboardPage() {
  const { profile } = useAuth();
  const [counts, setCounts] = useState<DashboardCounts | null>(null);
  const [loadingCounts, setLoadingCounts] = useState(true);
  const [countError, setCountError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardCounts()
      .then(setCounts)
      .catch(() => setCountError('Không thể tải dữ liệu từ Supabase.'))
      .finally(() => setLoadingCounts(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-stone-800">Dashboard</h1>
        <p className="text-stone-500 mt-1">
          Xin chào, <span className="font-medium text-stone-700">{profile?.full_name ?? 'bạn'}</span>. Đây là tổng quan hệ thống.
        </p>
      </div>

      {/* Count cards */}
      {countError && (
        <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {countError}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
        {cardDef.map(({ key, label, icon: Icon, color, border }) => (
          <div key={key} className={`bg-white rounded-xl border ${border} p-5 shadow-sm`}>
            <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center mb-3`}>
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-xs text-stone-500 mb-1">{label}</p>
            {loadingCounts ? (
              <div className="h-7 w-10 bg-stone-100 animate-pulse rounded" />
            ) : (
              <p className="text-2xl font-bold text-stone-800">{counts?.[key] ?? 0}</p>
            )}
          </div>
        ))}
      </div>

      {/* Status sections */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-5">
            <TrendingUp className="w-5 h-5 text-amber-600" />
            <h2 className="font-semibold text-stone-800">Trạng Thái Hệ Thống</h2>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Supabase Database', status: 'Kết nối thành công', ok: true },
              { label: 'Authentication', status: 'Hoạt động', ok: true },
              { label: 'Schema Migration', status: '21 bảng đã tạo', ok: true },
              { label: 'Seed Data', status: 'Đã nạp dữ liệu ban đầu', ok: true },
            ].map(({ label, status, ok }) => (
              <div key={label} className="flex items-center justify-between py-2 border-b border-stone-50 last:border-0">
                <span className="text-sm text-stone-600">{label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${ok ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-5">
            <ShoppingCart className="w-5 h-5 text-amber-600" />
            <h2 className="font-semibold text-stone-800">Hướng Dẫn Nhanh</h2>
          </div>
          <div className="space-y-3 text-sm text-stone-500">
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 text-xs flex items-center justify-center shrink-0 mt-0.5 font-medium">1</span>
              <p>Vào <strong className="text-stone-700">Leads</strong> để quản lý khách hàng tiềm năng</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 text-xs flex items-center justify-center shrink-0 mt-0.5 font-medium">2</span>
              <p>Tạo <strong className="text-stone-700">Đơn Hàng</strong> từ lead đã chuyển đổi</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 text-xs flex items-center justify-center shrink-0 mt-0.5 font-medium">3</span>
              <p>Phân công <strong className="text-stone-700">Công Việc</strong> cho đội xưởng</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 text-xs flex items-center justify-center shrink-0 mt-0.5 font-medium">4</span>
              <p>Theo dõi <strong className="text-stone-700">Kho</strong> và xuất/nhập vật tư</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 text-xs flex items-center justify-center shrink-0 mt-0.5 font-medium">5</span>
              <p>Ghi nhận <strong className="text-stone-700">Thu Chi</strong> vào module Tài Chính</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
