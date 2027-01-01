# Thiệp Cưới Online — Tông Xanh Dương & Trắng (Prototype)

Trang thiệp cưới online hiện đại, nhẹ nhàng thanh thoát theo phong cách fine-art **Xanh dương & Trắng**, lấy cảm hứng từ các mẫu thiệp cưới Việt Nam nổi bật gần đây (hiệu ứng mở phong bì dấu sáp xanh, cánh hoa bay nhẹ, lịch tháng đánh dấu ngày cưới, đếm ngược, bản đồ chỉ đường, hộp mừng cưới **VietQR**, xác nhận tham dự RSVP).

Mã nguồn hoàn toàn tĩnh (**HTML + CSS + JS**, không cần server hay build step), sẵn sàng lưu trên **GitHub** và phát hành miễn phí bằng **GitHub Pages**. Bộ font tiếng Việt (**Playfair Display + Lora + Be Vietnam Pro**) được nhúng trực tiếp trong `assets/fonts/` để hiển thị sắc nét trên mọi thiết bị, không lo lỗi font khi mất mạng hoặc xem trên Windows.

## Cấu trúc thư mục

```text
wedding-invitation/
├── index.html                 # Giao diện chế độ Khách & ngăn Quản trị
├── styles.css                 # Hệ màu xanh dương – trắng, hiệu ứng & responsive
├── app.js                     # Logic thiệp cưới, nhạc Web Audio, VietQR, Admin CRUD
├── data/
│   └── wedding-config.json    # File dữ liệu duy nhất của thiệp cưới
└── assets/
    ├── fonts/                 # Font tiếng Việt nhúng sẵn (.woff2 + fonts.css)
    ├── images/                # Ảnh cưới (6 ảnh mẫu AI tối ưu)
    └── music/                 # Nơi thả file nhạc nền .mp3 thật của bạn
```

## 2 Chế độ sử dụng

1. **Chế độ Khách (Guest Mode)**
   - Hiệu ứng mở phong bì có dấu sáp chữ lồng (`Q & T`) và tự động bật nhạc nền dịu nhẹ.
   - Hỗ trợ cá nhân hóa tên từng khách mời qua đường link: `?guest=Anh%20Minh%20%26%20Gia%20đình`.
   - Đếm ngược thời gian thực, lịch tháng đánh dấu ngày cưới, tải lịch `.ics`, Google Maps chỉ đường.
   - Album ảnh có Lightbox phóng to.
   - Hộp mừng cưới tích hợp **VietQR** tự động cho cả Nhà Trai & Nhà Gái, sao chép số tài khoản 1 chạm.
   - Thẻ **Lời mời & Cảm ơn** trang nhã ở cuối trang.

2. **Chế độ Quản trị (Admin Mode)**
   - Nhấn nút **Quản trị** (góc trên phải hoặc nút tròn góc dưới phải) — hoặc truy cập `?admin=1`.
   - Mã PIN mặc định bản prototype: `2026` (hoặc nhấn **"Vào nhanh bản Demo"**).
   - Chỉnh sửa **trực tiếp (live preview)**: tên cặp đôi, bố mẹ hai bên, lời mời/cảm ơn cuối trang, ngày giờ cưới, địa điểm, thay ảnh cưới/album (upload hoặc URL), đổi nhạc nền (3 giai điệu có sẵn, upload MP3, hoặc dán link), thay thông tin ngân hàng/mã QR, tạo link mời riêng cho từng khách, và tải file `wedding-config.json`.

## Cách xem trên máy tính Windows (`F:\000.Emmmm\wedding-invitation`)

1. Giải nén (hoặc `git clone`) toàn bộ thư mục vào `F:\000.Emmmm\wedding-invitation`.
2. Mở file `index.html` trực tiếp bằng Chrome/Edge — hoặc mở terminal tại thư mục đó và chạy:
   ```powershell
   python -m http.server 4173
   ```
   rồi mở `http://localhost:4173` trên trình duyệt (khuyên dùng khi kiểm thử đọc `data/wedding-config.json`).

## Cách triển khai đơn giản lên GitHub Pages

1. Tạo 1 repository mới trên GitHub (ví dụ: `thiep-cuoi-online`) và đẩy toàn bộ thư mục này lên nhánh `main`.
2. Vào **Settings → Pages → Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → nhấn **Save**.
3. Sau 1–2 phút, thiệp cưới sẽ hoạt động tại `https://<ten-github>.github.io/thiep-cuoi-online/`.
