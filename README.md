# Thiệp Cưới Online — Văn Quyết & Quỳnh Duyên

Trang thiệp cưới online tông **Xanh dương & Trắng** thanh thoát, tối ưu hiển thị trên điện thoại và máy tính, triển khai miễn phí trên **GitHub Pages**.

- **Trang web live:** `https://zinquytlove.github.io/wedding/`
- **Font tiếng Việt nhúng sẵn** (`assets/fonts/`): **Lora + Be Vietnam Pro** (file đầy đủ bảng mã Unicode tiếng Việt, không bị tách subset hay lệch dấu).

## Cấu trúc thư mục

```text
wedding-invitation/
├── index.html                 # Giao diện khách mời & ngăn quản trị ẩn
├── styles.css                 # Hệ màu xanh dương – trắng, hiệu ứng & responsive
├── app.js                     # Logic thiệp, nhạc nền, VietQR, xác thực PBKDF2-SHA256
├── data/
│   └── wedding-config.json    # Dữ liệu cấu hình chính của thiệp cưới
└── assets/
    ├── fonts/                 # Font tiếng Việt nhúng sẵn (.woff2 + fonts.css)
    ├── images/                # Ảnh cưới (thay trực tiếp tại đây khi có ảnh thật)
    └── music/                 # Nơi thả file nhạc nền .mp3 thật
```

## Truy cập chế độ Quản trị (đã ẩn khỏi khách mời)

Giao diện khách mời hoàn toàn không hiển thị nút quản trị hay thông tin mật khẩu. Để mở màn hình đăng nhập quản trị:
- Thêm **`?admin=1`** vào cuối đường dẫn (ví dụ: `https://zinquytlove.github.io/wedding/?admin=1`), **hoặc** chạm nhanh 5 lần vào chữ lồng `Q & D` ở cuối trang.
- Mật khẩu quản trị được bảo vệ bằng hàm băm một chiều **PBKDF2-HMAC-SHA256** (có salt ngẫu nhiên, 100.000 vòng lặp) — không lưu mật khẩu gốc trong mã nguồn.

## Khi có ảnh cưới & nhạc thật

1. Nén ảnh gọn (< 300 KB/ảnh) và chép vào `assets/images/` (giữ nguyên tên file cũ nếu muốn thay nhanh: `hero-couple.jpg`, `groom.jpg`, `bride.jpg`, `gallery-coast.jpg`, `gallery-rings.jpg`, `gallery-venue.jpg`), hoặc đổi đường dẫn trong **Quản trị → Ảnh cưới**.
2. Chép file nhạc `.mp3` vào `assets/music/` và cập nhật trong **Quản trị → Nhạc nền**.
3. Cập nhật thông tin/tài khoản ngân hàng thật trong **Quản trị**, nhấn **Tải `wedding-config.json`** ghi đè vào `data/wedding-config.json`, rồi `git push` lên nhánh `main` — GitHub Pages sẽ tự động cập nhật sau ~1 phút.

## Link mời riêng từng khách

Thêm `?guest=Tên%20Khách` vào cuối đường dẫn (ví dụ: `https://zinquytlove.github.io/wedding/?guest=Anh%20Minh%20%26%20Gia%20%C4%91%C3%ACnh`) hoặc dùng công cụ tạo link nhanh trong **Quản trị → Thông tin**.
