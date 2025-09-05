let arrDSNV = [];
// DATAJSON
let dataJson = localStorage.getItem("DSNV");
arrDSNV = JSON.parse(dataJson) || [];

arrDSNV = arrDSNV.map((nv) => {
  // Detructuring
  var { taikhoan, hoten, email, matkhau, ngaylam, luongCB, chucvu, gioLam } =
    nv;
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
});

renderNhanVien(arrDSNV);
// END DATAJSON
let moLayoutThemNhanVien = () => {
  // Xóa các trường khi mở layout nhập liệu
  document.getElementById("tknv").value = "";
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
  document.getElementById("luongCB").value = "";
  document.getElementById("chucvu").value = "Chọn chức vụ";
  document.getElementById("gioLam").value = "";
  // Ẩn các thẻ thông báo
  document.getElementById("tbTKNV").style.display = "none";
  document.getElementById("tbTen").style.display = "none";
  document.getElementById("tbEmail").style.display = "none";
  document.getElementById("tbMatKhau").style.display = "none";
  document.getElementById("tbNgay").style.display = "none";
};

// 2. Thêm nhân viên mới
let themNhanVien = () => {
  let nv = layThongTinNV();

  var isValid =
    ktTKNV(nv.taikhoan, arrDSNV) &
    ktTenNV(nv.hoten) &
    ktEmail(nv.email) &
    ktMatKhau(nv.matkhau) &
    ktNgayLam(nv.ngaylam) &
    ktLuongCB(nv.luongCB) &
    ktChucVu(nv.chucvu) &
    ktGioLam(nv.gioLam);

  if (!isValid) {
    return;
  }
  arrDSNV.push(nv);
  // Lưu data xuống localStorage
  var dataJson = JSON.stringify(arrDSNV);
  localStorage.setItem("DSNV", dataJson);

  renderNhanVien(arrDSNV);
  $("#myModal").modal("hide");
};

// 7. Xóa nhân viên
let xoaNhanVien = (tk) => {
  arrDSNV = arrDSNV.filter((nv) => nv.taikhoan !== tk);
  // Cập nhật lại data xuống localStorage sau khi xóa
  var dataJson = JSON.stringify(arrDSNV);
  localStorage.setItem("DSNV", dataJson);

  renderNhanVien(arrDSNV);
};

// 8. Chỉnh sửa nhân viên
let chinhsuaNhanVien = (tk) => {
  $("#myModal").modal("show"); // Hiện modal

  $("#btnThemNV").hide(); // ẩn nút thêm NV
  document.getElementById("tknv").disabled = true; // ẩn tài khoản

  $("#myModal").on("hidden.bs.modal", function () {
    $("#btnThemNV").show(); // hiện lại nút thêm NV
    document.getElementById("tknv").disabled = false; // hiện lại tài khoản
  });

  let nv = arrDSNV.find((nv) => nv.taikhoan === tk);

  document.getElementById("tknv").value = nv.taikhoan;
  document.getElementById("name").value = nv.hoten;
  document.getElementById("email").value = nv.email;
  document.getElementById("password").value = nv.matkhau;
  document.getElementById("datepicker").value = nv.ngaylam;
  document.getElementById("luongCB").value = nv.luongCB;
  document.getElementById("chucvu").value = nv.chucvu;
  document.getElementById("gioLam").value = nv.gioLam;
};

// Cập nhật nhân viên
let capNhatNhanVien = () => {
  let nv = layThongTinNV();

  var isValid =
    ktTenNV(nv.hoten) &
    ktEmail(nv.email) &
    ktMatKhau(nv.matkhau) &
    ktNgayLam(nv.ngaylam) &
    ktLuongCB(nv.luongCB) &
    ktChucVu(nv.chucvu) &
    ktGioLam(nv.gioLam);

  if (!isValid) {
    return;
  }

  let index = arrDSNV.findIndex((item) => item.taikhoan === nv.taikhoan);

  arrDSNV[index] = nv;
  // Cập nhật lại data xuống localStorage sau khi chỉnh sửa
  var dataJson = JSON.stringify(arrDSNV);
  localStorage.setItem("DSNV", dataJson);
  
  renderNhanVien(arrDSNV);
  $("#myModal").modal("hide");
};

// 9. Tìm Nhân Viên theo loại
let timKiemNhanVien = () => {
  let keyword = xoaDau(document.getElementById("searchName").value.trim());

  if (keyword === "") {
    renderNhanVien(arrDSNV);
  } else {
    let nv = arrDSNV.filter((nv) => xoaDau(nv.xepLoai()).includes(keyword));
    renderNhanVien(nv);
  }
};
