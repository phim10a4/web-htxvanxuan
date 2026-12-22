# Cài đặt nhận đơn tự động

Làm một lần, trên máy tính, bằng tài khoản Gmail của hợp tác xã.

## Bước 1 – Tạo Google Sheet
1. Vào https://sheets.new, đặt tên file, ví dụ "Đơn hàng website".
2. Chọn **Tiện ích mở rộng → Apps Script**.

## Bước 2 – Dán mã
1. Xoá hết nội dung có sẵn trong ô soạn thảo.
2. Dán toàn bộ nội dung file `ma-google.gs`, bấm biểu tượng **Lưu**.

## Bước 3 – Gửi thử và cấp quyền
1. Ở thanh trên, chọn hàm **guiThu**, bấm **Chạy**.
2. Google hỏi quyền: chọn tài khoản của hợp tác xã. Nếu hiện "Google chưa xác minh ứng dụng này" thì bấm **Nâng cao → Đi tới … (không an toàn)** rồi **Cho phép**. Cảnh báo này hiện vì mã do mình tự dán, chưa qua Google kiểm duyệt.
3. Kiểm tra: Sheet có trang "Đơn hàng" với một dòng "Đơn thử", và Gmail nhận được một email.

## Bước 4 – Lấy link
1. Bấm **Triển khai → Tuỳ chọn triển khai mới**, bấm bánh răng, chọn **Ứng dụng web**.
2. **Thực thi dưới dạng**: Tôi. **Ai có quyền truy cập**: **Bất kỳ ai** (không chọn "Bất kỳ ai có Tài khoản Google").
3. Bấm **Triển khai**, sao chép **URL ứng dụng web** (kết thúc bằng `/exec`).

## Bước 5 – Gắn vào website
Mở `js/config.js`, dán link vào `formEndpoint`:
```js
formEndpoint: "https://script.google.com/macros/s/…/exec",
```
Mở website, gửi thử một đơn để kiểm tra.

## Lưu ý
- Sửa mã về sau thì phải vào **Triển khai → Quản lý các bản triển khai → Chỉnh sửa → Phiên bản mới**, link giữ nguyên.
- Gmail miễn phí có giới hạn số email gửi tự động mỗi ngày. Nếu vượt, đơn vẫn được lưu vào Sheet.
- Sheet chứa tên và số điện thoại của khách: chỉ chia sẻ cho người xử lý đơn.
