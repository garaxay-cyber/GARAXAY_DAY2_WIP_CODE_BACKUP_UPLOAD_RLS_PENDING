# REGRESSION TESTS MUST PASS - GARAXAY Operating Platform

Sau moi lan sua code, TAT CA cac test duoi day PHAI PASS.
Neu bat ky test nao that bai, phai sua truoc khi tiep tuc.

---

## Day 1 Regression

### R1. Public custom order form
1. Mo `/custom-order`
2. Dien form (ho ten, SDT, chu de tranh)
3. Upload 1 anh jpg/png
4. Submit thanh cong
5. Hien thi ma yeu cau
6. KHONG co loi "Missing Supabase environment variables"
7. KHONG co loi "new row violates row-level security policy"

### R2. Upload anh
1. Trong form `/custom-order`, upload 1 anh
2. Anh hien thi preview
3. Submit thanh cong
4. Vao `/app/leads`, mo lead detail, thay anh

### R3. Upload anh khi da login
1. Dang nhap vao he thong
2. Mo `/custom-order`
3. Upload 1 anh
4. Submit thanh cong
5. KHONG co loi RLS

### R4. Zalo handoff
1. Sau khi submit `/custom-order` thanh cong
2. Thay nut "Nhan Zalo cho KHANH CHI"
3. Bam nut -> mo Zalo chat
4. Noi dung tin nhan co ghi "Nguon: GARAXAY Webapp"

### R5. Login
1. Vao `/login`
2. Dang nhap voi tai khoan da co
3. Ma xuong truong: 2402
4. Chuyen sang Dashboard

### R6. /app/leads
1. Vao `/app/leads`
2. Danh sach lead hien thi (doc tu database that)
3. Bam vao lead -> drawer chi tiet mo
4. Thay thong tin khach, nhu cau, anh, trang thai

### R7. Lead detail
1. Mo lead detail
2. Doi trang thai lead
3. Bam "Luu thay doi"
4. Ghi chu noi bo
5. Bam "Copy noi dung tu van" -> copy thanh cong
6. Bam "Mo Zalo tu van" -> mo Zalo chat

---

## Day 2 Regression

### R8. Chuyen lead thanh customer
1. Vao `/app/leads`
2. Mo lead detail
3. Bam nut "Chuyen thanh khach hang"
4. Lead status cap nhat thanh "converted"
5. Customer duoc tao hoac lien ket

### R9. /app/customers
1. Vao `/app/customers`
2. Danh sach khach hang hien thi (doc tu database that)
3. Mo customer detail
4. Hien thi leads va orders lien quan

### R10. Tao order tu customer
1. Mo customer detail
2. Bam "Tao don hang"
3. Form tao order hien thi
4. Luu thanh cong

### R11. /app/orders
1. Vao `/app/orders`
2. Danh sach don hang hien thi (doc tu database that)
3. Mo order detail
4. Hien thi day du: thong tin don, khach hang, tai chinh, items

### R12. Order items CRUD
1. Mo order detail
2. Them 3 order items voi 3 fulfillment_type khac nhau
3. line_total = quantity * unit_price cho tung item
4. total_amount = tong line_total
5. Sua item -> line_total va total_amount cap nhat
6. Xoa item -> total_amount cap nhat
7. Refresh trang -> tat ca items van con

### R13. fulfillment_type chi noi bo
1. fulfillment_type chi hien thi trong internal ERP
2. Public form `/custom-order` KHONG hoi khach tu chon fulfillment_type
3. Khach khong thay truong nay

---

## Build Regression

### R14. Typecheck
1. `npm run typecheck` pass

### R15. Build
1. `npm run build` pass
2. Khong co loi TypeScript
3. Khong co loi Vite build
