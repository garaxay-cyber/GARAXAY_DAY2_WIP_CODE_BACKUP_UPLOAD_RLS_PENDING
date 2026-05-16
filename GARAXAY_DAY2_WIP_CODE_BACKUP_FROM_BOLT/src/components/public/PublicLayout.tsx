import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sprout } from 'lucide-react';

const navLinks = [
  { to: '/gallery', label: 'Gallery' },
  { to: '/catalogue', label: 'Catalogue' },
  { to: '/custom-order', label: 'Đặt Tranh' },
  { to: '/contact', label: 'Liên Hệ' },
];

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-[#0c0a09] text-stone-100">
      {/* Navbar */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isHome ? 'bg-transparent' : 'bg-[#0c0a09]/95 backdrop-blur-md border-b border-stone-800/50'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-bold text-xl tracking-[0.15em] text-[#c9a96e]">
            <Sprout className="w-6 h-6" />
            GARAXAY
          </Link>
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors duration-200 ${
                  location.pathname === link.to
                    ? 'text-[#c9a96e]'
                    : 'text-stone-400 hover:text-stone-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/login"
              className="ml-4 px-5 py-2 rounded-full border border-[#c9a96e]/40 text-[#c9a96e] text-sm hover:bg-[#c9a96e]/10 transition-colors"
            >
              Nội Bộ
            </Link>
          </nav>
          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-stone-400 hover:text-stone-100"
            onClick={() => setMenuOpen(v => !v)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-[#0c0a09] border-t border-stone-800 px-6 pb-6 pt-4 flex flex-col gap-4 text-sm tracking-wide">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`py-1 transition-colors ${
                  location.pathname === link.to ? 'text-[#c9a96e]' : 'text-stone-400'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-2 self-start px-5 py-2 rounded-full border border-[#c9a96e]/40 text-[#c9a96e] text-sm"
            >
              Nội Bộ
            </Link>
          </div>
        )}
      </header>

      <main className="pt-20">{children}</main>

      {/* Footer */}
      <footer className="bg-[#0c0a09] border-t border-stone-800/50 mt-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2.5 font-bold text-lg tracking-[0.15em] text-[#c9a96e] mb-4">
              <Sprout className="w-5 h-5" />
              GARAXAY
            </div>
            <p className="text-sm leading-relaxed text-stone-500">
              Tranh gạo rang xay thủ công cá nhân hóa.<br />
              Nơi ký ức được khắc họa bằng hạt gạo.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-stone-300 mb-4 text-sm tracking-wide">Khám phá</h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-stone-500 hover:text-[#c9a96e] transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-stone-300 mb-4 text-sm tracking-wide">Liên hệ</h4>
            <p className="text-sm text-stone-500">TP. Hồ Chí Minh, Việt Nam</p>
            <p className="text-sm text-stone-500 mt-1">garaxay@example.com</p>
            <p className="text-sm text-stone-500 mt-1">0901 234 567</p>
          </div>
        </div>
        <div className="border-t border-stone-800/50 text-center text-xs text-stone-600 py-6">
          © {new Date().getFullYear()} GARAXAY. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
