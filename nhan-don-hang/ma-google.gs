/* =========================================================================
   NHẬN ĐƠN TỪ WEBSITE → GHI GOOGLE SHEET + GỬI GMAIL
   Dán toàn bộ file này vào Google Sheet: Tiện ích mở rộng → Apps Script.
   Các bước cài đặt: xem HUONG-DAN.md cùng thư mục.
   ========================================================================= */
const CONFIG = {
  EMAIL_NHAN_DON: "hiepthu72@gmail.com",   // nhiều email thì cách nhau bằng dấu phẩy
  TEN_TRANG_TINH: "Đơn hàng",              // tự tạo nếu chưa có
  TEN_HTX: "HTX Khánh Vĩnh",
  MUI_GIO: "Asia/Ho_Chi_Minh",
  TIEU_DE_COT: ["Thời gian", "Họ tên", "Số điện thoại", "Sản phẩm", "Nội dung", "Trạng thái"],
  TRANG_THAI_MOI: "Mới",
  CHAN_TRUNG_GIAY: 600,                    // cùng số, cùng nội dung gửi lại trong 10 phút chỉ tính 1 đơn
  DO_DAI_TOI_DA: { name: 100, phone: 20, product: 100, message: 2000 },
};

/* Website gọi hàm này mỗi khi khách bấm "Gửi yêu cầu" */
function doPost(e) {
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return traLoi({ ok: true });   // ô bẫy: chỉ máy gửi rác mới điền

    const don = {
      name: lamSach(p.name, CONFIG.DO_DAI_TOI_DA.name),
      phone: lamSach(p.phone, CONFIG.DO_DAI_TOI_DA.phone),
      product: lamSach(p.product, CONFIG.DO_DAI_TOI_DA.product) || "Chưa chọn",
      message: lamSach(p.message, CONFIG.DO_DAI_TOI_DA.message),
    };
    if (!don.name || !/^[0-9 +.]{9,15}$/.test(don.phone)) {
      return traLoi({ ok: false, error: "Thiếu họ tên hoặc số điện thoại" });
    }

    const thoiGian = Utilities.formatDate(new Date(), CONFIG.MUI_GIO, "dd/MM/yyyy HH:mm");
    if (!ghiVaoSheet(don, thoiGian)) return traLoi({ ok: true });   // đơn trùng: đã lưu trước đó
    try {
      guiEmail(don, thoiGian);
    } catch (loi) {
      console.error("Đơn đã lưu vào Sheet nhưng gửi email lỗi: " + loi);
    }
    return traLoi({ ok: true });
  } catch (loi) {
    console.error(loi);
    return traLoi({ ok: false, error: "Lỗi hệ thống" });
  }
}

function ghiVaoSheet(don, thoiGian) {
  const khoa = LockService.getScriptLock();
  khoa.waitLock(20000);   // hai khách gửi cùng lúc không ghi đè nhau
  try {
    const boNho = CacheService.getScriptCache();
    const ma = Utilities.base64Encode(Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_256, JSON.stringify(don), Utilities.Charset.UTF_8));
    if (boNho.get(ma)) return false;

    const file = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = file.getSheetByName(CONFIG.TEN_TRANG_TINH);
    if (!sheet) sheet = file.insertSheet(CONFIG.TEN_TRANG_TINH);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(CONFIG.TIEU_DE_COT);
      sheet.getRange(1, 1, 1, CONFIG.TIEU_DE_COT.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }
    // Dấu ' ở đầu: giữ số 0 của điện thoại và không cho nội dung khách nhập chạy như công thức
    const dong = [thoiGian, don.name, don.phone, don.product, don.message, CONFIG.TRANG_THAI_MOI];
    sheet.appendRow(dong.map((o) => (o ? "'" + o : "")));
    SpreadsheetApp.flush();
    boNho.put(ma, "1", CONFIG.CHAN_TRUNG_GIAY);
    return true;
  } finally {
    khoa.releaseLock();
  }
}

function guiEmail(don, thoiGian) {
  MailApp.sendEmail({
    to: CONFIG.EMAIL_NHAN_DON,
    name: "Website " + CONFIG.TEN_HTX,
    subject: ("Đơn mới: " + don.product + " – " + don.name).replace(/\s+/g, " "),
    body: [
      "Có yêu cầu mới từ website " + CONFIG.TEN_HTX,
      "",
      "Họ tên: " + don.name,
      "Số điện thoại: " + don.phone,
      "Sản phẩm: " + don.product,
      "Nội dung: " + (don.message || "(không ghi)"),
      "Thời gian: " + thoiGian,
      "",
      "Danh sách đơn: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
    ].join("\n"),
  });
}

function lamSach(giaTri, toiDa) {
  return String(giaTri || "").trim().slice(0, toiDa);
}

function traLoi(duLieu) {
  return ContentService.createTextOutput(JSON.stringify(duLieu)).setMimeType(ContentService.MimeType.JSON);
}

/* Chạy tay hàm này 1 lần khi cài đặt: để cấp quyền và gửi thử một đơn mẫu */
function guiThu() {
  const ketQua = doPost({
    parameter: { name: "Đơn thử", phone: "0900000000", product: "Bưởi", message: "Đơn thử, có thể xoá" },
  });
  console.log(ketQua.getContent());
}
