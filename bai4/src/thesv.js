import React, { useState } from 'react';

function TheSinhVien(props) {
  const [hienThiChiTiet, setHienThiChiTiet] = useState(false);

  const doiTrangThaiXem = () => {
    setHienThiChiTiet(!hienThiChiTiet);
  };

  return (
    <div className="khung-sinh-vien">
      <h2>{props.thongTin.hoTen}</h2>

      <button onClick={doiTrangThaiXem}>
        {hienThiChiTiet ? 'Ẩn chi tiết' : 'Xem chi tiết'}
      </button>

      {hienThiChiTiet && (
        <div className="phan-chi-tiet">
          <p>Tuổi: {props.thongTin.tuoi}</p>
          <p>Lớp: {props.thongTin.lop}</p>
        </div>
      )}
    </div>
  );
}

export default TheSinhVien;