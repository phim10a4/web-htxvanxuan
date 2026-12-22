# Website Hợp tác xã Nông nghiệp Hữu cơ Khánh Vĩnh

Website tĩnh (HTML/CSS/JS thuần), không cần cài đặt hay build.

## Chỉnh sửa nội dung
Toàn bộ chữ, sản phẩm, ảnh, video, thông tin liên hệ nằm trong **`js/config.js`**.
Tìm các chỗ ghi `[CẦN BỔ SUNG]` và thay bằng thông tin thật.

- Thêm ảnh: chép vào `assets/img/`, rồi điền đường dẫn vào trường `image` của sản phẩm.
- Thêm video: chép vào `assets/video/`, thêm 1 dòng vào `gallery`.
- Đổi màu: sửa biến trong khối `:root` đầu file `css/style.css`.

## Nhận đơn tự động
Đơn từ form được gửi vào Gmail và Google Sheet. Cài đặt theo `nhan-don-hang/HUONG-DAN.md`.

## Chạy thử trên máy
```bash
python3 -m http.server 8000
```
Mở http://localhost:8000

## Đưa lên mạng
Có thể dùng GitHub Pages, Netlify hoặc bất kỳ hosting tĩnh nào — chỉ cần tải toàn bộ thư mục lên.

## Chọn giao diện
Có 4 phương án. Ảnh chụp từng phần của bản đang dùng (A) trên máy tính nằm trong thư mục `mockups/`.
- `a` Xanh rừng (**đang dùng**) · `c` Mộc mạc · `b` Tươi sáng · `d` Cao cấp

Xem thử: thêm `?theme=b` vào cuối địa chỉ trang. Đổi hẳn sang phương án khác: sửa `theme` trong `js/config.js`, đồng thời trong `index.html` sửa class của `<body>` và thêm `<link rel="stylesheet" href="css/themes/theme-b.css" id="themeCss" />` ngay sau `css/style.css` (phương án A không cần thẻ này).
