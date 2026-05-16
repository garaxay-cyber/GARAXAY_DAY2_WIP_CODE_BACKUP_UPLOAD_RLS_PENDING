# TOM TAT DU AN CHO AI - GARAXAY Operating Platform

## 1. Muc tieu du an

GARAXAY Operating Platform la webapp cho mo hinh **XUONG + DIEM BAN** cua thuong hieu tranh gao rang xay thu cong.
Khach hang co the xem gallery, gui yeu cau dat tranh. Noi bo quan ly lead, don hang, xuong, kho, tai chinh.

## 2. Kien truc

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Routing**: React Router v7
- **Backend**: Supabase (PostgreSQL + Auth + RLS + Storage)
- **Icons**: lucide-react
- **UI theme**: Dark stone palette + amber accent (#c9a96e)

## 3. 2 phan chinh cua app

### Public (khong can dang nhap)
- `/` - Home
- `/gallery` - Gallery
- `/catalogue` - Catalogue
- `/custom-order` - Form yeu cau tu van/dat tranh (luu lead vao DB, upload anh, Zalo handoff)
- `/contact` - Form lien he (luu lead vao DB)
- `/login` - Dang nhap
- `/register` - Dang ky (role mac dinh = pending)

**QUAN TRONG**: Public form `/custom-order` chi la form yeu cau tu van, KHONG phai don hang that.
- Khach chua dang nhap van gui duoc form va upload anh.
- Form chi tao lead (yeu cau tu van), khong tao order.
- Khach khong tu chon fulfillment_type (ready_stock/remake/custom).
- Noi bo sales/xuong truong moi chuyen lead thanh customer va tao order.

### Internal ERP (can dang nhap + ma xuong truong 2402)
- `/app/dashboard` - Dashboard
- `/app/leads` - Danh sach lead + detail drawer (trang thai, ghi chu, anh, Zalo, chuyen thanh khach hang, tao don)
- `/app/customers` - Danh sach khach hang + detail (leads lien quan, orders lien quan, tao don hang)
- `/app/orders` - Danh sach don hang + detail (order items CRUD, fulfillment_type, tinh toan)
- `/app/workshop` - Placeholder
- `/app/tasks` - Placeholder
- `/app/inventory` - Placeholder
- `/app/logistics` - Placeholder
- `/app/finance` - Placeholder
- `/app/reports` - Placeholder
- `/app/settings` - Placeholder

## 4. Tinh nang da hoan thanh

### Day 1

| Tinh nang | Trang thai |
|-----------|-----------|
| Public Home/Gallery/Catalogue | OK |
| Custom Order form (luu lead + upload anh + Zalo handoff) | OK |
| Contact form (luu lead) | OK |
| Upload anh tham khao cho lead (Supabase Storage) | OK |
| Zalo handoff toi KHANH CHI (+84939941588) | OK |
| Register (role = pending, khoa khong cho tu chon admin) | OK |
| Login (email/password + workshop code 2402) | OK |
| Protected internal routes | OK |
| /app/dashboard | OK |
| /app/leads (danh sach + detail drawer) | OK |
| Lead detail: trang thai, ghi chu noi bo, anh, Zalo | OK |
| Copy noi dung tu van | OK |
| Mo Zalo tu van tu lead detail | OK |

### Day 2

| Tinh nang | Trang thai |
|-----------|-----------|
| Chuyen lead thanh customer (tu lead detail) | OK |
| /app/customers (danh sach + detail drawer) | OK |
| Customer detail: leads lien quan, orders lien quan | OK |
| Tao don hang tu customer hoac lead | OK |
| /app/orders (danh sach + detail drawer) | OK |
| Order detail: thong tin don, khach hang, tai chinh, items | OK |
| Order items CRUD (them, sua, xoa nhieu item) | OK |
| fulfillment_type chi noi bo (ready_stock/remake/custom) | OK |
| line_total = quantity * unit_price (tu dong) | OK |
| total_amount = tong line_total (tu dong) | OK |
| design_required, production_required (tu dong theo fulfillment_type) | OK |
| Upload anh cho lead (ca anon va authenticated) | OK |

## 5. Database - 22 bang

### CRM
- `profiles` - User profiles (id = auth.users.id, role: admin/xuong_truong/xuong_pho/part_time/shipper/sales/viewer/pending)
- `customers` - Khach hang (full_name, phone, email, address, customer_level)
- `leads` - Lead (customer_id, source_channel, need_summary, status, assigned_to, internal_notes)

### Orders
- `orders` - Don hang (order_code, status, priority, sales_channel, deadline, total_amount, deposit_amount, note, updated_at)
- `order_items` - Line items (item_name, item_description, fulfillment_type, quantity, unit_price, total_price, design_required, production_required, custom_requirements, packaging_requirements, delivery_requirements, status)

### Workshop
- `workshops` - Dia diem xuong
- `work_templates` - Template cong viec
- `tasks` - Cong viec
- `task_time_logs` - Time tracking
- `workstation_5s_checks` - 5S quality checks

### Inventory
- `inventory_items` - Vat tu/san pham
- `inventory_locations` - Vi tri kho
- `inventory_transactions` - Giao dich kho
- `handover_records` - Ban giao
- `handover_items` - Chi tiet ban giao

### Logistics
- `logistics_tasks` - Giao nhan

### Finance
- `cash_accounts` - Tai khoan tien
- `transaction_categories` - Danh muc thu/chi
- `financial_transactions` - Giao dich tai chinh
- `tax_documents` - Chung tu thue
- `workshop_ledger_entries` - So ca xuong

### Attachments
- `lead_attachments` - Anh tai lieu dinh kem lead (file_name, file_path, file_url, mime_type, size_bytes)

### Storage Bucket
- `lead-attachments` - Public, 5MB limit, jpg/png/webp only

## 6. RLS Policies quan trong

### Anon (public, khong dang nhap)
- SELECT customers (tim kiem theo SDT truoc insert)
- INSERT customers (tao khach hang tu form)
- INSERT leads (tao lead tu form)
- SELECT leads chi khi assigned_to IS NULL (doc lead vua tao)
- INSERT lead_attachments (them ban ghi dinh kem)
- SELECT lead_attachments chi cho lead chua assigned
- INSERT storage.objects vao bucket lead-attachments voi path bat dau 'leads/'
- SELECT storage.objects tu bucket lead-attachments (public URL)

### Authenticated (da dang nhap)
- SELECT/INSERT/UPDATE customers
- SELECT/INSERT/UPDATE leads
- SELECT/INSERT/UPDATE/DELETE orders, order_items
- SELECT/INSERT/UPDATE/DELETE lead_attachments
- INSERT storage.objects vao bucket lead-attachments voi path bat dau 'leads/'
- SELECT/UPDATE/DELETE storage.objects tu bucket lead-attachments

### Profiles
- User chi doc/sua/insert profile cua chinh minh

## 7. Luong kinh doanh

```
Public Gallery/Catalogue
  -> Khach gui lead (form /custom-order hoac /contact)
  -> Lead luu vao DB + upload anh (ca khi chua login)
  -> Zalo handoff cho KHANH CHI (+84939941588)
  -> /app/leads: Sales/Xuong truong tiep nhan
  -> Lead detail: xem thong tin, anh, doi trang thai, ghi chu
  -> Chuyen lead thanh Customer (neu chua co)
  -> Tao Order tu lead hoac customer
  -> Order Items voi fulfillment_type:
     - ready_stock: lay tu kho
     - remake_existing_design: lam lai mau da tung lam
     - custom_new_design: thiet ke moi hoan toan
  -> Public form KHONG hoi khach tu chon fulfillment_type
  -> Sales/xuong truong phan loai sau khi tu van
  -> (Day 3) Kho, mau san pham, file thiet ke, nhan su
```

## 8. Cac file chinh

| File | Chuc nang |
|------|----------|
| `src/App.tsx` | Routing |
| `src/lib/supabase.ts` | Supabase client (untyped) |
| `src/lib/zalo.ts` | Zalo handoff (createZaloMessage, openZaloChat) |
| `src/contexts/AuthContext.tsx` | Auth state, signIn, signOut, workshop code |
| `src/services/public-leads.service.ts` | Public form submit + upload |
| `src/services/leads.service.ts` | Internal leads CRUD |
| `src/services/customers.service.ts` | Customers CRUD + convert lead to customer |
| `src/services/orders.service.ts` | Orders CRUD + order items CRUD + total recalc |
| `src/services/profile.service.ts` | Profile CRUD |
| `src/types/database.ts` | TypeScript types cho 22 bang |
| `src/pages/public/CustomOrderPage.tsx` | Form dat tranh + Zalo |
| `src/pages/public/ContactPage.tsx` | Form lien he |
| `src/pages/app/LeadsPage.tsx` | Leads list + detail drawer + convert to customer |
| `src/pages/app/CustomersPage.tsx` | Customers list + detail drawer |
| `src/pages/app/OrdersPage.tsx` | Orders list + detail drawer + order items CRUD |
| `src/components/app/ProtectedRoute.tsx` | Auth guard |
| `src/components/app/Sidebar.tsx` | Navigation |

## 9. Nhung phan TUYET DOI KHONG DUOC PHA

- Auth/Register/Login
- Public lead form (luu that vao DB, chi la yeu cau tu van, khong phai don hang)
- Upload anh (ca anon va authenticated)
- Zalo handoff (so +84939941588, ten KHANH CHI)
- /app/leads va lead detail drawer
- /app/customers va customer detail
- /app/orders va order detail + order items
- Database schema/migrations hien co
- Public UI gallery
- RLS policies hien co
- Storage bucket lead-attachments

## 10. Quy tac backend

- Khong dung mock success
- Khong dung localStorage lam database
- Moi du lieu internal phai doc/ghi database that
- Neu thieu bang/cot thi tao migration ro rang
- Khong doi ten bang/cot cu neu khong can
- Luon dung `.maybeSingle()` thay vi `.single()` cho Supabase queries
- Supabase client khong dung Database type (untyped)
- fulfillment_type chi noi bo, khach khong thay

## 11. Nghiep vu public form

**QUAN TRONG**: Public form `/custom-order` la form YEU CAU TU VAN, khong phai don hang.

- Khach chua dang nhap van gui duoc form va upload anh.
- Form chi tao lead (yeu cau tu van), khong tao order.
- Khach khong tu chon fulfillment_type (ready_stock/remake/custom).
- Khach khong thay trang thai don hang.
- Noi bo sales/xuong truong moi chuyen lead thanh customer va tao order.
- Noi bo moi phan loai fulfillment_type cho tung order item.
- Public form khong trừ kho.
- Public form khong tao thanh pham that.

## 12. Module tiep theo: DAY 3

**DAY 3 - INVENTORY / PRODUCT TEMPLATES / DESIGN FILES / STAFF FOUNDATION**

Day 3 KHONG lam Workshop/Tasks/Time Logs ngay. Day 3 lam nen tang kho va mau san pham:

```
Day 1 + Day 2 (da co)
  -> Inventory items CRUD
  -> Inventory locations CRUD
  -> Product templates / mau san pham
  -> Design files co ban
  -> Staff/profiles management co ban
  -> Order item co the link inventory_item hoac product_template
  -> Khong tu dong tru kho khi chi tao order_item
```

## 13. Huong dan cho AI lan sau

- Doc file nay truoc
- Doc BACKEND_DO_NOT_BREAK.md
- Doc KNOWN_ERRORS_AND_FIXES.md
- Doc REGRESSION_TESTS_MUST_PASS.md
- Khong scan toan bo repo neu khong can
- Chi sua module duoc yeu cau
- Khong tu y lam lai app
- Neu can them bang/cot, tao migration moi, khong doi schema cu
- Workshop code = 2402 (hardcoded trong AuthContext)
- Zalo so: +84939941588, ten: KHANH CHI
- Role mac dinh khi register: pending
- Supabase client khong dung Database type (untyped)
- Tag Day 1: DAY_1_STABLE_PUBLIC_AUTH_LEADS_ZALO
- Tag Day 2: DAY_2_STABLE_CUSTOMERS_ORDERS_ITEMS
