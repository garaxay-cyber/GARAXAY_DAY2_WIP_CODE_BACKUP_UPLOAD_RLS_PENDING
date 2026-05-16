import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, CircleUser as UserCircle, ShoppingCart, Hammer, CheckSquare, Package, Truck, DollarSign, BarChart2, Settings, Sprout, LogOut, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const navItems = [
  { to: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/leads', label: 'Leads', icon: Users },
  { to: '/app/customers', label: 'Khách Hàng', icon: UserCircle },
  { to: '/app/orders', label: 'Đơn Hàng', icon: ShoppingCart },
  { to: '/app/workshop', label: 'Xưởng', icon: Hammer },
  { to: '/app/tasks', label: 'Công Việc', icon: CheckSquare },
  { to: '/app/inventory', label: 'Kho', icon: Package },
  { to: '/app/logistics', label: 'Vận Chuyển', icon: Truck },
  { to: '/app/finance', label: 'Tài Chính', icon: DollarSign },
  { to: '/app/reports', label: 'Báo Cáo', icon: BarChart2 },
  { to: '/app/settings', label: 'Cài Đặt', icon: Settings },
];

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  const location = useLocation();
  const { profile, signOut } = useAuth();

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-stone-900 text-stone-100 flex flex-col z-40
          transform transition-transform duration-200
          ${open ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-stone-700">
          <Link to="/app/dashboard" className="flex items-center gap-2 font-bold text-amber-400 text-lg">
            <Sprout className="w-5 h-5" />
            GARAXAY ERP
          </Link>
          <button className="lg:hidden text-stone-400" onClick={onClose}>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User info */}
        <div className="px-5 py-4 border-b border-stone-700">
          <p className="text-sm font-medium text-stone-100 truncate">{profile?.full_name ?? 'Người dùng'}</p>
          <p className="text-xs text-stone-400 mt-0.5 capitalize">{profile?.role ?? 'viewer'}</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-3">
          {navItems.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-0.5 transition-colors
                  ${active
                    ? 'bg-amber-600 text-white'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-stone-100'
                  }
                `}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Sign out */}
        <div className="px-3 py-4 border-t border-stone-700">
          <button
            onClick={() => signOut()}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-stone-400 hover:bg-stone-800 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Đăng Xuất
          </button>
        </div>
      </aside>
    </>
  );
}
