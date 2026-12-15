/* =========================================================================
   CONFIG — TOÀN BỘ NỘI DUNG WEBSITE HTX VẠN XUÂN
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
  },

  /* ---------- Giao diện ----------
     "a" Xanh rừng (mặc định) · "b" Tươi sáng · "c" Mộc mạc · "d" Cao cấp
     Xem thử nhanh bằng cách thêm ?theme=b vào cuối địa chỉ trang.            */
  theme: "c",   // sếp đã chọn phương án C (Mộc mạc)

  /* ---------- Liên hệ ---------- */
  contact: {
    phone: "034 388 9425",
    phoneRaw: "0343889425",           // số dùng cho nút gọi (không dấu cách)
    zalo: "0343889425",               // số Zalo – sửa nếu Zalo dùng số khác
    email: "hiepthu72@gmail.com",
    address: "Thôn Sông Cầu, Xã Khánh Vĩnh, Tỉnh Khánh Hòa",
    workingHours: "7:00 – 18:00, tất cả các ngày trong tuần",
    facebook: "",                     // link fanpage, để trống sẽ ẩn
    mapEmbed: "",                     // link nhúng Google Maps (src của iframe), để trống sẽ ẩn bản đồ
    formEndpoint: "",                 // (tuỳ chọn) link Formspree/Google Apps Script nhận form; để trống → gửi qua email
  },

  /* ---------- Banner đầu trang ---------- */
  hero: {
    image: "assets/img/vuon-buoi-1.jpg",              // ảnh nền (hiện khi chưa tải xong video / trên điện thoại)
    video: "assets/video/hero-vuon.mp4",              // video nền trên máy tính; để "" nếu chỉ muốn dùng ảnh
    eyebrow: "Hợp tác xã nông nghiệp hữu cơ",
    title: "Nông sản sạch từ <span>đất lành</span> Khánh Vĩnh",
    text: "12 ha vườn bưởi, cam sành, bơ, chuối trồng theo hướng hữu cơ; gà, vịt nuôi thảo dược và đàn bò chăn thả trên đồi cỏ – minh bạch từ trang trại đến bàn ăn.",
    ctaPrimary: { label: "Xem sản phẩm", href: "#san-pham" },
    ctaSecondary: { label: "Liên hệ đặt hàng", href: "#lien-he" },
    badges: ["Không thuốc bảo vệ thực vật", "Chăn nuôi thảo dược", "Hạn chế tối đa kháng sinh"],
  },

  /* ---------- Con số nổi bật ---------- */
  stats: [
    { value: "12", unit: "ha", label: "Vườn cây ăn quả & rau" },
    { value: "6.000", unit: "con", label: "Gà đẻ & gà thịt thảo dược" },
    { value: "2.000", unit: "con", label: "Vịt xiêm & vịt đồng" },
    { value: "100", unit: "con", label: "Bò chăn thả đồi cỏ" },
  ],

  /* ---------- Giới thiệu ---------- */
  about: {
    title: "Câu chuyện Khánh Vĩnh",
    image: "assets/img/vuon-buoi-2.jpg",
    paragraphs: [
      "Hợp tác xã Nông nghiệp Hữu cơ Khánh Vĩnh ra đời tại thôn Sông Cầu, xã Khánh Vĩnh (Khánh Hòa) từ mong muốn của những người nông dân gắn bó với ruộng vườn: làm ra nông sản mà chính gia đình mình yên tâm ăn mỗi ngày.",
      "Trên 12 ha đất, chúng tôi có 5 ha bưởi cho trái quanh năm, cam sành và bơ theo mùa, chuối các loại trồng xen canh cùng rau quả – tất cả canh tác theo hướng hữu cơ, không dùng thuốc bảo vệ thực vật.",
      "Song song là trang trại chăn nuôi theo hướng thảo dược: 1.000 gà đẻ, 5.000 gà thịt thả vườn, 2.000 vịt xiêm và vịt đồng, cùng 100 con bò chăn thả tự nhiên trên đồi cỏ. Vật nuôi được bổ sung tỏi, gừng, nghệ vào khẩu phần và hạn chế tối đa kháng sinh.",
    ],
    values: [
      { icon: "🌱", title: "Hữu cơ", text: "Cây ăn quả và rau trồng theo hướng hữu cơ, không dùng thuốc bảo vệ thực vật." },
      { icon: "🌿", title: "Thảo dược", text: "Vật nuôi được bổ sung tỏi, gừng, nghệ…; hạn chế tối đa kháng sinh." },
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
    { id: "rau-qua", label: "Rau quả" },
    { id: "thao-duoc", label: "Gà thảo dược" },
    { id: "chan-nuoi", label: "Chăn nuôi" },
  ],
  products: [
    { category: "trai-cay", name: "Bưởi", icon: "🍈", image: "assets/img/vuon-buoi-3.jpg", featured: true,
      text: "5 ha bưởi trồng theo hướng hữu cơ, không thuốc bảo vệ thực vật; múi mọng nước, vị ngọt thanh.", season: "Có trái quanh năm" },
    { category: "trai-cay", name: "Cam sành", icon: "🍊", image: "",
      text: "Cam sành chín cây, nhiều nước, thơm tự nhiên – thích hợp ăn tươi và vắt nước.", season: "Theo mùa" },
    { category: "trai-cay", name: "Bơ", icon: "🥑", image: "",
      text: "Bơ dẻo, béo ngậy, trồng tự nhiên trên đất đồi Khánh Vĩnh.", season: "Theo mùa" },
    { category: "trai-cay", name: "Chuối các loại", icon: "🍌", image: "",
      text: "Chuối trồng xen canh trong vườn, chín tự nhiên, ngọt thơm.", season: "Quanh năm" },
    { category: "trai-cay", name: "Quýt", icon: "🍊", image: "",
      text: "Quýt ngọt đậm, dễ bóc, thích hợp làm quà biếu.", season: "Theo mùa" },
    { category: "rau-qua", name: "Quả bầu", icon: "🥒", image: "",
      text: "Bầu non hái trong ngày, ruột trắng mềm, nấu canh ngọt mát.", season: "Theo vụ" },
    { category: "rau-qua", name: "Bí xanh – Bí đỏ", icon: "🎃", image: "",
      text: "Bí trồng giàn theo hướng hữu cơ, không thuốc bảo vệ thực vật.", season: "Theo vụ" },
    { category: "rau-qua", name: "Mướp", icon: "🥒", image: "",
      text: "Mướp hương thơm đặc trưng, non mềm, thu hái mỗi sáng sớm.", season: "Theo vụ" },
    { category: "thao-duoc", name: "Trứng gà Thảo Dược", icon: "🥚", image: "", featured: true,
      text: "Từ đàn 1.000 gà đẻ được bổ sung tỏi, gừng, nghệ vào khẩu phần hằng ngày.", season: "Cung cấp hằng ngày" },
    { category: "thao-duoc", name: "Gà thịt Thảo Dược", icon: "🍗", image: "assets/img/ga-tha-vuon.jpg", featured: true,
      text: "5.000 gà thả vườn ở nhiều độ tuổi, ăn thảo dược, hạn chế tối đa kháng sinh – thịt chắc, thơm.", season: "Có hàng quanh năm" },
    { category: "chan-nuoi", name: "Bò chăn thả", icon: "🐄", image: "assets/img/poster-dan-bo.jpg", featured: true,
      text: "100 con bò chăn thả tự nhiên trên đồi cỏ, ăn thêm cỏ voi xay trộn bã đậu nành và chuối quả.", season: "Liên hệ để đặt" },
    { category: "chan-nuoi", name: "Vịt xiêm", icon: "🦆", image: "assets/img/vit-xiem.jpg",
      text: "Đàn 1.000 vịt xiêm thả dưới tán vườn bưởi, nuôi theo hướng thảo dược, thịt chắc, ít mỡ.", season: "3.000–5.000 con vịt/tháng" },
    { category: "chan-nuoi", name: "Vịt đồng", icon: "🦆", image: "",
      text: "Đàn 1.000 vịt đồng nuôi thả tự nhiên, hạn chế tối đa kháng sinh.", season: "3.000–5.000 con vịt/tháng" },
    { category: "chan-nuoi", name: "Heo", icon: "🐖", image: "assets/img/heo.jpg",
      text: "Heo thả trên đất đồi, ăn thêm chuối quả, nuôi theo hướng thảo dược, hạn chế tối đa kháng sinh.", season: "Liên hệ để đặt" },
  ],

  /* ---------- Điểm nhấn: Gà thảo dược ---------- */
  highlight: {
    eyebrow: "Sản phẩm đặc trưng",
    title: "Gà & Trứng gà Thảo Dược",
    image: "assets/img/ga-thao-duoc.jpg",
    video: "assets/video/ga-tha-vuon-1.mp4",   // video tự chạy không tiếng; để "" sẽ chỉ hiện ảnh
    text: "Đàn gà được nuôi thả trong vườn, bổ sung thảo dược vào khẩu phần ăn hằng ngày giúp gà khoẻ mạnh tự nhiên, hạn chế tối đa dùng kháng sinh.",
    points: [
      "Khẩu phần bổ sung thảo dược: tỏi, gừng, nghệ…",
      "1.000 gà đẻ cho trứng thảo dược mỗi ngày",
      "5.000 gà thịt thả vườn ở nhiều độ tuổi – nguồn hàng đều quanh năm",
      "Hạn chế tối đa kháng sinh",
    ],
  },

  /* ---------- Quy trình ---------- */
  process: [
    { icon: "🌾", title: "Đất & giống", text: "Cải tạo đất bằng phân chuồng ủ hoai, chọn giống khoẻ, phù hợp đất đồi Khánh Vĩnh." },
    { icon: "💧", title: "Canh tác hữu cơ", text: "Không thuốc bảo vệ thực vật; xen canh chuối, rau quả trong vườn cây ăn trái." },
    { icon: "🐄", title: "Chăn nuôi thảo dược", text: "Bò chăn thả đồi cỏ; gà, vịt ăn bổ sung tỏi, gừng, nghệ; hạn chế tối đa kháng sinh." },
    { icon: "🧺", title: "Thu hoạch & sơ chế", text: "Thu hái đúng độ chín, sơ chế và đóng gói cẩn thận." },
    { icon: "🚚", title: "Đến bàn ăn", text: "Minh bạch từ trang trại đến bàn ăn của mỗi gia đình." },
  ],

  /* ---------- Thư viện ảnh & video ---------- */
  gallery: [
    // wide: true → ô rộng gấp đôi, dùng cho video quay ngang
    { type: "image", src: "assets/img/vuon-buoi-1.jpg", caption: "Vườn bưởi HTX Khánh Vĩnh" },
    { type: "image", src: "assets/img/vuon-buoi-2.jpg", caption: "Bưởi trĩu cành lúc hoàng hôn" },
    { type: "image", src: "assets/img/vuon-buoi-3.jpg", caption: "Bưởi được chăm sóc tự nhiên" },
    { type: "image", src: "assets/img/vit-xiem-vuon-buoi.jpg", caption: "Vịt xiêm thả dưới tán vườn bưởi" },
    { type: "image", src: "assets/img/heo-an-chuoi.jpg", caption: "Heo ăn chuối quả trên đồi" },
    { type: "video", wide: true, src: "assets/video/vuon-buoi-toan-canh.mp4", poster: "assets/img/poster-vuon-buoi-toan-canh.jpg", caption: "Toàn cảnh vườn bưởi" },
    { type: "video", src: "assets/video/ga-tha-vuon-1.mp4", poster: "assets/img/poster-ga-1.jpg", caption: "Đàn gà thả vườn" },
    { type: "video", src: "assets/video/ga-tha-vuon-2.mp4", poster: "assets/img/poster-ga-2.jpg", caption: "Khu nuôi gà thả có rào lưới" },
    { type: "video", wide: true, src: "assets/video/dan-heo.mp4", poster: "assets/img/poster-dan-heo.jpg", caption: "Đàn heo của hợp tác xã" },
    { type: "video", src: "assets/video/dan-bo.mp4", poster: "assets/img/poster-dan-bo.jpg", caption: "Đàn bò của hợp tác xã" },
    { type: "video", src: "assets/video/chuong-trai.mp4", poster: "assets/img/poster-chuong-trai.jpg", caption: "Chuồng trại với đệm lót sinh học" },
    { type: "video", src: "assets/video/cham-soc-vuon-buoi.mp4", poster: "assets/img/poster-cham-soc-vuon-buoi.jpg", caption: "Thành viên HTX chăm sóc vườn bưởi" },
    { type: "video", src: "assets/video/heo-an-chuoi.mp4", poster: "assets/img/poster-heo-an-chuoi.jpg", caption: "Heo ăn chuối quả" },
    { type: "video", wide: true, src: "assets/video/hero-vuon.mp4", poster: "assets/img/poster-hero-vuon.jpg", caption: "Vịt thả dưới tán vườn bưởi" },
  ],

  /* ---------- Cam kết ---------- */
  commitments: [
    { icon: "✅", title: "Không thuốc BVTV", text: "Cây ăn quả và rau trồng theo hướng hữu cơ, không dùng thuốc bảo vệ thực vật." },
    { icon: "🌿", title: "Chăn nuôi thảo dược", text: "Bổ sung tỏi, gừng, nghệ… vào khẩu phần; hạn chế tối đa kháng sinh." },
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
