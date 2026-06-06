$(document).ready(function() {
    
    var danhSachPhieuMuon = [];
    var duLieuLuuTru = localStorage.getItem("libraryBorrows");
    
    if (duLieuLuuTru !== null) {
        danhSachPhieuMuon = JSON.parse(duLieuLuuTru);
    }

    $("#btn-open-modal").click(function() {
        xoaTrangForm();
        $("#borrowModal").removeClass("hidden");
    });

    function dongForm() {
        $("#borrowModal").addClass("hidden");
        xoaTrangForm();
    }

    $("#btn-close-modal").click(function() {
        dongForm();
    });
    
    $("#btn-cancel-form").click(function() {
        dongForm();
    });

    function baoLoi(idText, noiDungLoi) {
        $("#error-" + idText).text(noiDungLoi);
    }

    function xoaLoi(idText) {
        $("#error-" + idText).text("");
    }

    function xoaTrangForm() {
        $("#borrowForm")[0].reset();
        $("#editKeyId").val("");
        $("#modal-title").text("Thêm Phiếu Mượn Mới");
        $(".error-feedback").text("");
    }

    function layNgayHomNay() {
        var homNay = new Date();
        var nam = homNay.getFullYear();
        var thang = homNay.getMonth() + 1;
        var ngay = homNay.getDate();
        
        if (thang < 10) thang = "0" + thang;
        if (ngay < 10) ngay = "0" + ngay;
        
        return nam + "-" + thang + "-" + ngay;
    }

    function kiemTraHopLe() {
        var formHopLe = true;
        var ngayHomNay = layNgayHomNay();

        var maPhieu = $("#borrowId").val().trim().toUpperCase();
        $("#borrowId").val(maPhieu);
        var regexMaPhieu = /^PM-\d{4}$/;
        
        if (maPhieu === "") {
            baoLoi("borrowId", "Mã phiếu mượn không được để trống.");
            formHopLe = false;
        } else if (regexMaPhieu.test(maPhieu) === false) {
            baoLoi("borrowId", "Mã phiếu phải có định dạng PM-XXXX (ví dụ: PM-2048).");
            formHopLe = false;
        } else {
            var viTriDangSua = $("#editKeyId").val();
            var biTrungMa = false;
            
            if (viTriDangSua === "") {
                for (var i = 0; i < danhSachPhieuMuon.length; i++) {
                    if (danhSachPhieuMuon[i].borrowId === maPhieu) {
                        biTrungMa = true;
                        break;
                    }
                }
            }

            if (biTrungMa === true) {
                baoLoi("borrowId", "Mã phiếu mượn này đã tồn tại trong danh sách!");
                formHopLe = false;
            } else {
                xoaLoi("borrowId");
            }
        }

        var hoTen = $("#borrowerName").val().trim();
        var regexHoTen = /^[a-zA-ZÀ-ỹ\s]+$/;
        
        if (hoTen === "") {
            baoLoi("borrowerName", "Họ tên người mượn không được để trống.");
            formHopLe = false;
        } else if (hoTen.length < 2 || hoTen.length > 40) {
            baoLoi("borrowerName", "Họ tên phải từ 2 đến 40 ký tự.");
            formHopLe = false;
        } else if (regexHoTen.test(hoTen) === false) {
            baoLoi("borrowerName", "Họ tên chỉ được chứa chữ cái và khoảng trắng.");
            formHopLe = false;
        } else {
            xoaLoi("borrowerName");
        }

        var maSach = $("#bookId").val().trim().toUpperCase();
        $("#bookId").val(maSach);
        var regexMaSach = /^BK\d{5}$/;
        
        if (maSach === "") {
            baoLoi("bookId", "Mã sách không được để trống.");
            formHopLe = false;
        } else if (regexMaSach.test(maSach) === false) {
            baoLoi("bookId", "Mã sách phải bắt đầu bằng BK và 5 số.");
            formHopLe = false;
        } else {
            xoaLoi("bookId");
        }

        var theLoai = $("#category").val();
        if (theLoai === "") {
            baoLoi("category", "Vui lòng chọn thể loại sách.");
            formHopLe = false;
        } else {
            xoaLoi("category");
        }

        var ngayMuon = $("#borrowDate").val();
        if (ngayMuon === "") {
            baoLoi("borrowDate", "Ngày mượn không được để trống.");
            formHopLe = false;
        } else if (ngayMuon > ngayHomNay) {
            baoLoi("borrowDate", "Ngày mượn không được lớn hơn ngày hôm nay.");
            formHopLe = false;
        } else {
            xoaLoi("borrowDate");
        }

        var ngayTra = $("#returnDate").val();
        if (ngayTra === "") {
            baoLoi("returnDate", "Hạn trả không được để trống.");
            formHopLe = false;
        } else if (ngayMuon !== "" && ngayTra < ngayMuon) {
            baoLoi("returnDate", "Hạn trả phải lớn hơn hoặc bằng ngày mượn.");
            formHopLe = false;
        } else if (ngayMuon !== "" && ngayTra !== "") {
            var thoiGianMuon = new Date(ngayMuon).getTime();
            var thoiGianTra = new Date(ngayTra).getTime();
            var chenhLech = thoiGianTra - thoiGianMuon;
            var soNgay = chenhLech / (1000 * 3600 * 24);
            
            if (soNgay > 30) {
                baoLoi("returnDate", "Hạn trả không được vượt quá 30 ngày.");
                formHopLe = false;
            } else {
                xoaLoi("returnDate");
            }
        } else {
            xoaLoi("returnDate");
        }

        var soDienThoai = $("#phone").val().trim();
        var regexSDT = /^(03|05|07|08|09)\d{8}$/;
        if (soDienThoai === "") {
            baoLoi("phone", "Số điện thoại không được để trống.");
            formHopLe = false;
        } else if (regexSDT.test(soDienThoai) === false) {
            baoLoi("phone", "Số điện thoại gồm 10 số, bắt đầu bằng 03,05,07,08,09.");
            formHopLe = false;
        } else {
            xoaLoi("phone");
        }

        var email = $("#email").val().trim();
        var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            baoLoi("email", "Email không được để trống.");
            formHopLe = false;
        } else if (regexEmail.test(email) === false) {
            baoLoi("email", "Sai cấu trúc email.");
            formHopLe = false;
        } else if (email.toLowerCase().endsWith("@library.vn") === false) {
            baoLoi("email", "Email phải kết thúc bằng '@library.vn'.");
            formHopLe = false;
        } else {
            xoaLoi("email");
        }

        var trangThai = $("#status").val();
        if (trangThai === "") {
            baoLoi("status", "Vui lòng chọn trạng thái.");
            formHopLe = false;
        } else {
            xoaLoi("status");
        }

        var ghiChu = $("#note").val().trim();
        var regexHTML = /<script>|<iframe>|<img>/i;
        if (ghiChu.length > 120) {
            baoLoi("note", "Ghi chú không quá 120 ký tự.");
            formHopLe = false;
        } else if (regexHTML.test(ghiChu) === true) {
            baoLoi("note", "Cấm nhập các thẻ HTML gây hại.");
            formHopLe = false;
        } else {
            xoaLoi("note");
        }

        return formHopLe;
    }

    $("#borrowForm").submit(function(e) {
        e.preventDefault();

        var formDuocDuyet = kiemTraHopLe();
        if (formDuocDuyet === false) {
            return;
        }

        var phieuMuonMoi = {
            borrowId: $("#borrowId").val().trim(),
            borrowerName: $("#borrowerName").val().trim(),
            bookId: $("#bookId").val().trim(),
            category: $("#category").val(),
            borrowDate: $("#borrowDate").val(),
            returnDate: $("#returnDate").val(),
            phone: $("#phone").val().trim(),
            email: $("#email").val().trim(),
            status: $("#status").val(),
            note: $("#note").val().trim()
        };

        var viTriDangSua = $("#editKeyId").val();

        if (viTriDangSua === "") {
            danhSachPhieuMuon.push(phieuMuonMoi);
        } else {
            danhSachPhieuMuon[parseInt(viTriDangSua)] = phieuMuonMoi;
        }

        localStorage.setItem("libraryBorrows", JSON.stringify(danhSachPhieuMuon));
        
        dongForm();
        veLaiBangVaThongKe();
    });

    function veLaiBangVaThongKe() {
        var bangHienThi = $("#borrowTableBody");
        bangHienThi.empty();

        var tongSoPhieu = 0;
        var soPhieuDangMuon = 0;
        var soPhieuDaTra = 0;

        if (danhSachPhieuMuon.length === 0) {
            bangHienThi.append("<tr><td colspan='11' class='text-center'>Danh sách trống. Vui lòng thêm phiếu mượn.</td></tr>");
        } else {
            for (var i = 0; i < danhSachPhieuMuon.length; i++) {
                var phieu = danhSachPhieuMuon[i];
                tongSoPhieu++;

                var theTrangThai = "";
                if (phieu.status === "Đang mượn") {
                    theTrangThai = "<span style='color: #ea580c; background: #fff7ed; padding: 4px; border-radius: 4px;'>Đang mượn</span>";
                    soPhieuDangMuon++;
                } else {
                    theTrangThai = "<span style='color: #16a34a; background: #f0fdf4; padding: 4px; border-radius: 4px;'>Đã trả</span>";
                    soPhieuDaTra++;
                }

                var mangNgayMuon = phieu.borrowDate.split("-");
                var ngayMuonDep = mangNgayMuon[2] + "/" + mangNgayMuon[1] + "/" + mangNgayMuon[0];

                var mangNgayTra = phieu.returnDate.split("-");
                var ngayTraDep = mangNgayTra[2] + "/" + mangNgayTra[1] + "/" + mangNgayTra[0];

                var dongHTML = "<tr>";
                dongHTML += "<td><strong>" + phieu.borrowId + "</strong></td>";
                dongHTML += "<td>" + phieu.borrowerName + "</td>";
                dongHTML += "<td>" + phieu.bookId + "</td>";
                dongHTML += "<td>" + phieu.category + "</td>";
                dongHTML += "<td>" + ngayMuonDep + "</td>";
                dongHTML += "<td>" + ngayTraDep + "</td>";
                dongHTML += "<td>" + phieu.phone + "</td>";
                dongHTML += "<td>" + phieu.email + "</td>";
                dongHTML += "<td>" + theTrangThai + "</td>";
                dongHTML += "<td>" + (phieu.note ? phieu.note : "-") + "</td>";
                dongHTML += "<td class='text-center'>";
                dongHTML += "<button class='btn btn-mini btn-mini-edit' data-index='" + i + "'>Sửa</button> ";
                dongHTML += "<button class='btn btn-mini btn-mini-delete' data-index='" + i + "'>Xóa</button>";
                dongHTML += "</td>";
                dongHTML += "</tr>";

                bangHienThi.append(dongHTML);
            }
        }

        $("#stat-total").text(tongSoPhieu);
        $("#stat-borrowing").text(soPhieuDangMuon);
        $("#stat-returned").text(soPhieuDaTra);
    }

    $("body").on("click", ".btn-mini-edit", function() {
        var viTri = $(this).attr("data-index");
        var phieuCanSửa = danhSachPhieuMuon[viTri];
        
        $("#editKeyId").val(viTri);
        $("#borrowId").val(phieuCanSửa.borrowId);
        $("#borrowerName").val(phieuCanSửa.borrowerName);
        $("#bookId").val(phieuCanSửa.bookId);
        $("#category").val(phieuCanSửa.category);
        $("#borrowDate").val(phieuCanSửa.borrowDate);
        $("#returnDate").val(phieuCanSửa.returnDate);
        $("#phone").val(phieuCanSửa.phone);
        $("#email").val(phieuCanSửa.email);
        $("#status").val(phieuCanSửa.status);
        $("#note").val(phieuCanSửa.note);

        $("#modal-title").text("Chỉnh Sửa Phiếu Mượn");
        $("#borrowModal").removeClass("hidden");
    });

    $("body").on("click", ".btn-mini-delete", function() {
        var viTri = $(this).attr("data-index");
        var maPhieu = danhSachPhieuMuon[viTri].borrowId;

        var xacNhan = confirm("Bạn có chắc chắn muốn xóa phiếu mượn mã " + maPhieu + " không?");
        if (xacNhan === true) {
            danhSachPhieuMuon.splice(viTri, 1);
            localStorage.setItem("libraryBorrows", JSON.stringify(danhSachPhieuMuon));
            veLaiBangVaThongKe();
        }
    });

    veLaiBangVaThongKe();
});