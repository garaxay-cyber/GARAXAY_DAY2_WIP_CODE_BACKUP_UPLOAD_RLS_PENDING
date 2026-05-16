import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, CheckCircle, AlertCircle, Loader, ArrowLeft } from 'lucide-react';
import { submitPublicLead, type PublicLeadInput } from '../../services/public-leads.service';

export default function ContactPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; leadId?: string; msg: string } | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    try {
      const input: PublicLeadInput = {
        full_name: form.name,
        phone: form.phone,
        source_channel: 'contact_form',
        need_summary: form.message || 'Yêu cầu tư vấn',
      };
      const lead = await submitPublicLead(input);
      setResult({ ok: true, leadId: lead.id, msg: 'GARAXAY đã ghi nhận yêu cầu tư vấn của bạn. Xưởng sẽ liên hệ trong thời gian sớm nhất.' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Lỗi không xác định. Vui lòng thử lại.';
      setResult({ ok: false, msg });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[#0c0a09] min-h-screen text-stone-100">
      {/* Header */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-stone-500 hover:text-stone-300 text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </button>
          <div className="text-center">
          <span className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase font-medium">Liên Hệ</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6">Hãy để chúng tôi<br />lắng nghe bạn</h1>
          <p className="text-stone-400 text-lg leading-relaxed max-w-xl mx-auto">
            Dù bạn muốn tư vấn, đặt tranh, hay chỉ trò chuyện về nghệ thuật — chúng tôi luôn sẵn lòng.
          </p>
          </div>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#1c1917] rounded-2xl border border-stone-800 p-6">
              <h2 className="font-semibold text-stone-100 text-lg mb-5">Thông tin liên hệ</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#c9a96e]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#c9a96e]" />
                  </div>
                  <div>
                    <p className="font-medium text-stone-200">Xưởng GARAXAY</p>
                    <p className="text-stone-500 text-sm mt-0.5">TP. Hồ Chí Minh, Việt Nam</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#c9a96e]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#c9a96e]" />
                  </div>
                  <div>
                    <p className="font-medium text-stone-200">Điện thoại</p>
                    <p className="text-stone-500 text-sm mt-0.5">0901 234 567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#c9a96e]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#c9a96e]" />
                  </div>
                  <div>
                    <p className="font-medium text-stone-200">Email</p>
                    <p className="text-stone-500 text-sm mt-0.5">garaxay@example.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1c1917] rounded-2xl border border-stone-800 p-6">
              <h3 className="font-semibold text-stone-200 mb-3">Giờ làm việc</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-stone-400"><span>Thứ 2 — Thứ 6</span><span className="text-stone-300">8:00 — 18:00</span></div>
                <div className="flex justify-between text-stone-400"><span>Thứ 7</span><span className="text-stone-300">8:00 — 16:00</span></div>
                <div className="flex justify-between text-stone-400"><span>Chủ nhật</span><span className="text-stone-500">Nghỉ</span></div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-[#1c1917] rounded-2xl border border-stone-800 p-8">
              {result?.ok ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-14 h-14 text-[#c9a96e] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-stone-100 mb-2">Đã gửi thành công!</h3>
                  <p className="text-stone-400 mb-2">{result.msg}</p>
                  {result.leadId && (
                    <p className="text-stone-500 text-sm font-mono mb-6">Mã lead: {result.leadId.slice(0, 8)}...</p>
                  )}
                  <button
                    onClick={() => { setResult(null); setForm({ name: '', phone: '', message: '' }); }}
                    className="px-6 py-2.5 rounded-full border border-[#c9a96e]/30 text-[#c9a96e] text-sm font-medium hover:bg-[#c9a96e]/10 transition-colors"
                  >
                    Gửi yêu cầu khác
                  </button>
                  <Link
                    to="/"
                    className="px-6 py-2.5 rounded-full border border-stone-700 text-stone-400 text-sm font-medium hover:text-stone-200 transition-colors"
                  >
                    Trang chủ
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-bold text-stone-100 text-xl mb-4">Gửi yêu cầu tư vấn</h2>

                  {result && !result.ok && (
                    <div className="flex items-start gap-3 px-4 py-3 bg-red-950/50 border border-red-900/50 rounded-lg text-sm text-red-400">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{result.msg}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-stone-400 mb-2">Họ và tên *</label>
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Nguyễn Văn A"
                      className="w-full px-4 py-3 rounded-lg border border-stone-700 bg-[#0c0a09] text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a96e]/50 focus:border-[#c9a96e] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-400 mb-2">Số điện thoại *</label>
                    <input
                      required
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="0901 234 567"
                      className="w-full px-4 py-3 rounded-lg border border-stone-700 bg-[#0c0a09] text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a96e]/50 focus:border-[#c9a96e] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-400 mb-2">Nội dung</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Bạn cần tư vấn về..."
                      className="w-full px-4 py-3 rounded-lg border border-stone-700 bg-[#0c0a09] text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a96e]/50 focus:border-[#c9a96e] transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl bg-[#c9a96e] text-[#0c0a09] font-semibold hover:bg-[#b8944f] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <><Loader className="w-4 h-4 animate-spin" /> Đang gửi...</>
                    ) : (
                      'Gửi Yêu Cầu'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
