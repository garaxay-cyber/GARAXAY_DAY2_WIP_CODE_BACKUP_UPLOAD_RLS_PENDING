# PROMPT DAY 3 - INVENTORY / PRODUCT TEMPLATES / DESIGN FILES / STAFF FOUNDATION

Copy toan bo noi dung duoi day va dan vao Bolt moi de bat dau Day 3.

---

## PROMPT

Ban la AI tiep tuc phat trien GARAXAY Operating Platform. Day la Day 3.

### BUOC 0: DOC TAI LIEU TRUOC

Doc cac file sau truoc khi bat dau:
1. `TOM_TAT_DU_AN_CHO_AI.md` - Tom tat du an, kien truc, database, luong kinh doanh
2. `BACKEND_DO_NOT_BREAK.md` - Nhung quy tac tuyet doi khong duoc pha
3. `KNOWN_ERRORS_AND_FIXES.md` - Cac loi da gap va cach sua
4. `REGRESSION_TESTS_MUST_PASS.md` - Cac test regression phai pass
5. `DAY_3_ACCEPTANCE_TESTS.md` - Cac test case phai pass khi Day 3 hoan thanh

Khong scan toan bo repo neu khong can. Chi doc cac file tren va cac file lien quan den module can lam.

### BUOC 1: KHONG LAM LAI DAY 1 VA DAY 2

Day 1 va Day 2 da hoan thanh va dang chay on dinh. KHONG:
- Khong lam lai Auth/Register/Login
- Khong lam lai public custom order form
- Khong lam lai upload anh (ca anon va authenticated)
- Khong lam lai Zalo handoff
- Khong lam lai /app/leads va lead detail
- Khong lam lai /app/customers va customer detail
- Khong lam lai /app/orders va order detail + order items
- Khong doi ten bang/cot hien co
- Khong xoa migration hien co
- Khong doi Supabase client
- Khong dung mock data thay cho database that
- Khong pha Storage RLS cho lead-attachments

### BUOC 2: LAM MODULE INVENTORY

**2.1. Tao trang /app/inventory**
- Hien thi danh sach inventory_items doc tu bang `inventory_items` trong Supabase
- Moi item hien thi: ten, loai (raw_material/finished_product/semi_finished), don vi, so luong hien tai, gia von, vi tri, trang thai
- Bam vao item mo detail

**2.2. Inventory item detail**
- Hien thi day du thong tin vat tu
- Hien thi lich su giao dich (inventory_transactions lien quan)
- Cho phep sua thong tin
- Cho phep dieu chinh so luong (tao inventory_transaction)

**2.3. Inventory locations**
- Hien thi danh sach inventory_locations
- Moi location hien thi: ten, loai (warehouse/workshop), xuong lien ket
- Cho phep them/sua location

**2.4. RLS cho inventory**
- Authenticated users: SELECT, INSERT, UPDATE
- Anon: KHONG duoc doc inventory

### BUOC 3: PRODUCT TEMPLATES / MAU SAN PHAM

**3.1. Su dung work_templates hoac tao bang moi**
- Kiem tra bang work_templates hien co
- Neu du: mo rong de lam mau san pham
- Neu khong du: tao bang product_templates

**3.2. Product template CRUD**
- Hien thi danh sach mau san pham
- Moi mau hien thi: ten, mo ta, thoi gian chuan, checklist
- Cho phep them/sua/xoa mau

**3.3. Link voi order items**
- Order item co the chon product_template
- Khi chon, tu dong dien item_name, item_description

### BUOC 4: DESIGN FILES CO BAN

**4.1. Storage bucket cho design files**
- Tao bucket `design-files` (private, authenticated only)
- RLS: authenticated INSERT/SELECT/UPDATE/DELETE

**4.2. Design files table**
- Tao bang `design_files` neu chua co
- Fields: id, order_item_id, file_name, file_path, file_url, mime_type, size_bytes, uploaded_by, created_at

**4.3. Upload design file**
- Trong order item detail, cho phep upload design file
- Hien thi danh sach design files lien quan

### BUOC 5: STAFF/PROFILES MANAGEMENT CO BAN

**5.1. Trang quan ly nhan vien**
- Hien thi danh sach profiles (chi admin/xuong_truong moi thay duoc)
- Moi profile hien thi: ten, email, role, trang thai
- Cho phep doi role (chi admin/xuong_truong)

**5.2. RLS cho profiles**
- User chi doc/sua profile cua chinh minh
- Admin/xuong_truong doc duoc tat ca profiles
- Admin/xuong_truong doi role duoc

### BUOC 6: MIGRATION

Neu can them bang/cot moi:
- Dung `mcp__supabase__apply_migration` voi mo ta day du
- Moi bang moi phai co RLS
- RLS phai restrict: anon khong doc duoc, authenticated doc duoc

### BUOC 7: KIEM TRA

Sau khi lam xong, chay cac test trong `DAY_3_ACCEPTANCE_TESTS.md`:
1. Day 1 regression pass
2. Day 2 regression pass
3. Upload anh pass (ca chua login va da login)
4. /app/inventory hoat dong that
5. Inventory items CRUD
6. Inventory locations
7. Product templates
8. Design files
9. Staff management
10. Order item link inventory
11. Khong tu dong tru kho
12. `npm run typecheck` pass
13. `npm run build` pass

### BUOC 8: BAO CAO

Sau khi hoan thanh, bao cao:
1. Cac file da sua/tao
2. Cac migration da tao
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
- Bang `inventory_items` va `inventory_locations` da ton tai (kiem tra cot truoc khi them)
- Bang `work_templates` da ton tai va co seed data (6 mau)
- Bang `inventory_transactions` da ton tai
- fulfillment_type chi noi bo, khach khong thay
- KHONG tu dong tru kho khi tao order_item
- Tru kho chi khi co lenh dieu chinh rieng (inventory_transaction)
