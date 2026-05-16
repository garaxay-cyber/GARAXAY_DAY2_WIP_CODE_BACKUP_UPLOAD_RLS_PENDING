import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Sprout, Eye, EyeOff, KeyRound } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const { session, signIn, loading, workshopCodeVerified } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [workshopCode, setWorkshopCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!loading && session && workshopCodeVerified) {
    return <Navigate to="/app/dashboard" replace />;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const { error: err } = await signIn(email, password, workshopCode);
    setSubmitting(false);
    if (err) setError(err);
  }

  return (
    <div className="min-h-screen bg-[#0c0a09] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-[#c9a96e] font-bold text-2xl tracking-wide">
            <Sprout className="w-7 h-7" />
            GARAXAY
          </Link>
          <p className="text-stone-500 text-sm mt-2">Cổng nội bộ xưởng — Chỉ dành cho xưởng trưởng</p>
        </div>

        <div className="bg-[#1c1917] rounded-2xl border border-stone-800 p-8">
          <h1 className="text-xl font-bold text-stone-100 mb-6">Đăng Nhập</h1>

          {error && (
            <div className="mb-5 px-4 py-3 bg-red-950/50 border border-red-900/50 rounded-lg text-sm text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-400 mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="email@garaxay.com"
                className="w-full px-4 py-2.5 rounded-lg border border-stone-700 bg-[#0c0a09] text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a96e]/50 focus:border-[#c9a96e]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-400 mb-1.5">Mật khẩu</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-700 bg-[#0c0a09] text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a96e]/50 focus:border-[#c9a96e] pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-400 mb-1.5">Mã xưởng trưởng</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={workshopCode}
                  onChange={e => setWorkshopCode(e.target.value)}
                  placeholder="Nhập mã xưởng trưởng"
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-700 bg-[#0c0a09] text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a96e]/50 focus:border-[#c9a96e] pr-10"
                />
                <KeyRound className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-600" />
              </div>
              <p className="text-stone-600 text-xs mt-1.5">Liên hệ quản lý nếu bạn chưa có mã truy cập.</p>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-[#c9a96e] text-[#0c0a09] font-semibold hover:bg-[#b8944f] transition-colors disabled:opacity-60 mt-2"
            >
              {submitting ? 'Đang xác thực...' : 'Đăng Nhập'}
            </button>
          </form>
        </div>

        <p className="text-center mt-5 text-sm text-stone-600">
          Chưa có tài khoản?{' '}
          <Link to="/register" className="text-[#c9a96e] hover:underline">Đăng ký</Link>
        </p>

        <p className="text-center mt-3 text-sm text-stone-600">
          <Link to="/" className="text-stone-500 hover:text-[#c9a96e] transition-colors">← Quay về trang chủ</Link>
        </p>
      </div>
    </div>
  );
}
