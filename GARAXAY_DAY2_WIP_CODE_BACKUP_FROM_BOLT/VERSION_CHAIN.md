# VERSION CHAIN - GARAXAY Operating Platform

## Tag Convention

Moi version duoc danh dau bang git tag khi hoan thanh va on dinh.

---

## DAY_1_STABLE_PUBLIC_AUTH_LEADS_ZALO

**Hoan thanh**: Day 1
**Noi dung**:
- Public Home/Gallery/Catalogue
- Custom Order form (luu lead + upload anh + Zalo handoff)
- Contact form (luu lead)
- Upload anh tham khao cho lead (Supabase Storage)
- Zalo handoff toi KHANH CHI (+84939941588)
- Register (role = pending)
- Login (email/password + workshop code 2402)
- Protected internal routes
- /app/dashboard
- /app/leads (danh sach + detail drawer)
- Lead detail: trang thai, ghi chu noi bo, anh, Zalo

**Database**: 22 bang, RLS cho tat ca, Storage bucket lead-attachments

---

## DAY_2_STABLE_CUSTOMERS_ORDERS_ITEMS

**Hoan thanh**: Day 2
**Noi dung**:
- Chuyen lead thanh customer (tu lead detail)
- /app/customers (danh sach + detail drawer)
- Customer detail: leads lien quan, orders lien quan
- Tao don hang tu customer hoac lead
- /app/orders (danh sach + detail drawer)
- Order detail: thong tin don, khach hang, tai chinh, items
- Order items CRUD (them, sua, xoa nhieu item)
- fulfillment_type chi noi bo (ready_stock/remake/custom)
- line_total = quantity * unit_price (tu dong)
- total_amount = tong line_total (tu dong)
- design_required, production_required (tu dong theo fulfillment_type)
- Upload anh cho lead (ca anon va authenticated)

**Fixes**:
- Storage RLS: them INSERT policy cho authenticated users
- Storage RLS: them path restriction `name LIKE 'leads/%'`
- Order detail: bo sung thong tin day du
- Order items: sua bug item_description, them cac truong moi
- Orders table: them priority, sales_channel, deposit_amount, updated_at
- Order items table: them item_description, design_required, production_required, custom_requirements, packaging_requirements, delivery_requirements, status

**Migrations**:
- day2_add_fulfillment_type_check
- day2_add_order_delete_policies
- day2_fix_add_orders_and_items_columns
- fix_lead_attachments_storage_rls
- fix_lead_attachments_storage_authenticated_insert

---

## DAY_3_INVENTORY_FOUNDATION (chua hoan thanh)

**Ke hoach**: Day 3
**Noi dung**:
- /app/inventory hoat dong that
- Inventory items CRUD
- Inventory locations CRUD
- Product templates / mau san pham
- Design files co ban
- Staff/profiles management co ban
- Order item link inventory_item hoac product_template
- Khong tu dong tru kho khi chi tao order_item

---

## Quy tac version

1. Moi Day hoan thanh duoc danh tag stable
2. Khong bao gio sua tag da phat hanh
3. Neu can fix, tao tag fix rieng (VD: DAY_2_FIX_STORAGE_RLS)
4. Truoc khi bat dau Day moi, chay tat ca regression test cua cac Day truoc
5. Neu regression that bai, fix truoc khi tiep tuc
