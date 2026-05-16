import { BarChart2, TrendingUp, Package, Users } from 'lucide-react';

const placeholders = [
  { icon: BarChart2, title: 'Doanh Thu Theo Tháng', desc: 'Biểu đồ doanh thu tổng hợp theo tháng sẽ hiển thị ở đây.' },
  { icon: TrendingUp, title: 'Hiệu Suất Xưởng', desc: 'Thống kê năng suất, tỷ lệ hoàn thành đúng hạn, thời gian trung bình.' },
  { icon: Package, title: 'Biến Động Tồn Kho', desc: 'Theo dõi nhập xuất kho theo kỳ, cảnh báo tồn kho thấp.' },
  { icon: Users, title: 'Hiệu Suất Nhân Sự', desc: 'Số công việc hoàn thành theo từng nhân viên trong kỳ.' },
];

export default function ReportsPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-stone-800">Báo Cáo</h1>
        <p className="text-stone-500 text-sm mt-1">Tổng hợp và phân tích dữ liệu vận hành</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {placeholders.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-white rounded-xl border border-stone-100 shadow-sm p-8 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mb-5">
              <Icon className="w-7 h-7 text-amber-700" />
            </div>
            <h3 className="font-semibold text-stone-800 text-lg mb-2">{title}</h3>
            <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
            <span className="mt-4 px-3 py-1 rounded-full bg-stone-100 text-stone-500 text-xs">Sắp ra mắt</span>
          </div>
        ))}
      </div>
    </div>
  );
}
