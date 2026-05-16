import { Link } from 'react-router-dom';
import { ArrowRight, Wheat, Palette, ShieldCheck, Search, Handshake, Truck, CheckCircle } from 'lucide-react';
import PublicLayout from '../../components/public/PublicLayout';

const gallery = [
  { src: 'https://images.pexels.com/photos/1509534/pexels-photo-1509534.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Chân dung gia đình', size: '40x60cm' },
  { src: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Phong cảnh sông nước', size: '60x80cm' },
  { src: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Kỷ niệm cưới', size: '50x70cm' },
  { src: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Phong cảnh núi rừng', size: '80x100cm' },
];

const differences = [
  { icon: Wheat, title: 'Gạo rang xay thủ công', desc: 'Mỗi tác phẩm được tạo từ những hạt gạo rang xay tự nhiên, mang hơi ấm và câu chuyện riêng.' },
  { icon: Palette, title: 'Cá nhân hóa theo câu chuyện', desc: 'Từ chân dung, phong cảnh đến logo — chúng tôi hiện thực hóa ý tưởng và cảm xúc của bạn.' },
  { icon: ShieldCheck, title: 'Quy trình thủ công có kiểm soát', desc: 'Mỗi bước sản xuất được giám sát, kiểm tra chất lượng, đảm bảo tác phẩm hoàn hảo.' },
  { icon: Search, title: 'Truy xuất tiến độ sản xuất', desc: 'Khách hàng có thể theo dõi tiến độ từ thiết kế đến hoàn thiện — minh bạch, rõ ràng.' },
];

const productLines = [
  {
    title: 'Hàng Có Sẵn',
    desc: 'Tác phẩm đã hoàn thiện, sẵn sàng trưng bày hoặc tặng ngay.',
    tag: 'ready_stock',
    link: '/catalogue',
  },
  {
    title: 'Mẫu Từng Làm — Đặt Lại',
    desc: 'Chọn từ các mẫu đã sản xuất, tùy chỉnh kích thước và chi tiết.',
    tag: 'remake',
    link: '/catalogue',
  },
  {
    title: 'Đặt Theo Yêu Cầu',
    desc: 'Tác phẩm hoàn toàn mới, thiết kế riêng cho bạn từ ý tưởng đến thành phẩm.',
    tag: 'custom',
    link: '/custom-order',
  },
];

const processSteps = [
  { icon: Handshake, title: 'Gửi yêu cầu', desc: 'Khách chia sẻ ý tưởng qua form hoặc liên hệ trực tiếp' },
  { icon: Palette, title: 'Tư vấn & Thiết kế', desc: 'Đội tư vấn và thiết kế cùng bạn hoàn thiện ý tưởng' },
  { icon: Wheat, title: 'Sản xuất', desc: 'Nghệ nhân thực hiện từng chi tiết bằng tay' },
  { icon: CheckCircle, title: 'Kiểm tra chất lượng', desc: 'Mỗi tác phẩm qua kiểm tra 5S trước khi giao' },
  { icon: Truck, title: 'Giao hàng', desc: 'Đóng gói cẩn thận, giao đến tận nơi' },
];

export default function HomePage() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/4226765/pexels-photo-4226765.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0a09]/70 via-[#0c0a09]/50 to-[#0c0a09]" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block text-[#c9a96e] text-sm tracking-[0.4em] uppercase font-medium mb-8">
            Tranh Gạo Rang Xay Thủ Công
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] mb-8">
            GARAXAY
          </h1>
          <p className="text-xl md:text-2xl text-stone-300 font-light leading-relaxed mb-4 max-w-2xl mx-auto">
            Nơi ký ức được khắc họa bằng hạt gạo.
          </p>
          <p className="text-base md:text-lg text-stone-400 leading-relaxed mb-12 max-w-xl mx-auto">
            Tác phẩm cá nhân hóa dành cho quà tặng, kỷ niệm, sự kiện và không gian trưng bày.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a96e] text-[#0c0a09] font-semibold rounded-full hover:bg-[#b8944f] transition-colors text-sm tracking-wide"
            >
              Khám Phá Gallery <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/custom-order"
              className="inline-flex items-center gap-2 px-8 py-4 border border-stone-500 text-stone-200 font-medium rounded-full hover:border-stone-300 hover:text-white transition-colors text-sm tracking-wide"
            >
              Gửi Yêu Cầu Đặt Tranh
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-500">
          <span className="text-xs tracking-widest uppercase">Cuộn xuống</span>
          <div className="w-px h-8 bg-gradient-to-b from-stone-500 to-transparent" />
        </div>
      </section>

      {/* Khác biệt */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase font-medium">Điểm Khác Biệt</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">Nghệ thuật từ hạt gạo Việt Nam</h2>
            <p className="text-stone-500 max-w-xl mx-auto">Mỗi tác phẩm là sự kết hợp giữa tay nghề thủ công truyền thống và thiết kế hiện đại.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {differences.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="group p-6 rounded-2xl border border-stone-800/50 hover:border-[#c9a96e]/30 transition-colors duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#c9a96e]/10 flex items-center justify-center mb-5 group-hover:bg-[#c9a96e]/20 transition-colors">
                  <Icon className="w-6 h-6 text-[#c9a96e]" />
                </div>
                <h3 className="font-semibold text-stone-100 text-lg mb-2">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery nổi bật */}
      <section className="py-24 px-6 bg-[#1c1917]/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase font-medium">Tác Phẩm Nổi Bật</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3">Mỗi tấm tranh kể một câu chuyện</h2>
            </div>
            <Link
              to="/gallery"
              className="hidden sm:flex items-center gap-2 text-[#c9a96e] text-sm font-medium hover:gap-3 transition-all"
            >
              Xem toàn bộ <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {gallery.map(({ src, title, size }, i) => (
              <div
                key={title}
                className={`group overflow-hidden rounded-2xl bg-stone-900 relative ${
                  i === 0 ? 'md:col-span-2 md:row-span-2 aspect-[4/3]' : 'aspect-[3/4]'
                }`}
              >
                <img
                  src={src}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                  <div>
                    <p className="text-stone-100 font-semibold">{title}</p>
                    <p className="text-stone-400 text-sm mt-0.5">{size}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link to="/gallery" className="text-[#c9a96e] text-sm font-medium">Xem toàn bộ Gallery →</Link>
          </div>
        </div>
      </section>

      {/* 3 dòng sản phẩm */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase font-medium">Dòng Sản Phẩm</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">Ba cách sở hữu tác phẩm GARAXAY</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {productLines.map(({ title, desc, tag, link }) => (
              <Link
                key={tag}
                to={link}
                className="group relative p-8 rounded-2xl border border-stone-800/50 hover:border-[#c9a96e]/30 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#c9a96e]/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-[#c9a96e]/10 transition-colors" />
                <span className="inline-block text-xs tracking-widest uppercase text-[#c9a96e] font-medium mb-4">{tag.replace('_', ' ')}</span>
                <h3 className="text-xl font-bold text-stone-100 mb-3">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-6">{desc}</p>
                <span className="text-[#c9a96e] text-sm font-medium flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                  Khám phá <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quy trình đặt tranh */}
      <section className="py-24 px-6 bg-[#1c1917]/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase font-medium">Quy Trình</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">Từ ý tưởng đến tác phẩm</h2>
            <p className="text-stone-500 max-w-lg mx-auto">Mỗi tác phẩm trải qua 5 bước, được quản lý minh bạch qua hệ thống xưởng số hóa.</p>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-stone-800" />
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4">
              {processSteps.map(({ icon: Icon, title, desc }, i) => (
                <div key={title} className="relative text-center">
                  <div className="w-16 h-16 rounded-full bg-[#0c0a09] border-2 border-[#c9a96e]/40 flex items-center justify-center mx-auto mb-4 relative z-10">
                    <Icon className="w-6 h-6 text-[#c9a96e]" />
                  </div>
                  <span className="text-[#c9a96e] text-xs font-bold mb-1 block">0{i + 1}</span>
                  <h4 className="font-semibold text-stone-200 text-sm mb-1.5">{title}</h4>
                  <p className="text-stone-500 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Xưởng vận hành số hóa */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase font-medium">Vận Hành Số Hóa</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">Mỗi tác phẩm<br />được quản lý minh bạch</h2>
              <p className="text-stone-400 leading-relaxed mb-6">
                GARAXAY vận hành xưởng theo quy trình số hóa: từ tiếp nhận yêu cầu, phân công sản xuất,
                theo dõi vật tư, kiểm tra chất lượng, đến giao hàng — tất cả được ghi nhận và truy xuất.
              </p>
              <p className="text-stone-500 text-sm leading-relaxed">
                Khách hàng có thể yên tâm rằng tác phẩm của mình được chăm sóc tỉ mỉ qua từng công đoạn,
                với đầy đủ chứng từ và lịch sử sản xuất.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Quản lý đơn hàng', value: 'Từ lead đến giao hàng' },
                { label: 'Phân công xưởng', value: 'Theo dõi tiến độ từng task' },
                { label: 'Quản lý vật tư', value: 'Nhập xuất kho minh bạch' },
                { label: 'Kiểm tra chất lượng', value: '5S check trước giao' },
              ].map(({ label, value }) => (
                <div key={label} className="p-5 rounded-xl border border-stone-800/50 bg-[#1c1917]/30">
                  <p className="text-stone-200 font-medium text-sm mb-1">{label}</p>
                  <p className="text-stone-500 text-xs">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase font-medium">Bắt Đầu Ngay</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">Sẵn sàng tạo tác phẩm của bạn?</h2>
          <p className="text-stone-500 mb-10 max-w-md mx-auto leading-relaxed">
            Điền form đặt tranh theo yêu cầu, chúng tôi sẽ tư vấn và báo giá trong 24h.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/custom-order"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a96e] text-[#0c0a09] font-semibold rounded-full hover:bg-[#b8944f] transition-colors text-sm tracking-wide"
            >
              Đặt Tranh Theo Yêu Cầu <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 border border-stone-600 text-stone-300 font-medium rounded-full hover:border-stone-400 transition-colors text-sm tracking-wide"
            >
              Liên Hệ Tư Vấn
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}