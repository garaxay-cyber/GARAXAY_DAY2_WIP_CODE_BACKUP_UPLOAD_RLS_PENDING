import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PublicLayout from '../../components/public/PublicLayout';

const items = [
  { src: 'https://images.pexels.com/photos/1509534/pexels-photo-1509534.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Chân dung gia đình', size: '40x60cm', category: 'Chân dung' },
  { src: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Phong cảnh biển', size: '60x80cm', category: 'Phong cảnh' },
  { src: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Kỷ niệm cưới', size: '50x70cm', category: 'Kỷ niệm' },
  { src: 'https://images.pexels.com/photos/3401403/pexels-photo-3401403.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Logo doanh nghiệp', size: '30x30cm', category: 'Thương hiệu' },
  { src: 'https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Thư pháp', size: '40x40cm', category: 'Thư pháp' },
  { src: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Phong cảnh núi rừng', size: '80x100cm', category: 'Phong cảnh' },
  { src: 'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Chân dung thú cưng', size: '30x40cm', category: 'Chân dung' },
  { src: 'https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Thiên nhiên tĩnh lặng', size: '60x60cm', category: 'Phong cảnh' },
  { src: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Hoàng hôn trên sông', size: '70x90cm', category: 'Phong cảnh' },
  { src: 'https://images.pexels.com/photos/1367192/pexels-photo-1367192.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Chân dung nghệ sĩ', size: '40x50cm', category: 'Chân dung' },
  { src: 'https://images.pexels.com/photos/1095814/pexels-photo-1095814.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Hoa sen', size: '30x40cm', category: 'Thư pháp' },
  { src: 'https://images.pexels.com/photos/1000653/pexels-photo-1000653.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Cảnh đồng quê', size: '60x80cm', category: 'Phong cảnh' },
];

export default function GalleryPage() {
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
          <span className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase font-medium">Bộ Sưu Tập</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6">Gallery</h1>
          <p className="text-stone-400 max-w-xl mx-auto text-lg leading-relaxed">
            Tác phẩm tranh gạo rang xay đã thực hiện tại GARAXAY — mỗi tấm tranh giữ lại một khoảnh khắc.
          </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {items.map(({ src, title, size, category }) => (
            <div
              key={title}
              className="break-inside-avoid group overflow-hidden rounded-2xl bg-stone-900 relative cursor-pointer"
            >
              <img
                src={src}
                alt={title}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-[#0c0a09]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <div>
                  <span className="text-[#c9a96e] text-xs tracking-widest uppercase font-medium">{category}</span>
                  <p className="text-stone-100 font-semibold text-lg mt-1">{title}</p>
                  <p className="text-stone-400 text-sm mt-0.5">{size}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}
