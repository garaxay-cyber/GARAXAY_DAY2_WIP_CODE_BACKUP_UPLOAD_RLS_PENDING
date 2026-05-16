# GARAXAY Operating Platform — Product Specification

## Mô Hình Kinh Doanh

GARAXAY là thương hiệu **tranh gạo rang xay cá nhân hóa** hoạt động theo mô hình **Xưởng + Điểm Bán**:

- **Xưởng sản xuất**: Thực hiện toàn bộ quy trình từ nhận nguyên liệu, sản xuất, kiểm tra chất lượng đến đóng gói.
- **Điểm bán / Sales**: Tiếp nhận yêu cầu khách hàng qua nhiều kênh (Zalo, Facebook, website, giới thiệu trực tiếp), chuyển đổi thành đơn hàng, theo dõi giao hàng.

## Cấu Trúc App

### Public Website (chưa đăng nhập)
| Route | Mô tả |
|-------|-------|
| `/` | Trang chủ — định vị thương hiệu, hero section |
| `/gallery` | Gallery các tác phẩm đã làm |
| `/catalogue` | Danh mục mẫu sẵn có / từng làm |
| `/custom-order` | Form đặt tranh theo yêu cầu |
| `/contact` | Form liên hệ tư vấn |

### Internal ERP (sau đăng nhập)
| Route | Module |
|-------|--------|
| `/app/dashboard` | Dashboard tổng quan |
| `/app/leads` | Quản lý leads / khách tiềm năng |
| `/app/orders` | Quản lý đơn hàng |
| `/app/workshop` | Quản lý xưởng & quy trình |
| `/app/tasks` | Công việc xưởng |
| `/app/inventory` | Kho nguyên vật liệu |
| `/app/logistics` | Vận chuyển / giao nhận |
| `/app/finance` | Tài chính thu chi |
| `/app/reports` | Báo cáo phân tích |
| `/app/settings` | Cài đặt hệ thống |

## Roles Hệ Thống

| Role | Mô tả |
|------|-------|
| `admin` | Toàn quyền |
| `xuong_truong` | Trưởng xưởng — quản lý sản xuất, nhân sự xưởng |
| `xuong_pho` | Phó xưởng — hỗ trợ trưởng xưởng |
| `part_time` | Nhân viên làm theo giờ tại xưởng |
| `shipper` | Nhân viên giao hàng |
| `sales` | Nhân viên kinh doanh |
| `viewer` | Chỉ xem — khách mời, kế toán bên ngoài |

## Quy Trình Cốt Lõi

```
Khách liên hệ
    → Lead tạo trong hệ thống
    → Tư vấn & báo giá
    → Khách xác nhận → Order được tạo
    → Phân công Tasks cho xưởng
    → Xuất vật tư từ kho
    → Sản xuất + Kiểm QC
    → Đóng gói
    → Bàn giao Shipper
    → Giao đến khách
    → Ghi nhận thanh toán
    → Chăm sóc sau bán
```

## Loại Sản Phẩm

1. **ready_stock**: Hàng có sẵn — lấy từ kho, không cần sản xuất mới
2. **remake_existing_design**: Làm lại theo mẫu cũ — dùng template có sẵn
3. **custom_new_design**: Thiết kế hoàn toàn mới theo yêu cầu khách
