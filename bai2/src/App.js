import React, { useState } from 'react';
import CongViec from './bai2';
import './App.css';

function App() {
  const [viecCanLam, setViecCanLam] = useState('');
  const [danhSach, setDanhSach] = useState([]);

  const xuLyNhapLieu = (event) => {
    setViecCanLam(event.target.value);
  };

  const themCongViec = () => {
    if (viecCanLam.trim() !== '') {
      setDanhSach([...danhSach, viecCanLam]);
      setViecCanLam('');
    }
  };

  return (
    <div className="App">
      <h2>Danh sách công việc</h2>
      <div>
        <input 
          type="text" 
          value={viecCanLam} 
          onChange={xuLyNhapLieu} 
          placeholder="Nhập công việc" 
        />
        <button onClick={themCongViec}>Thêm</button>
      </div>
      <div>
        {danhSach.map((viec, index) => (
          <CongViec key={index} ten={viec} />
        ))}
      </div>
    </div>
  );
}

export default App;