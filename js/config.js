/* =========================================================================
   CONFIG — TOÀN BỘ NỘI DUNG WEBSITE HTX KHÁNH VĨNH
   Chỉ cần sửa file này để thay đổi chữ, ảnh, sản phẩm, liên hệ.
   Những chỗ ghi "[CẦN BỔ SUNG]" là thông tin tạm, cần thay bằng thông tin thật.
   ========================================================================= */
const CONFIG = {
  /* ---------- Thông tin chung ---------- */
  brand: {
    name: "Hợp tác xã Nông nghiệp Hữu cơ Khánh Vĩnh",
    shortName: "HTX Khánh Vĩnh",
    tagline: "Nông nghiệp Hữu cơ",
    slogan: "Nông sản sạch – Từ đất lành đến bữa cơm nhà",
    foundedYear: "2026",
  },

  /* ---------- Thông tin pháp lý (hiện ở chân trang) ---------- */
  legal: {
    fullName: "HỢP TÁC XÃ NÔNG NGHIỆP HỮU CƠ KHÁNH VĨNH",
    abbr: "HTX NNHC KHÁNH VĨNH",
    regNumber: "4202068872",
    regInfo: "Đăng ký lần đầu ngày 07/10/2026 tại Phòng Kinh tế – UBND xã Khánh Vĩnh",
    representative: "Nguyễn Trịnh Khánh Toàn",
    representativeTitle: "Giám đốc",
    phone: "034 388 9425",            // số của người đại diện, chỉ hiện ở chân trang
  },

  /* ---------- Giao diện ----------
     "a" Xanh rừng (mặc định) · "b" Tươi sáng · "c" Mộc mạc · "d" Cao cấp
     Xem thử nhanh bằng cách thêm ?theme=b vào cuối địa chỉ trang.            */
  theme: "a",

  /* ---------- Liên hệ ---------- */
  contact: {
    person: "Lê Thị Thanh Xuân",      // người trực tiếp nhận đơn; để trống sẽ chỉ hiện số
    phone: "0379 921 763",
    phoneRaw: "0379921763",           // số dùng cho nút gọi (không dấu cách)
    zalo: "0379921763",               // số Zalo – sửa nếu Zalo dùng số khác
    email: "hiepthu72@gmail.com",
    address: "Thôn Sông Cầu, Xã Khánh Vĩnh, Tỉnh Khánh Hòa",
    visit: "Vui lòng gọi báo trước để hợp tác xã sắp xếp đón tiếp",   // để trống sẽ ẩn
    workingHours: "",                 // [CẦN BỔ SUNG] ví dụ "7:00 – 17:00, thứ 2 – chủ nhật"; để trống sẽ ẩn
    facebook: "",                     // link fanpage, để trống sẽ ẩn
    mapEmbed: "",                     // link nhúng Google Maps (src của iframe), để trống sẽ ẩn bản đồ
    formEndpoint: "https://script.google.com/macros/s/AKfycbyXAUTQWinugBBADl7hEkaN4JEWr-2RcHSJesfT1E3Hn_RkzJ7wT9XjEGWGeb4TFM6m/exec", // link Google Apps Script nhận đơn (xem nhan-don-hang/HUONG-DAN.md); để trống → mở ứng dụng email của khách
  },

  /* ---------- Banner đầu trang ---------- */
  hero: {
    image: "assets/img/hero-vuon-buoi.webp",          // ảnh nền đầu trang (máy tính)
    imageMobile: "assets/img/hero-vuon-buoi-doc.webp", // ảnh nền dọc cho điện thoại; để "" sẽ dùng ảnh trên
    video: "",                                        // để "" là dùng ảnh cố định; điền đường dẫn video nếu muốn nền chuyển động
    eyebrow: "Hợp tác xã nông nghiệp hữu cơ",
    title: "Nông sản sạch từ <span>đất lành</span> Khánh Vĩnh",
    text: "12 ha vườn với bưởi, cam trồng theo hướng hữu cơ; gà, vịt nuôi theo hướng thảo dược; heo rừng lai và đàn bò thả trên đất đồi – minh bạch từ trang trại đến bàn ăn.",
    ctaPrimary: { label: "Xem sản phẩm", href: "#san-pham" },
    ctaSecondary: { label: "Liên hệ đặt hàng", href: "#lien-he" },
    badges: ["Không thuốc bảo vệ thực vật", "Chăn nuôi thảo dược", "Hạn chế tối đa kháng sinh"],
  },

  /* ---------- Con số nổi bật ---------- */
  stats: [
    { value: "12", unit: "ha", label: "Vườn trồng hướng hữu cơ" },
    { value: "6.000", unit: "con", label: "Gà nuôi thảo dược" },
    { value: "2.000", unit: "con", label: "Vịt thả vườn" },
    { value: "100", unit: "con", label: "Bò chăn thả đồi cỏ" },
  ],

  /* ---------- Giới thiệu ---------- */
  about: {
    title: "Câu chuyện đất lành",
    image: "assets/img/vuon-buoi-2.webp",
    paragraphs: [
      "Ở Khánh Vĩnh, buổi sáng bắt đầu bằng tiếng gà gọi nhau trong vườn, bằng đàn bò thong thả lên đồi khi núi còn vương mây. Giữa khung cảnh ấy, tại thôn Sông Cầu, chúng tôi chọn một cách làm nông không vội: để cây lớn theo mùa, để vật nuôi được chạy nhảy, và để đất có thời gian hồi lại sức.",
      "Ở đây, thứ gì cũng có ích cho nhau. Bò ăn cỏ trên đồi, phân bò trở về bón cho gốc bưởi, gốc cam. Dưới tán bưởi, đàn vịt tìm bóng mát. Chuối chín thành bữa ăn cho đàn heo rừng lai. Nhờ vòng tuần hoàn ấy, 12 ha vườn đồi xanh tốt mà không cần đến thuốc bảo vệ thực vật, còn gà được chăm bằng tỏi, gừng, nghệ – những thứ quen thuộc trong gian bếp Việt.",
      "Chúng tôi tin rằng món ngon bắt đầu từ sự tử tế: tử tế với đất, với con vật mình nuôi và với người sẽ ngồi vào mâm cơm. Mỗi trái bưởi, mỗi con gà rời Khánh Vĩnh đều mang theo một lời hứa giản dị – chỉ bán những gì chính gia đình mình cũng yên tâm ăn.",
    ],
    values: [
      { icon: "🌱", title: "Hữu cơ", text: "Cây ăn quả trồng theo hướng hữu cơ, không dùng thuốc bảo vệ thực vật." },
      { icon: "🌿", title: "Thảo dược", text: "Gà, vịt được bổ sung tỏi, gừng, nghệ…; hạn chế tối đa kháng sinh." },
      { icon: "🤝", title: "Minh bạch", text: "Minh bạch từ trang trại đến bàn ăn – nguồn gốc rõ ràng từng sản phẩm." },
    ],
  },

  /* ---------- Sản phẩm ----------
     category: dùng để lọc theo tab (phải khớp id trong productCategories)
     image: đường dẫn ảnh thật (để trống "" sẽ hiện biểu tượng icon)
     featured: true → gắn nhãn "Nổi bật"                                   */
  productCategories: [
    { id: "all", label: "Tất cả" },
    { id: "trai-cay", label: "Cây ăn quả" },
    { id: "chan-nuoi", label: "Chăn nuôi" },
  ],
  // Chỉ đưa lên những loại đã có ảnh thật. Khi có ảnh loại mới thì thêm 1 khối { … } vào đây.
  products: [
    { category: "trai-cay", name: "Bưởi", icon: "🍈", image: "assets/img/sp-buoi.webp", featured: true,
      text: "5 ha bưởi trồng theo hướng hữu cơ, bón phân bò, không dùng thuốc bảo vệ thực vật.", season: "Có trái quanh năm" },
    { category: "trai-cay", name: "Cam", icon: "🍊", image: "assets/img/sp-cam.webp",
      text: "Cam trồng theo hướng hữu cơ trên đất đồi Khánh Vĩnh, không dùng thuốc bảo vệ thực vật.", season: "Theo mùa" },
    { category: "chan-nuoi", name: "Gà", icon: "🐓", image: "assets/img/sp-ga.webp", featured: true,
      text: "Đàn 6.000 con ở nhiều độ tuổi, thả vườn, ăn bổ sung tỏi, gừng, nghệ; hạn chế tối đa kháng sinh.", season: "Liên hệ để đặt" },
    { category: "chan-nuoi", name: "Vịt", icon: "🦆", image: "assets/img/sp-vit.webp",
      text: "Vịt thả dưới tán vườn bưởi, nuôi theo hướng thảo dược, hạn chế tối đa kháng sinh.", season: "Xuất bán 3.000–5.000 con/tháng" },
    { category: "chan-nuoi", name: "Bò", icon: "🐄", image: "assets/img/sp-bo.webp", featured: true,
      text: "100 con bò chăn thả tự nhiên trên đồi cỏ, ăn thêm cỏ voi xay trộn xác đậu nành và chuối quả.", season: "Liên hệ để đặt" },
    { category: "chan-nuoi", name: "Heo rừng lai", icon: "🐖", image: "assets/img/sp-heo.webp",
      text: "Thả rông trên đất đồi, ăn chuối, cỏ voi xay trộn xác đậu nành – nguồn thức ăn xanh, gần với tự nhiên.", season: "Liên hệ để đặt" },
  ],

  /* ---------- Điểm nhấn: Gà thảo dược ---------- */
  highlight: {
    eyebrow: "Sản phẩm đặc trưng",
    title: "Gà thả vườn nuôi thảo dược",
    image: "assets/img/ga-thao-duoc.webp",
    video: "assets/video/ga-noi-bat.mp4",   // video tự chạy không tiếng; để "" sẽ chỉ hiện ảnh
    text: "Đàn gà được nuôi thả trong vườn, bổ sung thảo dược vào khẩu phần ăn hằng ngày giúp gà khoẻ mạnh tự nhiên, hạn chế tối đa dùng kháng sinh.",
    points: [
      "Khẩu phần bổ sung thảo dược: tỏi, gừng, nghệ…",
      "Đàn 6.000 con ở nhiều độ tuổi khác nhau",
      "Thả vườn, tự do vận động và kiếm ăn",
      "Hạn chế tối đa kháng sinh",
    ],
    cta: "Đặt gà thảo dược",
  },

  /* ---------- Quy trình ---------- */
  process: [
    { icon: "🌾", title: "Đất & giống", text: "Bón phân bò cho đất, chọn giống khoẻ, phù hợp đất đồi Khánh Vĩnh." },
    { icon: "💧", title: "Canh tác hữu cơ", text: "Bưởi, cam trồng theo hướng hữu cơ, không dùng thuốc bảo vệ thực vật." },
    { icon: "🐄", title: "Chăn nuôi thảo dược", text: "Bò chăn thả đồi cỏ; gà, vịt ăn bổ sung tỏi, gừng, nghệ; hạn chế tối đa kháng sinh." },
    { icon: "🧺", title: "Thu hoạch & sơ chế", text: "Thu hái đúng độ chín, sơ chế và đóng gói cẩn thận." },
    { icon: "🚚", title: "Đến bàn ăn", text: "Minh bạch từ trang trại đến bàn ăn của mỗi gia đình." },
  ],

  /* ---------- Thư viện ảnh & video ---------- */
  gallery: [
    // thumb: ảnh nhỏ hiện ở lưới cho nhẹ; không có thì bỏ dòng thumb, web tự dùng ảnh lớn
    // wide: true → ô rộng gấp đôi, dùng cho ảnh / video chụp ngang
    { type: "image", src: "assets/img/bo-2.webp", thumb: "assets/img/nho/bo-2.webp", caption: "Đàn bò chăn thả trên đồi cỏ" },
    { type: "image", src: "assets/img/buoi-trai-cay.webp", thumb: "assets/img/nho/buoi-trai-cay.webp", caption: "Bưởi sai trái trong vườn" },
    { type: "image", src: "assets/img/cam-2.webp", thumb: "assets/img/nho/cam-2.webp", caption: "Cam bắt đầu chín trên cây" },
    { type: "image", wide: true, src: "assets/img/cam-3.webp", thumb: "assets/img/nho/cam-3.webp", caption: "Vườn cam của hợp tác xã" },
    { type: "video", src: "assets/video/dan-bo.mp4", poster: "assets/img/poster-dan-bo.webp", thumb: "assets/img/nho/poster-dan-bo.webp", caption: "Đàn bò của hợp tác xã" },
    { type: "video", src: "assets/video/ga-tha-vuon-3.mp4", poster: "assets/img/poster-ga-3.webp", thumb: "assets/img/nho/poster-ga-3.webp", caption: "Đàn gà thả vườn buổi chiều" },
    { type: "video", wide: true, src: "assets/video/vuon-buoi-toan-canh.mp4", poster: "assets/img/poster-vuon-buoi-toan-canh.webp", thumb: "assets/img/nho/poster-vuon-buoi-toan-canh.webp", caption: "Toàn cảnh vườn bưởi" },
    { type: "image", src: "assets/img/vuon-buoi-2.webp", thumb: "assets/img/nho/vuon-buoi-2.webp", caption: "Bưởi trĩu cành lúc hoàng hôn" },
    { type: "image", src: "assets/img/cam-1.webp", thumb: "assets/img/nho/cam-1.webp", caption: "Cam trong vườn" },
    { type: "image", wide: true, src: "assets/img/ga-1.webp", thumb: "assets/img/nho/ga-1.webp", caption: "Gà thả vườn ở nhiều độ tuổi" },
    { type: "video", src: "assets/video/ga-tha-vuon-4.mp4", poster: "assets/img/poster-ga-4.webp", thumb: "assets/img/nho/poster-ga-4.webp", caption: "Khu nuôi gà thả có rào lưới" },
    { type: "video", src: "assets/video/cham-soc-vuon-buoi.mp4", poster: "assets/img/poster-cham-soc-vuon-buoi.webp", thumb: "assets/img/nho/poster-cham-soc-vuon-buoi.webp", caption: "Bón phân bò cho vườn bưởi" },
    { type: "video", wide: true, src: "assets/video/dan-heo.mp4", poster: "assets/img/poster-dan-heo.webp", thumb: "assets/img/nho/poster-dan-heo.webp", caption: "Đàn heo rừng lai" },
    { type: "video", src: "assets/video/heo-an-chuoi.mp4", poster: "assets/img/poster-heo-an-chuoi.webp", thumb: "assets/img/nho/poster-heo-an-chuoi.webp", caption: "Heo rừng lai ăn chuối quả" },
    { type: "video", src: "assets/video/chuong-trai.mp4", poster: "assets/img/poster-chuong-trai.webp", thumb: "assets/img/nho/poster-chuong-trai.webp", caption: "Chuồng trại của hợp tác xã" },
    { type: "image", src: "assets/img/vit-vuon-buoi.webp", thumb: "assets/img/nho/vit-vuon-buoi.webp", caption: "Vịt thả dưới tán vườn bưởi" },
    { type: "image", src: "assets/img/heo-an-chuoi.webp", thumb: "assets/img/nho/heo-an-chuoi.webp", caption: "Heo rừng lai trên đồi" },
    { type: "video", wide: true, src: "assets/video/hero-vuon.mp4", poster: "assets/img/poster-hero-vuon.webp", thumb: "assets/img/nho/poster-hero-vuon.webp", caption: "Vịt trong vườn bưởi" },
    { type: "image", src: "assets/img/bo-1.webp", thumb: "assets/img/nho/bo-1.webp", caption: "Bò gặm cỏ dưới chân núi" },
    { type: "image", src: "assets/img/vuon-buoi-3.webp", thumb: "assets/img/nho/vuon-buoi-3.webp", caption: "Bưởi được chăm sóc tự nhiên" },
  ],

  /* ---------- Cam kết ---------- */
  commitments: [
    { icon: "✅", title: "Không thuốc BVTV", text: "Cây ăn quả trồng theo hướng hữu cơ, không dùng thuốc bảo vệ thực vật." },
    { icon: "🌿", title: "Chăn nuôi thảo dược", text: "Bổ sung tỏi, gừng, nghệ… vào khẩu phần gà, vịt; hạn chế tối đa kháng sinh." },
    { icon: "🐄", title: "Chăn thả tự nhiên", text: "Bò thả đồi cỏ, gà vịt nuôi thả vườn – vật nuôi khoẻ mạnh tự nhiên." },
    { icon: "🔍", title: "Minh bạch", text: "Minh bạch từ trang trại đến bàn ăn, nguồn gốc rõ ràng từng sản phẩm." },
  ],
  certifications: [], // [CẦN BỔ SUNG] ví dụ: ["VietGAP", "OCOP 3 sao"] — để trống sẽ ẩn

  /* ---------- Menu ---------- */
  nav: [
    { label: "Giới thiệu", href: "#gioi-thieu" },
    { label: "Sản phẩm", href: "#san-pham" },
    { label: "Quy trình", href: "#quy-trinh" },
    { label: "Hình ảnh", href: "#thu-vien" },
    { label: "Liên hệ", href: "#lien-he" },
  ],
};
