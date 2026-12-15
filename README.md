# Website Hợp tác xã Vạn Xuân

Website tĩnh (HTML/CSS/JS thuần), không cần cài đặt hay build.

## Chỉnh sửa nội dung
Toàn bộ chữ, sản phẩm, ảnh, video, thông tin liên hệ nằm trong **`js/config.js`**.
Tìm các chỗ ghi `[CẦN BỔ SUNG]` và thay bằng thông tin thật.

- Thêm ảnh: chép vào `assets/img/`, rồi điền đường dẫn vào trường `image` của sản phẩm.
- Thêm video: chép vào `assets/video/`, thêm 1 dòng vào `gallery`.
- Đổi màu: sửa biến trong khối `:root` đầu file `css/style.css`.

## Chạy thử trên máy
```bash
python3 -m http.server 8000
```
Mở http://localhost:8000

## Đưa lên mạng
Có thể dùng GitHub Pages, Netlify hoặc bất kỳ hosting tĩnh nào — chỉ cần tải toàn bộ thư mục lên.
