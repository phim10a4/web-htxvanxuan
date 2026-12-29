# Website Hợp tác xã Nông nghiệp Hữu cơ Khánh Vĩnh

Website tĩnh (HTML/CSS/JS thuần), không cần cài đặt hay build.

## Chỉnh sửa nội dung
Toàn bộ chữ, sản phẩm, ảnh, video, thông tin liên hệ nằm trong **`js/config.js`**.
Tìm các chỗ ghi `[CẦN BỔ SUNG]` và thay bằng thông tin thật.

- Thêm ảnh: chép vào `assets/img/`, rồi điền đường dẫn vào trường `image` của sản phẩm. Nên dùng ảnh WebP hoặc JPG dưới 300 KB. Khi thay ảnh hãy đặt **tên file mới**, vì máy khách nhớ ảnh cũ 7 ngày.
- Thêm video: chép vào `assets/video/`, thêm 1 dòng vào `gallery`.
- Đổi màu: sửa biến trong khối `:root` đầu file `css/style.css`.

## Logo
Bộ file gốc nằm trong `logo/` (SVG, PDF để in; PNG nền trong suốt), dựng lại thành đường nét từ ảnh logo HTX cung cấp. Sửa chữ, màu chữ ở khối `CONFIG` trong `logo/tao-logo.py`.
Bản dùng trên web: `assets/img/logo-k-xanh.svg`.

## Nhận đơn tự động
Đơn từ form được gửi vào Gmail và Google Sheet. Cài đặt theo `nhan-don-hang/HUONG-DAN.md`.

## Chạy thử trên máy
```bash
python3 -m http.server 8000
```
Mở http://localhost:8000

## Đưa lên mạng
Website chạy trên Cloudflare Workers, tự cập nhật mỗi khi có thay đổi trên GitHub.
- `wrangler.jsonc`: cấu hình Cloudflare. `.assetsignore`: những thứ không đưa lên web.
- `_headers`: bộ nhớ đệm và bảo mật. Muốn nhúng dịch vụ ngoài (chat, thống kê…) phải thêm địa chỉ của nó vào `Content-Security-Policy`.
- Địa chỉ web: https://htxkhanhvinh.vn (mua ở Mắt Bão, nameserver trỏ về Cloudflare, khai trong `routes` của `wrangler.jsonc`). Địa chỉ workers.dev cũ vẫn chạy.

## Chọn giao diện
Có 4 phương án. Ảnh chụp từng phần của bản đang dùng (A) trên máy tính nằm trong thư mục `mockups/`.
- `a` Xanh rừng (**đang dùng**) · `c` Mộc mạc · `b` Tươi sáng · `d` Cao cấp

Xem thử: thêm `?theme=b` vào cuối địa chỉ trang. Đổi hẳn sang phương án khác: sửa `theme` trong `js/config.js`, đồng thời trong `index.html` sửa class của `<body>` và thêm `<link rel="stylesheet" href="css/themes/theme-b.css" id="themeCss" />` ngay sau `css/style.css` (phương án A không cần thẻ này).
