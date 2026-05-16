import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle, AlertCircle, Loader, ArrowLeft,
  Upload, X, Image as ImageIcon, Phone, Mail, MapPin, User, MessageCircle, Copy
} from 'lucide-react';
import { submitPublicLead, uploadLeadAttachment, type PublicLeadInput } from '../../services/public-leads.service';
import { createZaloMessage, openZaloChat, ZALO_CONSULTANT } from '../../lib/zalo';

type ImagePreview = {
  file: File;
  preview: string;
};

type FormState = {
  name: string;
  phone: string;
  email: string;
  address: string;
  subject: string;
  purpose: string;
  quantity: string;
  deadline: string;
  budget: string;
  note: string;
};

const initial: FormState = {
  name: '', phone: '', email: '', address: '',
  subject: '', purpose: '', quantity: '1',
  deadline: '', budget: '', note: '',
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const inputClass = 'w-full px-4 py-3 rounded-lg border border-stone-700 bg-[#0c0a09] text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a96e]/50 focus:border-[#c9a96e] transition-colors';
const labelClass = 'block text-sm font-medium text-stone-400 mb-2';
const sectionTitleClass = 'text-[#c9a96e] text-sm tracking-[0.2em] uppercase font-medium mb-4';

export default function CustomOrderPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FormState>(initial);
  const [images, setImages] = useState<ImagePreview[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    leadId?: string;
    msg: string;
    uploadErrors?: string[];
    zaloMessage?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    const newImages: ImagePreview[] = [];
    for (const file of Array.from(files)) {
      if (!ALLOWED_TYPES.includes(file.type)) continue;
      if (file.size > MAX_FILE_SIZE) continue;
      newImages.push({ file, preview: URL.createObjectURL(file) });
    }
    setImages(prev => [...prev, ...newImages].slice(0, 10));
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function removeImage(index: number) {
    setImages(prev => {
      const removed = prev[index];
      URL.revokeObjectURL(removed.preview);
      return prev.filter((_, i) => i !== index);
    });
  }

  async function handleZalo() {
    if (!result?.zaloMessage) return;
    const { copied: didCopy } = await openZaloChat(result.zaloMessage);
    setCopied(didCopy);
    setTimeout(() => setCopied(false), 3000);
  }

  async function handleCopyOnly() {
    if (!result?.zaloMessage) return;
    try {
      await navigator.clipboard.writeText(result.zaloMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    setTimeout(() => setCopied(false), 3000);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    try {
      const needParts: string[] = [];
      if (form.subject) needParts.push(`Chủ đề: ${form.subject}`);
      if (form.purpose) needParts.push(`Mục đích: ${form.purpose}`);
      if (form.quantity && form.quantity !== '1') needParts.push(`Số lượng: ${form.quantity}`);
      if (form.deadline) needParts.push(`Thời gian: ${form.deadline}`);
      if (form.budget) needParts.push(`Ngân sách: ${form.budget}`);
      if (form.note) needParts.push(`Lời nhắn: ${form.note}`);

      const input: PublicLeadInput = {
        full_name: form.name,
        phone: form.phone,
        email: form.email || undefined,
        address: form.address || undefined,
        source_channel: 'custom_order_form',
        need_summary: needParts.join(' | ') || 'Đặt tranh theo yêu cầu',
        product_type: form.subject || undefined,
        quantity: form.quantity ? parseInt(form.quantity) : undefined,
        budget: form.budget || undefined,
        deadline: form.deadline || undefined,
        purpose: form.purpose || undefined,
        note: form.note || undefined,
      };

      const lead = await submitPublicLead(input);

      // Upload images
      const uploadErrors: string[] = [];
      const attachmentUrls: { file_name: string; file_url: string | null }[] = [];
      if (images.length > 0 && lead.id) {
        for (const img of images) {
          const res = await uploadLeadAttachment(img.file, lead.id);
          if (res.error) {
            uploadErrors.push(`${img.file.name}: ${res.error}`);
          } else {
            attachmentUrls.push({ file_name: img.file.name, file_url: res.url });
          }
        }
      }

      // Create Zalo message
      const zaloMessage = createZaloMessage(
        lead,
        {
          id: '',
          full_name: form.name,
          phone: form.phone,
          email: form.email || null,
          address: form.address || null,
          customer_level: 'regular',
          note: null,
          created_at: lead.created_at,
        },
        attachmentUrls.map(a => ({ id: '', ...a })),
        false
      );

      setResult({
        ok: true,
        leadId: lead.id,
        msg: 'GARAXAY đã ghi nhận yêu cầu của bạn. Xưởng sẽ liên hệ tư vấn trong thời gian sớm nhất.',
        uploadErrors: uploadErrors.length > 0 ? uploadErrors : undefined,
        zaloMessage,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Lỗi không xác định. Vui lòng thử lại.';
      setResult({ ok: false, msg });
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setResult(null);
    setForm(initial);
    images.forEach(img => URL.revokeObjectURL(img.preview));
    setImages([]);
  }

  return (
    <div className="bg-[#0c0a09] min-h-screen text-stone-100">
      {/* Header */}
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-2xl mx-auto">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-stone-500 hover:text-stone-300 text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </button>
          <div className="text-center">
            <span className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase font-medium">Đặt Theo Yêu Cầu</span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-4 leading-tight">
              Tác phẩm của bạn,<br />
              <span className="text-[#c9a96e]">từ ý tưởng đến hiện thực</span>
            </h1>
            <p className="text-stone-400 text-base leading-relaxed max-w-lg mx-auto">
              Hãy chia sẻ ý tưởng của bạn, GARAXAY sẽ tư vấn và khắc họa nó bằng hạt gạo rang xay thủ công.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="pb-24 px-6">
        <div className="max-w-xl mx-auto">
          <div className="bg-[#1c1917] rounded-2xl border border-stone-800 p-8 md:p-10">
            {result?.ok ? (
              <div className="text-center py-6">
                <CheckCircle className="w-14 h-14 text-[#c9a96e] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-stone-100 mb-2">Đã ghi nhận yêu cầu!</h3>
                <p className="text-stone-400 mb-2">{result.msg}</p>
                {result.leadId && (
                  <p className="text-stone-500 text-sm font-mono mb-2">Mã yêu cầu: {result.leadId.slice(0, 8).toUpperCase()}</p>
                )}
                {result.uploadErrors && result.uploadErrors.length > 0 && (
                  <div className="mt-3 px-4 py-2 bg-yellow-950/30 border border-yellow-900/30 rounded-lg text-sm text-yellow-500 text-left">
                    <p className="font-medium mb-1">Một số ảnh chưa upload được:</p>
                    <ul className="list-disc list-inside text-xs space-y-0.5">
                      {result.uploadErrors.map((err, i) => <li key={i}>{err}</li>)}
                    </ul>
                    <p className="mt-1 text-xs text-yellow-600">Yêu cầu vẫn đã được ghi nhận. Xưởng sẽ liên hệ lấy ảnh.</p>
                  </div>
                )}

                {/* Zalo Handoff */}
                <div className="mt-6 space-y-3">
                  <p className="text-stone-400 text-sm">Bước tiếp theo: Nhắn Zalo cho {ZALO_CONSULTANT} để được tư vấn nhanh nhất</p>
                  <button
                    onClick={handleZalo}
                    className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Nhắn Zalo cho {ZALO_CONSULTANT}
                  </button>
                  <button
                    onClick={handleCopyOnly}
                    className="w-full py-2.5 rounded-xl border border-stone-700 text-stone-400 text-sm font-medium hover:bg-stone-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? 'Đã sao chép!' : 'Sao chép nội dung tin nhắn'}
                  </button>
                  <p className="text-stone-600 text-xs">
                    Nội dung tin nhắn đã được soạn sẵn. Bấm nút Zalo để mở chat, sau đó dán và gửi.
                  </p>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <button onClick={resetForm} className="px-6 py-2.5 rounded-full border border-[#c9a96e]/30 text-[#c9a96e] text-sm font-medium hover:bg-[#c9a96e]/10 transition-colors">
                    Gửi yêu cầu khác
                  </button>
                  <Link to="/" className="px-6 py-2.5 rounded-full border border-stone-700 text-stone-400 text-sm font-medium hover:text-stone-200 transition-colors">
                    Trang chủ
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {result && !result.ok && (
                  <div className="flex items-start gap-3 px-4 py-3 bg-red-950/50 border border-red-900/50 rounded-lg text-sm text-red-400">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{result.msg}</span>
                  </div>
                )}

                {/* Section 1: Contact Info */}
                <div>
                  <h3 className={sectionTitleClass}>Thông tin liên hệ</h3>
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}><User className="w-3.5 h-3.5 inline mr-1.5" />Họ và tên *</label>
                        <input required name="name" value={form.name} onChange={handleChange} placeholder="Nguyễn Văn A" className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}><Phone className="w-3.5 h-3.5 inline mr-1.5" />Số điện thoại Zalo *</label>
                        <input required name="phone" value={form.phone} onChange={handleChange} placeholder="0901 234 567" className={inputClass} />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}><Mail className="w-3.5 h-3.5 inline mr-1.5" />Email</label>
                        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@example.com" className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}><MapPin className="w-3.5 h-3.5 inline mr-1.5" />Tỉnh/Thành nhận hàng</label>
                        <input name="address" value={form.address} onChange={handleChange} placeholder="TP. Hồ Chí Minh" className={inputClass} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Artwork Need */}
                <div>
                  <h3 className={sectionTitleClass}>Nhu cầu đặt tranh</h3>
                  <div className="space-y-4">
                    <div>
                      <label className={labelClass}>Tôi muốn đặt tranh/quà tặng về chủ đề</label>
                      <input name="subject" value={form.subject} onChange={handleChange} placeholder="Ví dụ: Chân dung gia đình, phong cảnh biển, logo công ty..." className={inputClass} />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>Mục đích sử dụng</label>
                        <select name="purpose" value={form.purpose} onChange={handleChange} className={inputClass}>
                          <option value="">Chọn mục đích</option>
                          <option value="gift">Quà tặng</option>
                          <option value="display">Trưng bày</option>
                          <option value="event">Sự kiện</option>
                          <option value="corporate">Doanh nghiệp</option>
                          <option value="memorial">Kỷ niệm</option>
                          <option value="other">Khác</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>Số lượng dự kiến</label>
                        <input name="quantity" type="number" min="1" value={form.quantity} onChange={handleChange} className={inputClass} />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>Thời gian mong muốn nhận hàng</label>
                        <input name="deadline" type="date" value={form.deadline} onChange={handleChange} className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>Ngân sách dự kiến</label>
                        <select name="budget" value={form.budget} onChange={handleChange} className={inputClass}>
                          <option value="">Chọn mức</option>
                          <option>Dưới 500K</option>
                          <option>500K - 1 triệu</option>
                          <option>1 - 3 triệu</option>
                          <option>3 - 5 triệu</option>
                          <option>Trên 5 triệu</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 3: Image Upload */}
                <div>
                  <h3 className={sectionTitleClass}>Ảnh tham khảo</h3>
                  <p className="text-stone-500 text-xs mb-3">Bạn có thể gửi ảnh chân dung, logo, mẫu tranh, hình ý tưởng hoặc tư liệu liên quan (tối đa 10 ảnh, mỗi ảnh tối đa 5MB)</p>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-stone-700 rounded-xl p-5 text-center cursor-pointer hover:border-[#c9a96e]/50 transition-colors"
                  >
                    <Upload className="w-7 h-7 text-stone-500 mx-auto mb-2" />
                    <p className="text-sm text-stone-400">Nhấn để chọn ảnh</p>
                    <p className="text-xs text-stone-600 mt-1">jpg, png, webp - tối đa 5MB/ảnh</p>
                  </div>
                  <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={handleImageSelect} className="hidden" />
                  {images.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-4">
                      {images.map((img, i) => (
                        <div key={i} className="relative group aspect-square rounded-lg overflow-hidden border border-stone-700">
                          <img src={img.preview} alt={img.file.name} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => removeImage(i)}
                            className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-900/80 text-red-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                      {images.length < 10 && (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="aspect-square rounded-lg border-2 border-dashed border-stone-700 flex items-center justify-center hover:border-[#c9a96e]/50 transition-colors"
                        >
                          <ImageIcon className="w-6 h-6 text-stone-600" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Section 4: Additional Note */}
                <div>
                  <h3 className={sectionTitleClass}>Lời nhắn thêm</h3>
                  <textarea
                    name="note"
                    value={form.note}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Bạn muốn GARAXAY tư vấn điều gì?"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-[#c9a96e] text-[#0c0a09] font-semibold hover:bg-[#b8944f] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Đang gửi yêu cầu...
                    </>
                  ) : (
                    'Gửi Yêu Cầu Đặt Tranh'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
