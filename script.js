// Import Firebase từ CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Config của bạn
const firebaseConfig = {
  apiKey: "AIzaSyCui_Aa-U5a3tm2JJYNgPF3LRBsBTX-fqI",
  authDomain: "web-ban-tivi-4ce88.firebaseapp.com",
  projectId: "web-ban-tivi-4ce88",
  storageBucket: "web-ban-tivi-4ce88.firebasestorage.app",
  messagingSenderId: "171014473094",
  appId: "1:171014473094:web:0e02cab5a545bcf8959807"
};

// Khởi tạo
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
// 4. THEO DÕI TRẠNG THÁI ĐĂNG NHẬP (Để cập nhật nút Đăng nhập/Thoát)
onAuthStateChanged(auth, (user) => {
  const userInfo = document.getElementById("user-info");
  if (!userInfo) return;
  if (user) {
    userInfo.innerHTML = `
      <span style="margin-right:10px;">Chào, ${user.email}</span>
      <button onclick="logout()" style="background:red; color:white; padding:5px 10px; border-radius:5px;">Thoát</button>
    `;
  } else {
    userInfo.innerHTML = `
      <a href="login.html" style="background:orange; color:white; padding:8px 15px; text-decoration:none; border-radius:5px; font-weight:bold;">Đăng nhập</a>
    `;
  }
});

// ================= ĐĂNG KÝ =================
window.register = function () {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, pass)
    .then(() => {
      alert("Đăng ký thành công!");
      window.location.href = "login.html";
    })
    .catch((error) => {
      alert(error.message);
    });
};

// ================= ĐĂNG NHẬP =================
window.login = function () {
  // Lấy đúng ID 'email' và 'password' từ file login.html
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, pass)
    .then(() => {
      alert("Đăng nhập thành công!");
      window.location.href = "index.html";
    })
    .catch((error) => {
      // Đổi alert thành hiện chi tiết mã lỗi để dễ bắt bệnh hơn
      console.error(error);
      alert("Lỗi đăng nhập: " + error.message);
    });
};

// ================= ĐĂNG XUẤT =================
window.logout = function () {
  signOut(auth).then(() => {
    // Thay đổi từ "login.html" thành "index.html"
    window.location.href = "index.html"; 
  }).catch((error) => {
    console.error("Lỗi đăng xuất:", error);
  });
};
// ================= SẢN PHẨM & GIỎ HÀNG (Đang xây dựng) =================
window.search = function() {
  const tuKhoa = document.getElementById("search").value.toLowerCase();
  const ketQua = danhSachTivi.filter(tivi => 
    tivi.ten.toLowerCase().includes(tuKhoa)
  );
  hienThiKetQuaTimKiem(ketQua);
};

function hienThiKetQuaTimKiem(danhSach) {
  const vungChua = document.getElementById("product-list");
  if (danhSach.length === 0) {
    vungChua.innerHTML = "<p>Không tìm thấy tivi nào phù hợp.</p>";
    return;
  }

  vungChua.innerHTML = danhSach.map(tivi => `
    <div class="card">
      <img src="${tivi.anh}" alt="${tivi.ten}">
      <h3>${tivi.ten}</h3>
      <p style="color: red; font-weight: bold;">${tivi.gia}</p>
      <button onclick="themVaoGio(${tivi.id})">Thêm vào giỏ</button>
    </div>
  `).join('');
};

window.goToCart = function() {
  window.location.href = "cart.html";
};

window.clearCart = function() {
  console.log("Đã xóa giỏ hàng");
  // Logic xóa giỏ hàng sẽ viết ở đây
};
// 1. Cập nhật đường dẫn ảnh tới thư mục images
const danhSachTivi = [
  { 
    id: 1, 
    ten: "Smart Tivi Samsung 4K", 
    gia: "10.000.000đ", 
    anh: "images/tv1.jpg" // Đường dẫn đến file trong thư mục images
  },
  { 
    id: 2, 
    ten: "Sony Bravia OLED", 
    gia: "15.500.000đ", 
    anh: "images/tv3.jpg" 
  },
  { 
    id: 3, 
    ten: "LG Crystal UHD", 
    gia: "8.900.000đ", 
    anh: "images/tv2.jpg" 
  }
];

// 2. Hàm hiển thị tivi lên màn hình
function hienThiTivi(danhSach = danhSachTivi) {
  const vungChua = document.getElementById("product-list");
  if(!vungChua) return;

  vungChua.innerHTML = danhSach.map(tivi => `
    <div class="card">
      <div class="card-img-container">
        <img src="${tivi.anh}" alt="${tivi.ten}">
        <div class="view-detail-overlay" onclick="window.location.href='detail.html?id=${tivi.id}'">
          <span>Xem chi tiết</span>
        </div>
      </div>
      <h3>${tivi.ten}</h3>
      <p style="color: red; font-weight: bold;">${tivi.gia}</p>
      
      <div class="card-buttons">
        <button onclick="themVaoGio(${tivi.id})">Thêm vào giỏ</button>
        <button onclick="muaNgay(${tivi.id})">Mua ngay</button>
      </div>
    </div>
  `).join('');
}
window.muaNgay = function(id) {
  const sanPham = danhSachTivi.find(t => t.id === id);
  if (sanPham) {
    // Chuyển hướng sang trang checkout và gửi kèm tên sản phẩm qua URL
    window.location.href = `checkout.html?product=${encodeURIComponent(sanPham.ten)}`;
  }
};

// Khởi tạo giỏ hàng từ localStorage hoặc mảng rỗng nếu chưa có
let gioHang = JSON.parse(localStorage.getItem("cart")) || [];

// Hàm thêm sản phẩm vào giỏ
window.themVaoGio = function(id) {
  const sanPham = danhSachTivi.find(t => t.id === id);
  if (sanPham) {
    gioHang.push(sanPham);
    localStorage.setItem("cart", JSON.stringify(gioHang)); // Lưu lại vào máy
    alert(`Đã thêm ${sanPham.ten} vào giỏ hàng!`);
  }
};

// Hàm chuyển sang trang giỏ hàng (cho nút Xem giỏ hàng)
window.goToCart = function() {
  window.location.href = "cart.html";
};
function hienThiGioHang() {
  const vungCart = document.getElementById("cart");
  if (!vungCart) return; // Nếu không phải trang cart.html thì bỏ qua

  const data = JSON.parse(localStorage.getItem("cart")) || [];
  
  if (data.length === 0) {
    vungCart.innerHTML = "<p>Giỏ hàng của bạn đang trống.</p>";
    return;
  }
  vungCart.innerHTML = data.map((item, index) => `
    <div style="border-bottom: 1px solid #ccc; padding: 10px; display: flex; justify-content: space-between;">
      <span>${item.ten} - <b>${item.gia}</b></span>
      <button onclick="xoaMotMon(${index})" style="background:red; color:white; padding:5px;">Xóa</button>
    </div>
  `).join('');
}
// Hàm xóa một món đồ khỏi giỏ hàng
window.xoaMotMon = function(index) {
  let data = JSON.parse(localStorage.getItem("cart")) || [];
  data.splice(index, 1); // Xóa phần tử tại vị trí index
  localStorage.setItem("cart", JSON.stringify(data)); // Lưu lại danh sách mới
  hienThiGioHang(); // Cập nhật lại giao diện ngay lập tức
};
// Hàm xóa toàn bộ giỏ hàng
window.clearCart = function() {
  localStorage.removeItem("cart");
  location.reload(); // Tải lại trang để cập nhật giao diện
};
// Thêm hàm thanh toán cho giỏ hàng
window.thanhToanGioHang = function() {
  const data = JSON.parse(localStorage.getItem("cart")) || [];
  
  if (data.length === 0) {
    alert("Giỏ hàng của bạn đang trống!");
    return;
  }

  // Chuyển hướng sang trang checkout (bạn cần tạo file checkout.html)
  window.location.href = "checkout.html?source=cart";
};
// Hàm này sẽ chạy khi mở trang detail.html
function hienThiChiTiet() {
  const vungDetail = document.getElementById("product-detail");
  if (!vungDetail) return;

  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'));

  const tivi = danhSachTivi.find(t => t.id === productId);

  // 3. Hiển thị nội dung

  if (!tivi) {
    vungDetail.innerHTML = "<p style='text-align:center;'>Sản phẩm không tồn tại.</p>";
    return;
  }

  vungDetail.innerHTML = `
    <div class="detail-container">
    <div class="detail-img">
      <img src="${tivi.anh}" alt="${tivi.ten}">
    </div>
    <div class="detail-info">
      <h1>${tivi.ten}</h1>
      <p class="detail-price">${tivi.gia}</p>
      <p class="detail-desc">...</p>
      
      <div class="card-buttons" style="margin-top: 20px; padding: 0;">
        <button class="btn-add" onclick="themVaoGio(${tivi.id})">Thêm vào giỏ hàng</button>
        <button class="btn-buy" onclick="muaNgay(${tivi.id})">Mua ngay</button>
      </div>
    </div>
  </div>
`;
}

// Chạy hàm hiển thị khi web load xong
hienThiTivi();
hienThiGioHang();
hienThiChiTiet();