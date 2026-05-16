# DAY 2 ACCEPTANCE TESTS

Day 2 chi duoc xem la DAT neu tat ca cac test duoi day pass.
Neu bat ky test nao that bai, phai sua truoc khi bao cao hoan thanh.

---

## TEST A: Day 1 van chay (REGRESSION)

### A1. Public custom order form
1. Mo `/custom-order`
2. Dien form (ho ten, SDT, chu de tranh)
3. Upload 1 anh
4. Submit
5. Phai thanh cong that, khong co "Loi khong xac dinh"
6. Hien thi ma yeu cau

### A2. Upload anh
1. Trong form `/custom-order`, upload 1 anh jpg/png nho
2. Anh hien thi preview
3. Submit thanh cong
4. Vao `/app/leads`, mo lead detail, thay anh

### A3. Zalo handoff
1. Sau khi submit `/custom-order` thanh cong
2. Thay nut "Nhan Zalo cho KHANH CHI"
3. Bam nut -> mo Zalo chat
4. Noi dung tin nhan co ghi "Nguon: GARAXAY Webapp"

### A4. Login
1. Vao `/login`
2. Dang nhap voi tai khoan da co
3. Ma xuong truong: 2402
4. Chuyen sang Dashboard

### A5. /app/leads
1. Vao `/app/leads`
2. Danh sach lead hien thi
3. Bam vao lead -> drawer chi tiet mo
4. Thay thong tin khach, nhu cau, anh, trang thai

### A6. Lead detail
1. Mo lead detail
2. Doi trang thai lead
3. Bam "Luu thay doi"
4. Ghi chu noi bo
5. Bam "Copy noi dung tu van" -> copy thanh cong
6. Bam "Mo Zalo tu van" -> mo Zalo chat

### A7. Build
1. `npm run typecheck` pass
2. `npm run build` pass

---

## TEST B: Day 2 - Customers

### B1. Chuyen lead thanh customer
1. Vao `/app/leads`
2. Mo lead detail
3. Bam nut "Chuyen thanh khach hang"
4. Neu customer da ton tai (cung SDT/email) thi link lead vao customer do
5. Neu chua co thi tao customer moi
6. Lead status cap nhat thanh "converted"

### B2. Trang /app/customers
1. Vao `/app/customers`
2. Danh sach khach hang hien thi (doc tu database that)
3. Khong dung mock data
4. Mo customer detail
5. Hien thi thong tin khach hang
6. Hien thi danh sach lead lien quan
7. Hien thi danh sach order lien quan (neu co)

### B3. Anon khong doc duoc customers
1. Mo trinh duyet khong dang nhap
2. Thu truy cap `/app/customers` -> redirect ve login
3. Thu goi API customers truc tiep bang anon key -> bi tu choi (RLS)

---

## TEST C: Day 2 - Orders

### C1. Tao order tu customer
1. Vao `/app/customers`
2. Mo customer detail
3. Bam "Tao don hang"
4. Form tao order hien thi
5. Dien thong tin order
6. Luu thanh cong

### C2. Tao order tu converted lead
1. Vao `/app/leads`
2. Mo lead da chuyen thanh customer
3. Bam "Tao don hang"
4. Order duoc tao lien ket voi customer va lead

### C3. Trang /app/orders
1. Vao `/app/orders`
2. Danh sach don hang hien thi (doc tu database that)
3. Mo order detail
4. Hien thi thong tin order
5. Hien thi danh sach order_items

### C4. Order items
1. Mo order detail
2. Them order item moi
3. Chon fulfillment_type: ready_stock / remake_existing_design / custom_new_design
4. Dien quantity va unit_price
5. line_total tu tinh = quantity * unit_price
6. order.total_amount = tong line_total cua tat ca order_items

### C5. fulfillment_type la noi bo
1. fulfillment_type chi hien thi trong internal ERP
2. Public form `/custom-order` KHONG hoi khach tu chon fulfillment_type
3. Khach khong thay truong nay

### C6. Sua/xoa order items
1. Mo order detail
2. Sua quantity hoac unit_price cua order item
3. line_total cap nhat
4. total_amount cap nhat
5. Xoa order item
6. total_amount cap nhat

---

## TEST D: Data integrity

### D1. Refresh khong mat du lieu
1. Tao order moi
2. Refresh trang (F5)
3. Order van con
4. Order items van con

### D2. RLS cho orders
1. Anon khong doc duoc orders
2. Anon khong doc duoc order_items
3. Authenticated users doc duoc orders cua minh

### D3. Tinh toan chinh xac
1. Order co 2 items: item1 (qty=2, price=500000), item2 (qty=1, price=1500000)
2. line_total item1 = 1000000
3. line_total item2 = 1500000
4. total_amount = 2500000

---

## TEST E: Build

### E1. Typecheck
1. `npm run typecheck` pass

### E2. Build
1. `npm run build` pass
2. Khong co loi TypeScript
3. Khong co loi Vite build
