import { useEffect, useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { fetchFinancialTransactions, fetchCashAccounts } from '../../services/finance.service';
import type { FinancialTransaction, CashAccount } from '../../types/database';

function formatCurrency(n: number) {
  return n.toLocaleString('vi-VN') + ' đ';
}

export default function FinancePage() {
  const [transactions, setTransactions] = useState<FinancialTransaction[]>([]);
  const [accounts, setAccounts] = useState<CashAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const [t, a] = await Promise.all([fetchFinancialTransactions(), fetchCashAccounts()]);
      setTransactions(t);
      setAccounts(a);
    } catch {
      setError('Không thể tải dữ liệu tài chính từ Supabase.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const totalBalance = accounts.reduce((sum, a) => sum + a.current_balance, 0);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Tài Chính</h1>
          <p className="text-stone-500 text-sm mt-1">Quản lý thu chi và tài khoản</p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-50 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition-colors">
            <Plus className="w-4 h-4" /> Ghi Thu/Chi
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">{error}</div>
      )}

      {/* Account Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="h-24 bg-white rounded-xl border border-stone-100 animate-pulse" />
          ))
        ) : (
          <>
            <div className="bg-amber-700 text-white rounded-xl p-5 col-span-full sm:col-span-1">
              <p className="text-amber-200 text-xs mb-1">Tổng số dư</p>
              <p className="text-2xl font-bold">{formatCurrency(totalBalance)}</p>
            </div>
            {accounts.map(acc => (
              <div key={acc.id} className="bg-white rounded-xl border border-stone-100 shadow-sm p-5">
                <p className="text-stone-500 text-xs mb-1 capitalize">{acc.account_type} — {acc.name}</p>
                <p className="text-xl font-bold text-stone-800">{formatCurrency(acc.current_balance)}</p>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Transactions */}
      <h2 className="text-lg font-semibold text-stone-700 mb-4">Giao Dịch Gần Đây</h2>
      <div className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 text-center">
            <div className="w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : transactions.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-stone-400 font-medium">Chưa có giao dịch nào</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100 text-left">
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Ngày</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Loại</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Mô Tả</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Số Tiền</th>
                <th className="px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">Trạng Thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {transactions.map(t => (
                <tr key={t.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-5 py-3.5 text-stone-500 text-xs">{t.transaction_date}</td>
                  <td className="px-5 py-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      t.transaction_type === 'income' ? 'bg-green-100 text-green-700' :
                      t.transaction_type === 'expense' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {t.transaction_type === 'income' ? 'Thu' : t.transaction_type === 'expense' ? 'Chi' : 'Chuyển khoản'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-stone-600 truncate max-w-xs">{t.description ?? '—'}</td>
                  <td className={`px-5 py-3.5 font-semibold ${t.transaction_type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                    {t.transaction_type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="px-2 py-0.5 rounded-full text-xs bg-stone-100 text-stone-600">{t.status}</span>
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
