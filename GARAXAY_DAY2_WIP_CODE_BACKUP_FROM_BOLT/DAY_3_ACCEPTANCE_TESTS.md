# DAY 3 ACCEPTANCE TESTS - INVENTORY / PRODUCT TEMPLATES / DESIGN FILES / STAFF FOUNDATION

Day 3 chi duoc xem la DAT neu tat ca cac test duoi day pass.
Neu bat ky test nao that bai, phai sua truoc khi bao cao hoan thanh.

---

## TEST A: Day 1 Regression

### A1. Public custom order form
1. Mo `/custom-order`
2. Dien form
3. Upload 1 anh
4. Submit thanh cong
5. KHONG co loi RLS

### A2. Upload anh (ca chua login va da login)
1. Chua login: upload anh thanh cong
2. Da login: upload anh thanh cong

### A3. Zalo handoff
1. Nut Zalo van hoat dong
2. Mo Zalo chat thanh cong

### A4. Login + /app/leads
1. Dang nhap duoc
2. /app/leads hien thi danh sach
3. Lead detail mo duoc

---

## TEST B: Day 2 Regression

### B1. Chuyen lead thanh customer
1. Mo lead detail
2. Bam "Chuyen thanh khach hang"
3. Customer duoc tao/lien ket

### B2. /app/customers
1. Danh sach khach hang hien thi
2. Customer detail mo duoc

### B3. /app/orders + order items
1. Danh sach don hang hien thi
2. Order detail mo duoc voi day du thong tin
3. Them 3 order items thanh cong
4. Sua/xoa item thanh cong
5. total_amount tinh dung

---

## TEST C: Day 3 - Inventory

### C1. /app/inventory hoat dong that
1. Vao `/app/inventory`
2. Danh sach inventory_items hien thi (doc tu database that)
3. Khong dung mock data

### C2. Inventory items CRUD
1. Them inventory item moi
2. Sua inventory item
3. Xoa inventory item
4. Refresh van con

### C3. Inventory locations
1. Danh sach inventory_locations hien thi
2. Them/sua location
3. Location co lien ket workshop

### C4. Product templates / mau san pham
1. Co product_templates table hoac su dung work_templates
2. Danh sach mau san pham hien thi
3. Them/sua mau san pham

### C5. Design files co ban
1. Co design_files table hoac storage bucket
2. Upload design file
3. Xem design file trong order item hoac product template

### C6. Staff/profiles management co ban
1. /app/settings hoac trang rieng hien thi danh sach staff
2. Xem profile cua nhan vien
3. Doi role (chi admin/xuong_truong)

### C7. Order item link inventory
1. Order item co the chon inventory_item tu danh sach
2. Khong tu dong tru kho khi chi tao order_item
3. Tru kho chi khi co lenh rieng (Day 4+)

---

## TEST D: Data Integrity

### D1. Refresh khong mat du lieu
1. Tao inventory item moi
2. Refresh trang
3. Item van con

### D2. RLS cho inventory
1. Anon khong doc duoc inventory_items
2. Authenticated users doc duoc inventory_items

### D3. Khong tu dong tru kho
1. Tao order item voi fulfillment_type = ready_stock
2. inventory_item.current_quantity KHONG thay doi
3. Chi tao inventory_transaction khi co lenh rieng

---

## TEST E: Build

### E1. Typecheck
1. `npm run typecheck` pass

### E2. Build
1. `npm run build` pass
