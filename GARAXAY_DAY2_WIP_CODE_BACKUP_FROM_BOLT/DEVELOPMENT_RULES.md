# GARAXAY — Development Rules

Những quy tắc này là **bắt buộc** và không được vi phạm trong bất kỳ giai đoạn phát triển nào.

## 1. Nguồn Dữ Liệu

- **KHÔNG** dùng `localStorage`, `sessionStorage`, hay bất kỳ dạng mock data nào cho phần internal ERP.
- **KHÔNG** tạo file `mock.ts`, `fixtures.ts`, `fakeData.ts` hay tương đương.
- **TẤT CẢ** dữ liệu internal phải đến từ Supabase PostgreSQL.
- Nếu chưa có data, hiển thị **trạng thái rỗng thật** (empty state từ Supabase trả về `[]`), **không** render dữ liệu giả.

## 2. Kiến Trúc Service Layer

- **KHÔNG** gọi `supabase.from(...)` trực tiếp trong React component (ngoại trừ các hook utility đơn giản trong pages).
- Tất cả query Supabase phải đi qua `src/services/*.service.ts`.
- Một service file = một domain (leads, orders, tasks, inventory, finance...).

## 3. Schema Database

- **KHÔNG** tự ý thay đổi schema đã tạo mà không có yêu cầu rõ ràng từ team.
- **KHÔNG** drop bảng, drop column, hay đổi kiểu dữ liệu column khi chưa có migration plan.
- Mọi thay đổi schema phải được tạo thành migration mới, **không** sửa migration cũ.
- File tên theo convention: `YYYYMMDD_description.sql`

## 4. Authentication

- Dùng Supabase Auth (email/password).
- **KHÔNG** dùng JWT tự tạo, magic links hay social login trừ khi có yêu cầu.
- Session được quản lý qua `AuthContext`.
- Mọi route `/app/*` phải qua `ProtectedRoute`.

## 5. Cấu Trúc File

```
src/
  lib/          # supabase client, utils
  types/        # TypeScript types cho database entities
  services/     # Data access layer (Supabase queries)
  contexts/     # React contexts (Auth, etc.)
  components/
    public/     # Components dùng cho public site
    app/        # Components dùng cho internal app
    ui/         # Shared UI components
  pages/
    public/     # Public pages
    app/        # Internal app pages
```

## 6. Security

- RLS bật trên **tất cả** bảng — không có ngoại lệ.
- **KHÔNG** dùng `USING (true)` trong RLS policy.
- Service role key chỉ dùng trong Edge Functions, **không** bao giờ expose ra client.

## 7. Code Quality

- TypeScript strict mode — không dùng `any` trừ khi thật sự cần.
- Không để `console.log` trong production code.
- Không để code thừa, biến không dùng, import không dùng.

## 8. Backend Giả

- **TUYỆT ĐỐI KHÔNG** tạo backend giả (fake API, MSW mocks, hardcoded data objects).
- Nếu một chức năng chưa kết nối Supabase, để trống và note lại `// TODO: wire to Supabase`.
