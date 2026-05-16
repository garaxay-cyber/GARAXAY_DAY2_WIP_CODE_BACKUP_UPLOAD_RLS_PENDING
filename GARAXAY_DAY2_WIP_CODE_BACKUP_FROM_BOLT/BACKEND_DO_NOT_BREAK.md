# BACKEND DO NOT BREAK

Day len tiep theo (Day 2, Day 3, ...) PHAI TUAN THU nhung quy tac nay.
Neu phat vi pham, toan bo ung dung se hong va khong the khoi phuc.

---

## KHONG DUOC LAM

1. **Khong rewrite app tu dau.** Chi them/sua module duoc yeu cau.
2. **Khong doi database client.** Dung `@supabase/supabase-js` nhu hien tai.
3. **Khong xoa/doi ten bang/cot hien co.** Neu can thay doi, tao migration them cot moi, khong xoa cot cu.
4. **Khong pha Auth/Register/Login.** Luong dang ky/dang nhap phai van hoat dong.
5. **Khong pha ProtectedRoute.** Internal routes phai van can bang auth.
6. **Khong pha public custom order form.** Form `/custom-order` phai van luu lead vao database.
7. **Khong pha upload anh.** Upload anh vao Supabase Storage phai van hoat dong.
8. **Khong pha Zalo handoff.** Nut nhan Zalo cho KHANH CHI (+84939941588) phai van hoat dong.
9. **Khong pha /app/leads.** Danh sach lead phai van doc tu database.
10. **Khong pha lead detail.** Drawer chi tiet lead phai van mo, hien thi thong tin, anh, trang thai, ghi chu.
11. **Khong dung fake success.** Moi thao tac phai luu doc/ghi database that. Khong bao thanh cong gia.
12. **Khong dung localStorage lam database noi bo.** Du lieu internal ERP phai luu vao Supabase.
13. **Khong dung mock data cho internal ERP.** Neu da co database that thi doc tu database, khong dung data gia.
14. **Khong cho public user tu dang ky lam admin/xuong_truong/xuong_pho.** Role mac dinh khi register la `pending`.
15. **Khong doi env variables.** `VITE_SUPABASE_URL` va `VITE_SUPABASE_ANON_KEY` la cau hinh duy nhat.

---

## PHAI LAM KHI THEM MODULE MOI

1. **Neu can bang/cot moi thi tao migration ro rang.** Dung `mcp__supabase__apply_migration` voi mo ta day du.
2. **Them RLS cho moi bang moi.** Khong duoc bo qua RLS.
3. **RLS phai restrict.** Anon khong duoc doc du lieu noi bo. Authenticated chi doc du lieu duoc phep.
4. **Dung `.maybeSingle()` thay vi `.single()`** cho Supabase queries tra ve 0 hoac 1 row.

---

## PHAI TEST SAU MOI LAN SUA

Sau moi lan sua code, phai chay va kiem tra:

1. `npm run typecheck` pass
2. `npm run build` pass
3. Login van chay (dang nhap duoc)
4. Public form van tao lead (submit `/custom-order` thanh cong)
5. `/app/leads` van thay lead
6. Lead detail van mo (bam vao lead, drawer hien thi)
7. Zalo handoff van chay (nut nhan Zalo mo duoc)
8. Upload anh van hoat dong

Neu bat ky buoc nao that bai, phai sua truoc khi tiep tuc.

---

## THONG TIN QUAN TRONG

- Ma xuong truong: **2402**
- So Zalo tu van: **+84939941588** (KHANH CHI)
- Role mac dinh khi register: **pending**
- Supabase client: untyped (khong dung Database generic)
- UI theme: Dark stone (#0c0a09, #1c1917) + amber accent (#c9a96e)
- Icons: lucide-react
- Routing: React Router v7
