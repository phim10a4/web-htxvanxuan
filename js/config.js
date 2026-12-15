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
  theme: "a",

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
    image: "assets/img/vuon-buoi-1.jpg",
    eyebrow: "Hợp tác xã nông nghiệp hữu cơ",
    title: "Nông sản sạch từ <span>đất lành</span> Khánh Vĩnh",
    text: "Vườn bưởi, cam, quýt trĩu quả; rau quả bầu, bí, mướp tươi mỗi ngày; gà thảo dược và đàn bò, heo, vịt được nuôi tự nhiên – minh bạch từ gốc đến bàn ăn.",
    ctaPrimary: { label: "Xem sản phẩm", href: "#san-pham" },
    ctaSecondary: { label: "Liên hệ đặt hàng", href: "#lien-he" },
    badges: ["Không chất kích thích tăng trưởng", "Chăn nuôi bằng thảo dược", "Nguồn gốc rõ ràng"],
  },

  /* ---------- Con số nổi bật (sửa số cho đúng thực tế) ---------- */
  stats: [
    { value: "[?]", unit: "ha", label: "Vườn cây ăn quả" },      // [CẦN BỔ SUNG]
    { value: "[?]", unit: "+", label: "Hộ thành viên" },          // [CẦN BỔ SUNG]
    { value: "[?]", unit: "con", label: "Đàn gà thảo dược" },     // [CẦN BỔ SUNG]
    { value: "100", unit: "%", label: "Sản phẩm tự sản xuất" },
  ],

  /* ---------- Giới thiệu ---------- */
  about: {
    title: "Câu chuyện Khánh Vĩnh",
    image: "assets/img/vuon-buoi-2.jpg",
    paragraphs: [
      "Hợp tác xã Nông nghiệp Hữu cơ Khánh Vĩnh ra đời tại thôn Sông Cầu, xã Khánh Vĩnh (Khánh Hòa) từ mong muốn của những người nông dân gắn bó với ruộng vườn: làm ra nông sản mà chính gia đình mình yên tâm ăn mỗi ngày.",
      "Chúng tôi trồng cây ăn quả có múi, rau quả theo mùa và chăn nuôi khép kín. Phân chuồng từ trại bò được ủ hoai bón lại cho vườn cây, cỏ và phụ phẩm nông nghiệp quay về làm thức ăn cho vật nuôi – một vòng tuần hoàn tự nhiên, hạn chế tối đa hoá chất.",
    ],
    values: [
      { icon: "🌱", title: "Tự nhiên", text: "Ưu tiên phân hữu cơ, thảo dược; không dùng chất kích thích tăng trưởng." },
      { icon: "🤝", title: "Minh bạch", text: "Khách hàng có thể đến thăm vườn, trại và xem tận nơi quy trình sản xuất." },
      { icon: "🛡️", title: "An toàn", text: "Thu hoạch đúng thời gian cách ly, sơ chế sạch, đóng gói cẩn thận." },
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
      text: "Bưởi vỏ mỏng, múi mọng nước, vị ngọt thanh; chăm sóc bằng phân hữu cơ ủ hoai.", season: "Mùa vụ: [CẦN BỔ SUNG]" },
    { category: "trai-cay", name: "Cam", icon: "🍊", image: "",
      text: "Cam chín cây, nhiều nước, thơm tự nhiên – thích hợp ăn tươi và vắt nước.", season: "Mùa vụ: [CẦN BỔ SUNG]" },
    { category: "trai-cay", name: "Quýt", icon: "🍊", image: "",
      text: "Quýt ngọt đậm, dễ bóc, được nhiều gia đình chọn làm quà biếu dịp Tết.", season: "Mùa vụ: [CẦN BỔ SUNG]" },
    { category: "rau-qua", name: "Quả bầu", icon: "🥒", image: "",
      text: "Bầu non hái trong ngày, ruột trắng mềm, nấu canh ngọt mát.", season: "Quanh năm theo vụ" },
    { category: "rau-qua", name: "Bí xanh – Bí đỏ", icon: "🎃", image: "",
      text: "Bí trồng giàn, không phun thuốc kích thích, bảo quản được lâu.", season: "Quanh năm theo vụ" },
    { category: "rau-qua", name: "Mướp", icon: "🥒", image: "",
      text: "Mướp hương thơm đặc trưng, non mềm, thu hái mỗi sáng sớm.", season: "Mùa hè – thu" },
    { category: "thao-duoc", name: "Trứng gà Thảo Dược", icon: "🥚", image: "", featured: true,
      text: "Gà được bổ sung thảo dược trong khẩu phần, trứng lòng đỏ đậm, thơm, ít tanh.", season: "Cung cấp hằng ngày" },
    { category: "thao-duoc", name: "Thịt gà Thảo Dược", icon: "🍗", image: "", featured: true,
      text: "Gà thả vườn ăn thảo dược, thịt chắc, da giòn, ngọt thịt – không kháng sinh tăng trọng.", season: "Đặt trước 1–2 ngày" },
    { category: "chan-nuoi", name: "Bò", icon: "🐄", image: "assets/img/poster-dan-bo.jpg",
      text: "Bò nuôi chuồng trại thoáng, ăn cỏ và phụ phẩm nông nghiệp, đệm lót sinh học.", season: "Liên hệ để đặt" },
    { category: "chan-nuoi", name: "Heo", icon: "🐖", image: "",
      text: "Heo nuôi thức ăn sạch, chuồng trại vệ sinh, thịt săn chắc.", season: "Liên hệ để đặt" },
    { category: "chan-nuoi", name: "Gà", icon: "🐓", image: "",
      text: "Gà ta thả vườn, vận động nhiều, thịt thơm ngon tự nhiên.", season: "Liên hệ để đặt" },
    { category: "chan-nuoi", name: "Vịt", icon: "🦆", image: "",
      text: "Vịt chạy đồng, nuôi thả tự nhiên, ít mỡ, thịt chắc.", season: "Liên hệ để đặt" },
  ],

  /* ---------- Điểm nhấn: Gà thảo dược ---------- */
  highlight: {
    eyebrow: "Sản phẩm đặc trưng",
    title: "Gà & Trứng gà Thảo Dược",
    image: "",   // [CẦN BỔ SUNG] ảnh gà / trứng thật, ví dụ "assets/img/ga-thao-duoc.jpg"
    text: "Đàn gà được nuôi thả trong vườn, bổ sung các loại thảo dược vào khẩu phần ăn hằng ngày giúp gà khoẻ mạnh tự nhiên, hạn chế dùng thuốc.",
    points: [
      "Khẩu phần bổ sung thảo dược: [CẦN BỔ SUNG – ví dụ: gừng, tỏi, nghệ, lá sả…]",
      "Nuôi thả vườn, có không gian vận động",
      "Không sử dụng chất tăng trọng",
      "Trứng thu nhặt trong ngày, lòng đỏ đậm màu",
    ],
  },

  /* ---------- Quy trình ---------- */
  process: [
    { icon: "🌾", title: "Đất & giống", text: "Cải tạo đất bằng phân chuồng ủ hoai, chọn giống khoẻ, phù hợp thổ nhưỡng." },
    { icon: "💧", title: "Chăm sóc tự nhiên", text: "Tưới tiêu hợp lý, làm cỏ thủ công, ưu tiên chế phẩm sinh học." },
    { icon: "🐓", title: "Chăn nuôi khép kín", text: "Đệm lót sinh học, thức ăn sạch, bổ sung thảo dược cho vật nuôi." },
    { icon: "🧺", title: "Thu hoạch & sơ chế", text: "Thu hái đúng độ chín, sơ chế và đóng gói ngay trong ngày." },
    { icon: "🚚", title: "Giao tận tay", text: "Giao hàng tươi tới khách lẻ, đại lý, bếp ăn và nhà hàng." },
  ],

  /* ---------- Thư viện ảnh & video ---------- */
  gallery: [
    { type: "image", src: "assets/img/vuon-buoi-1.jpg", caption: "Vườn bưởi HTX Khánh Vĩnh" },
    { type: "image", src: "assets/img/vuon-buoi-2.jpg", caption: "Bưởi trĩu cành lúc hoàng hôn" },
    { type: "image", src: "assets/img/vuon-buoi-3.jpg", caption: "Bưởi được chăm sóc tự nhiên, không phun cỏ" },
    { type: "video", src: "assets/video/dan-bo.mp4", poster: "assets/img/poster-dan-bo.jpg", caption: "Đàn bò của hợp tác xã" },
    { type: "video", src: "assets/video/chuong-trai.mp4", poster: "assets/img/poster-chuong-trai.jpg", caption: "Chuồng trại với đệm lót sinh học" },
  ],

  /* ---------- Cam kết ---------- */
  commitments: [
    { icon: "✅", title: "Không chất cấm", text: "Không sử dụng chất kích thích tăng trưởng, chất bảo quản độc hại." },
    { icon: "🔍", title: "Truy xuất nguồn gốc", text: "Mỗi sản phẩm đều biết rõ vườn, trại và ngày thu hoạch." },
    { icon: "🏡", title: "Mời thăm vườn", text: "Khách hàng được chào đón tham quan vườn và trại bất cứ lúc nào." },
    { icon: "↩️", title: "Đổi trả tận tâm", text: "Sản phẩm không đạt chất lượng sẽ được đổi mới hoặc hoàn tiền." },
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
