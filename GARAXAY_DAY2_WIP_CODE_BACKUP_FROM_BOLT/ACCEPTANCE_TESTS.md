# GARAXAY — Acceptance Tests

Checklist nghiệm thu theo module. Mỗi item cần được test thủ công hoặc tự động trước khi đánh dấu PASS.

---

## Day 1 — Nền Móng

### AT-01: App khởi động
- [ ] App chạy không lỗi trắng màn hình
- [ ] Không có lỗi JavaScript nghiêm trọng trong console
- [ ] `npm run build` thành công không lỗi

### AT-02: Public Site
- [ ] `/` trang chủ hiển thị hero với tiêu đề "GARAXAY"
- [ ] `/gallery` tải và hiển thị grid ảnh
- [ ] `/catalogue` tải và hiển thị danh sách sản phẩm
- [ ] `/custom-order` form hiển thị đầy đủ các field
- [ ] `/custom-order` submit form thành công
- [ ] `/contact` form hiển thị và submit được
- [ ] Public navbar hiển thị đúng, responsive trên mobile

### AT-03: Authentication
- [ ] `/login` trang đăng nhập tồn tại và render đúng
- [ ] Đăng nhập với email/password sai → hiển thị lỗi
- [ ] Đăng nhập thành công → redirect đến `/app/dashboard`
- [ ] Truy cập `/app/dashboard` khi chưa đăng nhập → redirect về `/login`
- [ ] Đăng xuất → redirect về `/login`, không còn session

### AT-04: Internal Dashboard
- [ ] `/app/dashboard` tải sau khi đăng nhập
- [ ] Dashboard gọi Supabase thật để lấy count
- [ ] Khi Supabase kết nối OK, hiển thị số count (0 nếu chưa có data)
- [ ] Khi Supabase lỗi, hiển thị error message
- [ ] Sidebar hiển thị đúng, navigation hoạt động

### AT-05: Supabase Connection
- [ ] `src/lib/supabase.ts` tồn tại với Supabase client thật
- [ ] `.env` có `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY`
- [ ] `/app/settings` hiển thị trạng thái kết nối "Kết nối thành công"
- [ ] Không có mock data hay hardcoded data trong internal pages

### AT-06: Database Schema
- [ ] 21 bảng đã được tạo thành công trong Supabase
- [ ] RLS bật trên tất cả bảng
- [ ] Seed data tồn tại: 1 workshop, 1 inventory location, 6 categories, 6 work templates
- [ ] File `supabase_schema.sql` tồn tại trong repo

### AT-07: Documentation
- [ ] `README_SPEC.md` tồn tại
- [ ] `DEVELOPMENT_RULES.md` tồn tại
- [ ] `ACCEPTANCE_TESTS.md` tồn tại (file này)

---

## Day 2+ — Chức Năng

### AT-10: Leads Module
- [ ] `/app/leads` hiển thị danh sách leads từ Supabase
- [ ] Empty state hiển thị khi không có leads
- [ ] Tạo lead mới → lưu vào Supabase
- [ ] Cập nhật status lead → phản ánh ngay trong danh sách

### AT-11: Orders Module
- [ ] `/app/orders` hiển thị danh sách đơn hàng từ Supabase
- [ ] Tạo đơn hàng mới với order items
- [ ] Order code được tạo tự động hoặc nhập tay
- [ ] Cập nhật status order

### AT-12: Workshop Module
- [ ] Hiển thị danh sách xưởng từ Supabase (seed data)
- [ ] Hiển thị work templates từ Supabase (seed data)
- [ ] Tạo task mới gắn với order và workshop

### AT-13: Tasks Module
- [ ] Danh sách tasks từ Supabase
- [ ] Cập nhật status task
- [ ] Log thời gian bắt đầu/kết thúc task

### AT-14: Inventory Module
- [ ] Danh sách inventory items từ Supabase
- [ ] Tạo mặt hàng mới
- [ ] Ghi nhận giao dịch nhập/xuất kho
- [ ] Số lượng tồn kho cập nhật đúng

### AT-15: Finance Module
- [ ] Hiển thị tài khoản tiền mặt (seed data)
- [ ] Ghi nhận thu/chi
- [ ] Số dư tài khoản cập nhật đúng

### AT-16: Logistics Module
- [ ] Tạo chuyến giao hàng
- [ ] Gán shipper cho chuyến
- [ ] Cập nhật trạng thái giao hàng

### AT-17: Security
- [ ] User A không thể thấy data của user B (RLS test)
- [ ] Unauthenticated request đến Supabase bị chặn
- [ ] Admin có thể xem toàn bộ, viewer chỉ xem được phần được phép

---

## Legend
- `[ ]` Chưa test
- `[x]` PASS
- `[!]` FAIL — cần fix
- `[-]` Bỏ qua / không áp dụng
