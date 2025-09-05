let layThongTinNV = () => {
  let taikhoan = document.getElementById("tknv").value.trim();
  let hoten = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let matkhau = document.getElementById("password").value.trim();
  let ngaylam = document.getElementById("datepicker").value.trim();
  let luongCB = document.getElementById("luongCB").value.trim() * 1;
  let chucvu = document.getElementById("chucvu").value.trim();
  let gioLam = document.getElementById("gioLam").value.trim() * 1;

  return new NhanVien(
    taikhoan,
    hoten,
    email,
    matkhau,
    ngaylam,
    luongCB,
    chucvu,
    gioLam
  );
};
// 1. In ra table danh sách nhân viên
function renderNhanVien(arr) {
  var contentHTML = "";
  arr.forEach((nv) => {
    contentHTML += `
            <tr>
                <td>${nv.taikhoan}</td>
                <td>${nv.hoten}</td>
                <td>${nv.email}</td>
                <td>${nv.ngaylam}</td>
                <td>${nv.chucvu}</td>
                <td>${nv.tongLuong().toLocaleString()}</td>
                <td>${nv.xepLoai()}</td>
                <td>
                    <button class="btn btn-danger mt-2 mb-2" onclick="xoaNhanVien('${
                      nv.taikhoan
                    }')">Xóa</button>
                    <button class="btn btn-warning mt-2 mb-2" onclick="chinhsuaNhanVien('${
                      nv.taikhoan
                    }')">Sửa</button>
                </td>

            </tr>
        `;
  });
  document.getElementById("tableDanhSach").innerHTML = contentHTML;
}

// Hàm bỏ dấu tiếng Việt
function xoaDau(str) {
  return str
    .normalize("NFD")               // tách chữ và dấu
    .replace(/[\u0300-\u036f]/g, "") // xóa dấu
    .toLowerCase();                  // chuyển về chữ thường
}