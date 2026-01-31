window.getDataNhanVien = async () => {
  let res = await axios.get(
    `https://svcy.myclass.vn/api/QuanLyNhanVienApi/LayDanhSachNhanVien`,
  );
  let html = "";
  for (let nv of res.data) {
    html += `<tr>
            <td>${nv.maNhanVien}</td>
            <td>${nv.tenNhanVien}</td>
            <td>${nv.chucVu}</td>
            <td>${nv.heSoChucVu}</td>
            <td>${nv.luongCoBan}</td>
            <td>${nv.soGioLamTrongThang}</td>
            <td> 
                <button class="btn btn-primary mx-2" onclick="layThongTinNhanVien('${nv.maNhanVien}')">Sửa </button>
                <button class="btn btn-danger"  data-bs-toggle="modal"
                                data-bs-target="#exampleModal" onclick="xoaNhanVienApi('${nv.maNhanVien}')">Xoá </button>
            </td>
        </tr>`;
  }
  document.querySelector("tbody").innerHTML = html;
};

getDataNhanVien();

window.layThongTinNhanVien = async (maNhanVien) => {
  let res = await axios.get(
    `https://svcy.myclass.vn/api/QuanLyNhanVienApi/LayThongTinNhanVien?maNhanVien=${maNhanVien}`,
  );
  let nvEdit = res.data;
  document.querySelector("#maNhanVien").value = nvEdit.maNhanVien;
  document.querySelector("#tenNhanVien").value = nvEdit.tenNhanVien;
  document.querySelector("#chucVu").value = nvEdit.chucVu;
  document.querySelector("#heSoChucVu").value = nvEdit.heSoChucVu;
  document.querySelector("#luongCoBan").value = nvEdit.luongCoBan;
  document.querySelector("#soGioLamTrongThang").value =
    nvEdit.soGioLamTrongThang;
};

document.querySelector("form").onsubmit = (e) => {
  e.preventDefault();

  let nv = {};
  let arrInput = document.querySelectorAll(
    "form .form-control,form .form-select",
  );
  for (let input of arrInput) {
    let { id, value } = input;
    nv[input.id] = input.value;
  }
  console.log(456);
  themNhanVienApi(nv);
};

window.themNhanVienApi = async (nvPost) => {
  let res = await axios.post(
    `https://svcy.myclass.vn/api/QuanLyNhanVienApi/ThemNhanVien`,
    nvPost,
  );
  document.querySelector(".modal-body").innerText = res.data;
  getDataNhanVien();
};

document.querySelector("form .btn-primary").onclick = (e) => {
  e.preventDefault();

  let nv = {};
  let arrInput = document.querySelectorAll(
    "form .form-control,form .form-select",
  );
  for (let input of arrInput) {
    let { id, value } = input;
    nv[input.id] = input.value;
  }
  capNhatNhanVienApi(nv.maNhanVien, nv);
};

window.capNhatNhanVienApi = async (maNhanVien, nvPUT) => {
  let res = await axios.put(
    `https://svcy.myclass.vn/api/QuanLyNhanVienApi/CapNhatThongTinNhanVien?maNhanVien=${maNhanVien}`,
    nvPUT,
  );
  document.querySelector(".modal-body").innerText = res.data;
  getDataNhanVien();
};

window.xoaNhanVienApi = async (maNhanVien) => {
  let res = await axios.delete(
    `https://svcy.myclass.vn/api/QuanLyNhanVienApi/XoaNhanVien?maSinhVien=${maNhanVien}`,
  );
  document.querySelector(".modal-body").innerText = res.data;
  getDataNhanVien();
};
