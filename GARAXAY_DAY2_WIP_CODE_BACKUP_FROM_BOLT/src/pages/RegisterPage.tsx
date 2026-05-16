import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Sprout, Eye, EyeOff, KeyRound, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

export default function RegisterPage() {
  const { session, workshopCodeVerified } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [workshopCode, setWorkshopCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  if (session && workshopCodeVerified) {
    return <Navigate to="/app/dashboard" replace />;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    if (workshopCode !== '2402') {
      setSubmitting(false);
      setError('Mã xưởng trưởng không đúng. Vui lòng liên hệ quản lý để lấy mã.');
      return;
    }

    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });

    if (signUpError) {
      setSubmitting(false);
      setError(signUpError.message.includes('already registered')
        ? 'Email đã được đăng ký. Vui lòng đăng nhập.'
        : signUpError.message);
      return;
    }

    setSubmitting(false);
    setSuccess(true);
  }

  return (
    <div className="min-h-screen bg-[#0c0a09] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-[#c9a96e] font-bold text-2xl tracking-wide">
            <Sprout className="w-7 h-7" />
            GARAXAY
          </Link>
          <p className="text-stone-500 text-sm mt-2">Tạo tài khoản nội bộ</p>
        </div>

        <div className="bg-[#1c1917] rounded-2xl border border-stone-800 p-8">
          {success ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-full bg-[#c9a96e]/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-7 h-7 text-[#c9a96e]" />
              </div>
              <h2 className="text-xl font-bold text-stone-100 mb-2">Đăng ký thành công!</h2>
              <p className="text-stone-400 text-sm mb-2">Tài khoản đã được tạo với quyền truy cập cơ bản.</p>
              <p className="text-stone-500 text-xs mb-6">Vui lòng chờ quản lý phân quyền nếu cần truy cập thêm. Đăng nhập để bắt đầu.</p>
              <Link
                to="/login"
                className="inline-block w-full py-3 rounded-xl bg-[#c9a96e] text-[#0c0a09] font-semibold hover:bg-[#b8944f] transition-colors text-center"
              >
                Đi đến Đăng Nhập
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-xl font-bold text-stone-100 mb-6">Đăng Ký Tài Khoản</h1>

              {error && (
                <div className="mb-5 px-4 py-3 bg-red-950/50 border border-red-900/50 rounded-lg text-sm text-red-400">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-stone-400 mb-1.5">Họ và tên</label>
                  <input
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-700 bg-[#0c0a09] text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a96e]/50 focus:border-[#c9a96e]"
                  />
                </div>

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
                      minLength={6}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Tối thiểu 6 ký tự"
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

                <div className="px-4 py-3 bg-stone-800/50 border border-stone-700/50 rounded-lg">
                  <p className="text-xs text-stone-500">Tài khoản mới sẽ được tạo với quyền <span className="text-stone-300 font-medium">pending</span> (chờ duyệt). Quản lý sẽ phân quyền sau khi xác nhận.</p>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-[#c9a96e] text-[#0c0a09] font-semibold hover:bg-[#b8944f] transition-colors disabled:opacity-60 mt-2"
                >
                  {submitting ? 'Đang tạo tài khoản...' : 'Đăng Ký'}
                </button>
              </form>

              <p className="text-center mt-5 text-sm text-stone-600">
                Đã có tài khoản?{' '}
                <Link to="/login" className="text-[#c9a96e] hover:underline">Đăng nhập</Link>
              </p>
            </>
          )}
        </div>

        <p className="text-center mt-6 text-sm text-stone-600">
          <Link to="/" className="text-stone-500 hover:text-[#c9a96e] transition-colors">← Quay về trang chủ</Link>
        </p>
      </div>
    </div>
  );
}
