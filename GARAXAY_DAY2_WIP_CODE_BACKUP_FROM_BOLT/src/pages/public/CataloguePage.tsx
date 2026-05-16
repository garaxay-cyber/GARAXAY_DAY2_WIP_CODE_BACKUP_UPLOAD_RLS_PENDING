import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import PublicLayout from '../../components/public/PublicLayout';

const products = [
  {
    src: 'https://images.pexels.com/photos/1509534/pexels-photo-1509534.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Tranh Chân Dung Cơ Bản',
    type: 'Có sẵn / Đặt lại',
    tag: 'ready_stock',
    price: 'Từ 500.000 đ',
    sizes: ['20x30cm', '30x40cm', '40x60cm'],
  },
  {
    src: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Tranh Phong Cảnh',
    type: 'Đặt lại mẫu cũ',
    tag: 'remake',
    price: 'Từ 800.000 đ',
    sizes: ['40x60cm', '60x80cm', '80x100cm'],
  },
  {
    src: 'https://images.pexels.com/photos/3401403/pexels-photo-3401403.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Tranh Logo / Thương Hiệu',
    type: 'Có sẵn / Đặt lại',
    tag: 'ready_stock',
    price: 'Từ 600.000 đ',
    sizes: ['20x20cm', '30x30cm', '40x40cm'],
  },
  {
    src: 'https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Tranh Thư Pháp',
    type: 'Có sẵn',
    tag: 'ready_stock',
    price: 'Từ 350.000 đ',
    sizes: ['20x30cm', '30x40cm'],
  },
  {
    src: 'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Tranh Thú Cưng',
    type: 'Đặt lại mẫu cũ',
    tag: 'remake',
    price: 'Từ 650.000 đ',
    sizes: ['30x30cm', '30x40cm', '40x50cm'],
  },
  {
    src: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=600',
    name: 'Tranh Đôi / Kỷ Niệm Cưới',
    type: 'Đặt theo yêu cầu',
    tag: 'custom',
    price: 'Từ 1.200.000 đ',
    sizes: ['40x60cm', '50x70cm', '60x80cm'],
  },
];

const tagColors: Record<string, string> = {
  ready_stock: 'border-emerald-500/40 text-emerald-400',
  remake: 'border-[#c9a96e]/40 text-[#c9a96e]',
  custom: 'border-stone-500/40 text-stone-400',
};

export default function CataloguePage() {
  const navigate = useNavigate();
  return (
    <PublicLayout>
      {/* Header */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-stone-500 hover:text-stone-300 text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </button>
          <div className="text-center">
          <span className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase font-medium">Danh Mục</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6">Catalogue</h1>
          <p className="text-stone-400 max-w-xl mx-auto text-lg leading-relaxed">
            Các mẫu tranh có sẵn hoặc từng sản xuất — có thể đặt lại hoặc tùy chỉnh theo ý bạn.
          </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(({ src, name, type, tag, price, sizes }) => (
            <div
              key={name}
              className="group bg-[#1c1917] rounded-2xl border border-stone-800/50 overflow-hidden hover:border-[#c9a96e]/20 transition-colors duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={src}
                  alt={name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${tagColors[tag] ?? 'border-stone-600/40 text-stone-400'}`}>
                    {type}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-stone-100 text-lg mb-2">{name}</h3>
                <p className="text-[#c9a96e] font-semibold text-sm mb-4">{price}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {sizes.map(s => (
                    <span key={s} className="text-xs px-2.5 py-1 bg-stone-800/50 text-stone-400 rounded">{s}</span>
                  ))}
                </div>
                <Link
                  to="/custom-order"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#c9a96e] text-[#0c0a09] text-sm font-semibold hover:bg-[#b8944f] transition-colors"
                >
                  Đặt Mẫu Này <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}
