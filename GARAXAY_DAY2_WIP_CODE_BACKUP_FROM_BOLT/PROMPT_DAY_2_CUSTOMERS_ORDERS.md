# PROMPT DAY 2 - CUSTOMERS / ORDERS / ORDER ITEMS

Copy toan bo noi dung duoi day va dan vao Bolt moi de bat dau Day 2.

---

## PROMPT

Ban la AI tiep tuc phat trien GARAXAY Operating Platform. Day la Day 2.

### BUOC 0: DOC TAI LIEU TRUOC

Doc 3 file sau truoc khi bat dau:
1. `TOM_TAT_DU_AN_CHO_AI.md` - Tom tat du an, kien truc, database, luong kinh doanh
2. `BACKEND_DO_NOT_BREAK.md` - Nhung quy tac tuyet doi khong duoc pha
3. `DAY_2_ACCEPTANCE_TESTS.md` - Cac test case phai pass khi Day 2 hoan thanh

Khong scan toan bo repo neu khong can. Chi doc 3 file tren va cac file lien quan den module can lam.

### BUOC 1: KHONG LAM LAI DAY 1

Day 1 da hoan thanh va dang chay on dinh. KHONG:
- Khong lam lai Auth/Register/Login
- Khong lam lai public custom order form
- Khong lam lai upload anh
- Khong lam lai Zalo handoff
- Khong lam lai /app/leads
- Khong lam lai lead detail
- Khong doi ten bang/cot hien co
- Khong xoa migration hien co
- Khong doi Supabase client
- Khong dung mock data thay cho database that

### BUOC 2: LAM MODULE CUSTOMERS

**2.1. Tao trang /app/customers**
- Hien thi danh sach khach hang doc tu bang `customers` trong Supabase
- Moi customer hien thi: ho ten, SDT, email, dia chi, customer_level, ngay tao
- Bam vao customer mo detail

**2.2. Customer detail**
- Hien thi day du thong tin khach hang
- Hien thi danh sach lead lien quan (join tu bang leads)
- Hien thi danh sach order lien quan (join tu bang orders, sau khi co)
- Co nut "Tao don hang" (sau khi co module Orders)

**2.3. Chuyen lead thanh customer**
- Trong lead detail drawer o /app/leads, them nut "Chuyen thanh khach hang"
- Khi bam:
  - Kiem tra xem customer da ton tai theo phone hoac email chua
  - Neu da co: cap nhat lead.customer_id = customer.id, doi lead status thanh "converted"
  - Neu chua co: tao customer moi tu thong tin lead, cap nhat lead.customer_id, doi status thanh "converted"
- Sau khi chuyen, hien thi thong bao thanh cong voi link den customer detail

**2.4. RLS cho customers**
- Authenticated users: SELECT, INSERT, UPDATE
- Anon: chi INSERT (tu public form) va SELECT (tim kiem theo phone truoc insert)
- Khong cho anon doc toan bo danh sach customers

### BUOC 3: LAM MODULE ORDERS

**3.1. Tao trang /app/orders**
- Hien thi danh sach don hang doc tu bang `orders` trong Supabase
- Moi order hien thi: ma order, ten khach, tong tien, trang thai, ngay tao
- Bam vao order mo detail

**3.2. Tao order**
- Tu customer detail: bam "Tao don hang"
- Tu lead detail (lead da converted): bam "Tao don hang"
- Form tao order: chon khach hang, ghi chu, trang thai
- Luu vao bang orders

**3.3. Order detail**
- Hien thi thong tin order (ma, khach hang, trang thai, ngay tao, tong tien)
- Hien thi danh sach order_items
- Cho phep them order item moi
- Cho phep sua order item
- Cho phep xoa order item

**3.4. Order items**
- Moi order item co:
  - product_name (text) - ten san pham/dich vu
  - fulfillment_type (enum) - chi noi bo:
    - `ready_stock` - lay tu kho co san
    - `remake_existing_design` - lam lai mau da tung lam
    - `custom_new_design` - thiet ke moi hoan toan
  - quantity (integer) - so luong
  - unit_price (numeric) - don gia
  - line_total (numeric) - tu tinh = quantity * unit_price
- NHAN MANH: fulfillment_type chi danh cho noi bo sales/xuong truong
- Public form KHONG hoi khach tu chon fulfillment_type
- Khach chi gui nhu cau, sales phan loai sau khi tu van

**3.5. Tinh toan**
- line_total = quantity * unit_price (tinh tu dong khi them/sua order item)
- order.total_amount = tong tat ca line_total cua order
- Cap nhat total_amount moi khi order item thay doi

**3.6. RLS cho orders va order_items**
- Authenticated users: SELECT, INSERT, UPDATE
- Anon: KHONG duoc doc orders hoac order_items
- Them policy ro rang cho tung bang

### BUOC 4: MIGRATION

Neu can them cot moi vao bang hien co hoac tao bang moi:

**4.1. Cot moi cho orders (neu bang orders chua du)**
- Kiem tra bang orders hien co nhung cot nao
- Neu thieu thi them: customer_id, status, total_amount, notes, created_at
- Dung `mcp__supabase__apply_migration` voi mo ta day du

**4.2. Cot moi cho order_items (neu bang order_items chua du)**
- Kiem tra bang order_items hien co nhung cot nao
- Neu thieu thi them: order_id, product_name, fulfillment_type, quantity, unit_price, line_total
- fulfillment_type phai co CHECK constraint hoac default hop le

**4.3. RLS cho bang moi**
- Moi bang moi phai co RLS
- RLS phai restrict: anon khong doc duoc, authenticated doc duoc

### BUOC 5: KIEM TRA

Sau khi lam xong, chay cac test trong `DAY_2_ACCEPTANCE_TESTS.md`:

1. Day 1 van chay (regression test)
2. Chuyen lead thanh customer duoc
3. /app/customers doc database that
4. Customer detail hien thi lead va order lien quan
5. Tao order tu customer hoac lead
6. /app/orders doc database that
7. Order detail co order_items
8. fulfillment_type chi noi bo, khach khong thay
9. line_total va total_amount tinh dung
10. Refresh khong mat du lieu
11. `npm run typecheck` pass
12. `npm run build` pass

### BUOC 6: BAO CAO

Sau khi hoan thanh, bao cao:

1. Cac file da sua/tao
2. Cac migration da tao (ten va noi dung)
3. Routes moi da them
4. Cac test da pass
5. Cac test chua pass (neu co)
6. Huong dan test thu cong tung buoc

---

## THONG TIN BO SUNG

- Ma xuong truong: 2402
- So Zalo: +84939941588 (KHANH CHI)
- Role mac dinh register: pending
- Supabase client: untyped
- UI theme: Dark stone + amber #c9a96e
- Bang `orders` va `order_items` da ton tai trong database (kiem tra cot truoc khi them)
- Bang `customers` da ton tai (kiem tra cot truoc khi them)
- fulfillment_type la truong NOI BO, khong hien thi cho khach hang
