import React from 'react';
import TheSinhVien from './thesv';
import './App.css';

function App() {
  const danhSachLop = [
    { id: 1, hoTen: 'Phạm thị thanh', tuoi: 19, lop: 'udu1' },
    { id: 2, hoTen: 'Cristian Ronaldo', tuoi: 40, lop: 'attt1' },
    { id: 3, hoTen: 'Messi', tuoi: 38, lop: 'qtkd' }
  ];

  return (
    <div className="container">
      <h1>Thông Tin Lớp Học</h1>
      {danhSachLop.map(sinhVien => (
        <TheSinhVien key={sinhVien.id} thongTin={sinhVien} />
      ))}
    </div>
  );
}

export default App;