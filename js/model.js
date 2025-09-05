class NhanVien {
  constructor(
    taikhoan,
    hoten,
    email,
    matkhau,
    ngaylam,
    luongCB,
    chucvu,
    gioLam
  ) {
    this.taikhoan = taikhoan;
    this.hoten = hoten;
    this.email = email;
    this.matkhau = matkhau;
    this.ngaylam = ngaylam;
    this.luongCB = luongCB;
    this.chucvu = chucvu;
    this.gioLam = gioLam;
  }
  tongLuong() {
    if (this.chucvu === "Sếp") {
      return this.luongCB * 3;
    } else if (this.chucvu === "Trưởng phòng") {
      return this.luongCB * 2;
    }
    return this.luongCB;
  }
  xepLoai() {
    if (this.gioLam >= 192) {
      return "Xuất sắc";
    } else if (this.gioLam >= 176) {
      return "Giỏi";
    } else if (this.gioLam >= 160) {
      return "Khá";
    } else {
      return "Trung bình";
    }
  }
}
