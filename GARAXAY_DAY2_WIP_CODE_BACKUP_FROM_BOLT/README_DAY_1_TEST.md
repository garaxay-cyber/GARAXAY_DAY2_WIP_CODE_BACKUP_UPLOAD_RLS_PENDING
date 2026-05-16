# README - Day 1 Test Guide

## Huong dan test Day 1 cho GARAXAY Operating Platform

Day 1 da hoan thanh. Day la huong dan test tung buoc cho nguoi khong biet code.

---

### Buoc 1: Mo trang chu

1. Mo trinh duyet, vao dia chi web cua app
2. Ban se thay trang chu GARAXAY voi gallery tranh gao
3. Kiem tra: trang chu hien thi dep, co menu dieu huong

### Buoc 2: Vao form dat tranh

1. Bam "Dat Tranh" tren menu hoac vao duong dan `/custom-order`
2. Ban se thay form dat tranh theo yeu cau
3. Kiem tra: form co 4 phan: thong tin lien he, nhu cau, anh tham khao, loi nhan them
4. Kiem tra: KHONG co cau hoi "mua hang co san / dat lai mau / dat moi" (day la viec cua sales)

### Buoc 3: Dien form dat tranh

1. Dien ho ten (vi du: Nguyen Van A)
2. Dien so dien thoai Zalo (vi du: 0901234567)
3. Dien email (khong bat buoc)
4. Dien tinh/thanh nhan hang (khong bat buoc)
5. Dien chu de tranh muon dat (vi du: Chan dung gia dinh)
6. Chon muc dich su dung (vi du: Qua tang)
7. Chon ngan sach du kien (khong bat buoc)

### Buoc 4: Upload anh tham khao

1. Bam vao vung upload anh
2. Chon 1 hoac nhieu anh (jpg, png, webp, toi da 5MB moi anh)
3. Kiem tra: anh hien thi preview nho
4. Bam X de xoa anh neu can

### Buoc 5: Gui form

1. Bam nut "Gui Yeu Cau Dat Tranh"
2. Cho xu ly (1-3 giay)
3. Kiem tra: hien thi thong bao "Da ghi nhan yeu cau!"
4. Kiem tra: hien thi ma yeu cau (8 ky tu)
5. Kiem tra: KHONG hien thi "Loi khong xac dinh"

### Buoc 6: Kiem tra nut Zalo

1. Sau khi gui thanh cong, ban se thay nut "Nhan Zalo cho KHANH CHI"
2. Bam nut nay
3. Kiem tra: trinh duyet mo Zalo chat voi so 0939941588
4. Kiem tra: noi dung tin nhan da duoc sao chep vao clipboard
5. Dan noi dung vao Zalo va gui
6. Kiem tra: noi dung tin nhan co ghi "Nguon: GARAXAY Webapp"
7. Kiem tra: noi dung co day du thong tin khach va nhu cau

### Buoc 7: Tao tai khoan noi bo

1. Vao duong dan `/register`
2. Dien ho ten, email, mat khau (toi thieu 6 ky tu)
3. Dien ma xuong truong: **2402**
4. Bam "Dang Ky"
5. Kiem tra: hien thi "Dang ky thanh cong!"
6. Kiem tra: thong bao tai khoan duoc tao voi quyen pending (cho duyet)

### Buoc 8: Dang nhap

1. Vao duong dan `/login`
2. Dien email va mat khau vua tao
3. Dien ma xuong truong: **2402**
4. Bam "Dang Nhap"
5. Kiem tra: chuyen sang trang Dashboard

### Buoc 9: Xem danh sach leads

1. Sau khi dang nhap, bam "Leads" tren menu ben trai
2. Kiem tra: danh sach leads hien thi
3. Kiem tra: thay lead vua gui tu form public (ten khach, SDT, nhu cau)

### Buoc 10: Xem chi tiet lead

1. Bam vao mot lead trong danh sach
2. Kiem tra: drawer chi tiet mo tu ben phai
3. Kiem tra: hien thi day du thong tin khach (ho ten, SDT, email, dia chi)
4. Kiem tra: hien thi nhu cau dat tranh
5. Kiem tra: hien thi anh tham khao (neu co upload)
6. Kiem tra: hien thi trang thai lead (new, contacted, consulting, etc.)

### Buoc 11: Doi trang thai lead

1. Trong drawer chi tiet, bam vao dropdown trang thai
2. Chon trang thai moi (vi du: "Da lien he")
3. Bam "Luu thay doi"
4. Kiem tra: trang thai duoc cap nhat

### Buoc 12: Ghi chu noi bo

1. Trong drawer chi tiet, viet ghi chu vao o "Ghi chu noi bo"
2. Bam "Luu thay doi"
3. Kiem tra: ghi chu duoc luu

### Buoc 13: Copy noi dung tu van

1. Trong drawer chi tiet, bam "Copy noi dung tu van"
2. Kiem tra: hien thi "Da sao chep!"
3. Mo mot ung dung khac, dan (Ctrl+V / Cmd+V)
4. Kiem tra: noi dung day du thong tin lead

### Buoc 14: Mo Zalo tu van

1. Trong drawer chi tiet, bam "Mo Zalo tu van"
2. Kiem tra: trinh duyet mo Zalo chat
3. Kiem tra: noi dung da duoc copy vao clipboard

### Buoc 15: Refresh trang

1. Bam F5 hoac refresh trinh duyet
2. Dang nhap lai neu can
3. Vao /app/leads
4. Kiem tra: lead van con, du lieu khong mat

---

## Cac route hoat dong o Day 1

| Route | Chuc nang |
|-------|----------|
| `/` | Trang chu public |
| `/gallery` | Gallery tranh |
| `/catalogue` | Catalogue san pham |
| `/custom-order` | Form dat tranh |
| `/contact` | Form lien he |
| `/login` | Dang nhap |
| `/register` | Dang ky |
| `/app/dashboard` | Dashboard noi bo |
| `/app/leads` | Quan ly leads |
| `/app/orders` | Placeholder |
| `/app/workshop` | Placeholder |
| `/app/tasks` | Placeholder |
| `/app/inventory` | Placeholder |
| `/app/logistics` | Placeholder |
| `/app/finance` | Placeholder |
| `/app/reports` | Placeholder |
| `/app/settings` | Placeholder |

## Thong tin ket noi

- Ma xuong truong: **2402**
- So Zalo tu van: **+84939941588** (KHANH CHI)
- Role mac dinh khi dang ky: **pending** (cho duyet)
