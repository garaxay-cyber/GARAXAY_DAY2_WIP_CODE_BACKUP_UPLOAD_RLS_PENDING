/*
  # GARAXAY Seed Data

  Inserts the minimum required seed data:
  - 1 workshop
  - 1 inventory location
  - 6 transaction categories
  - 6 work templates
  - 1 cash account
*/

-- Workshop
INSERT INTO workshops (id, name, address)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Xưởng GARAXAY Trung Tâm',
  'TP. Hồ Chí Minh, Việt Nam'
)
ON CONFLICT (id) DO NOTHING;

-- Inventory Location
INSERT INTO inventory_locations (id, name, location_type, workshop_id)
VALUES (
  '00000000-0000-0000-0000-000000000010',
  'Kho Trung Tâm',
  'warehouse',
  '00000000-0000-0000-0000-000000000001'
)
ON CONFLICT (id) DO NOTHING;

-- Transaction Categories
INSERT INTO transaction_categories (id, name, category_type, group_name)
VALUES
  ('00000000-0000-0000-0000-000000000020', 'Thu khách hàng', 'income', 'sales'),
  ('00000000-0000-0000-0000-000000000021', 'Chi vật tư', 'expense', 'inventory'),
  ('00000000-0000-0000-0000-000000000022', 'Chi giao hàng', 'expense', 'logistics'),
  ('00000000-0000-0000-0000-000000000023', 'Chi gia công', 'expense', 'workshop'),
  ('00000000-0000-0000-0000-000000000024', 'Chi lương part-time', 'expense', 'payroll'),
  ('00000000-0000-0000-0000-000000000025', 'Chi đóng gói', 'expense', 'workshop')
ON CONFLICT (id) DO NOTHING;

-- Work Templates
INSERT INTO work_templates (id, name, description, standard_duration_minutes, allow_parallel)
VALUES
  ('00000000-0000-0000-0000-000000000030', 'Tư vấn khách hàng', 'Tư vấn nhu cầu và tư vấn sản phẩm phù hợp cho khách', 30, false),
  ('00000000-0000-0000-0000-000000000031', 'Thiết kế mẫu', 'Thiết kế mẫu tranh theo yêu cầu khách hàng', 120, false),
  ('00000000-0000-0000-0000-000000000032', 'Sản xuất', 'Thực hiện sản xuất sản phẩm tại xưởng', 240, true),
  ('00000000-0000-0000-0000-000000000033', 'Kiểm chất lượng', 'Kiểm tra chất lượng thành phẩm trước khi giao', 30, false),
  ('00000000-0000-0000-0000-000000000034', 'Giao hàng', 'Đóng gói và giao hàng đến khách hàng', 60, true),
  ('00000000-0000-0000-0000-000000000035', 'Chăm sóc sau bán', 'Liên hệ khách sau khi nhận hàng, thu thập phản hồi', 20, false)
ON CONFLICT (id) DO NOTHING;

-- Cash Account
INSERT INTO cash_accounts (id, name, account_type, current_balance)
VALUES (
  '00000000-0000-0000-0000-000000000040',
  'Quỹ tiền mặt xưởng',
  'cash',
  0
)
ON CONFLICT (id) DO NOTHING;
