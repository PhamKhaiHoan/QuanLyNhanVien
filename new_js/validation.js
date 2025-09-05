let ktTKNV = (taikhoan, arrDSNV) => {
  let regex = /^[0-9]{4,6}$/;

  if (taikhoan === "") {
    document.getElementById("tbTKNV").innerHTML =
      "Tài khoản không được để trống!";
    document.getElementById("tbTKNV").style.display = "inline-block";
    return false;
  }

  if (!regex.test(taikhoan)) {
    document.getElementById("tbTKNV").innerHTML =
      "Tài khoản phải là ký số và có chiều dài từ 4 đến 6!";
    document.getElementById("tbTKNV").style.display = "inline-block";
    return false;
  }

  // Kiểm tra trùng tài khoản
  let isExist = arrDSNV.some((nv) => nv.taikhoan === taikhoan);
  if (isExist) {
    document.getElementById("tbTKNV").innerHTML = "Tài khoản đã tồn tại!";
    document.getElementById("tbTKNV").style.display = "inline-block";
    return false;
  }

  document.getElementById("tbTKNV").innerHTML = "";
  return true;
};

let ktTenNV = (hoten) => {
  let regex =
    /^[a-zA-ZÀÁÂÃÈÉÊẾÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ\s]+$/;

  if (hoten === "") {
    document.getElementById("tbTen").innerHTML = "Họ tên không được để trống!";
    document.getElementById("tbTen").style.display = "inline-block";
    return false;
  }

  if (!regex.test(hoten)) {
    document.getElementById("tbTen").innerHTML =
      "Họ tên phải là chữ và có độ dài từ 2 đến 30!";
    document.getElementById("tbTen").style.display = "inline-block";
    return false;
  }

  document.getElementById("tbTen").innerHTML = "";
  return true;
};

let ktEmail = (email) => {
  let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    document.getElementById("tbEmail").innerHTML = "Email không được để trống!";
    document.getElementById("tbEmail").style.display = "inline-block";
    return false;
  }

  if (!regex.test(email)) {
    document.getElementById("tbEmail").innerHTML = "Email không hợp lệ!";
    document.getElementById("tbEmail").style.display = "inline-block";
    return false;
  }

  document.getElementById("tbEmail").innerHTML = "";
  return true;
};

let ktMatKhau = (matkhau) => {
  let regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,10}$/;

  if (matkhau === "") {
    document.getElementById("tbMatKhau").innerHTML =
      "Mật khẩu không được để trống!";
    document.getElementById("tbMatKhau").style.display = "inline-block";
    return false;
  }

  if (!regex.test(matkhau)) {
    document.getElementById("tbMatKhau").innerHTML =
      "Mật khẩu phải dài từ 6 đến 10 ký tự và chứa ít nhất 1 ký tự số, 1 ký tự in hoa, 1 ký tự thường, 1 ký tự đặc biệt!";
    document.getElementById("tbMatKhau").style.display = "inline-block";
    return false;
  }

  document.getElementById("tbMatKhau").innerHTML = "";
  return true;
};

let ktNgayLam = (ngaylam) => {
  let regex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/(19|20)\d\d$/;
  if (ngaylam === "") {
    document.getElementById("tbNgay").innerHTML =
      "Ngày làm không được để trống!";
    document.getElementById("tbNgay").style.display = "inline-block";
    return false;
  }

  if (!regex.test(ngaylam)) {
    document.getElementById("tbNgay").innerHTML = "Ngày làm không hợp lệ!";
    document.getElementById("tbNgay").style.display = "inline-block";
    return false;
  }

  document.getElementById("tbNgay").innerHTML = "";
  return true;
};

let ktLuongCB = (luongCB) => {
  let regex = /^[0-9]+$/;

  if (luongCB === "" || !regex.test(luongCB)) {
    document.getElementById("tbLuongCB").innerHTML =
      "Lương cơ bản phải là số và không được để trống!";
    document.getElementById("tbLuongCB").style.display = "inline-block";
    return false;
  }

  if (luongCB === "") {
    document.getElementById("tbLuongCB").innerHTML =
      "Lương cơ bản không được để trống!";
    document.getElementById("tbLuongCB").style.display = "inline-block";
    return false;
  }

  if (luongCB < 1000000 || luongCB > 20000000) {
    document.getElementById("tbLuongCB").innerHTML =
      "Lương cơ bản phải từ 1.000.000 đến 20.000.000!";
    document.getElementById("tbLuongCB").style.display = "inline-block";
    return false;
  }

  document.getElementById("tbLuongCB").innerHTML = "";
  return true;
};

let ktChucVu = (chucvu) => {
  if (chucvu === "Chọn chức vụ") {
    document.getElementById("tbChucVu").innerHTML =
      "Chức vụ không được để trống!";
    document.getElementById("tbChucVu").style.display = "inline-block";
    return false;
  }
  document.getElementById("tbChucVu").innerHTML = "";
  return true;
};

let ktGioLam = (gioLam) => {
  let regex = /^[0-9]+$/;

  if (gioLam === "" || !regex.test(gioLam)) {
    document.getElementById("tbGiolam").innerHTML =
      "Giờ làm phải là số và không được để trống!";
    document.getElementById("tbGiolam").style.display = "inline-block";
    return false;
  }
  if (gioLam === "") {
    document.getElementById("tbGiolam").innerHTML =
      "Giờ làm không được để trống!";
    document.getElementById("tbGiolam").style.display = "inline-block";
    return false;
  }
  if (gioLam < 80 || gioLam > 200) {
    document.getElementById("tbGiolam").innerHTML =
      "Giờ làm phải từ 80 đến 200!";
    document.getElementById("tbGiolam").style.display = "inline-block";
    return false;
  }
  document.getElementById("tbGiolam").innerHTML = "";
  return true;
};
