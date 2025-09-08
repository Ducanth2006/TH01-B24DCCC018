import React, { useState, useEffect } from 'react';
import ManHinhThoiGian from './manhinhdongho';
import './App.css';

function App() {
  const [gioHienTai, setGioHienTai] = useState(new Date());

  useEffect(() => {
    const boDemGio = setInterval(() => {
      setGioHienTai(new Date());
    }, 1000);

    return () => {
      clearInterval(boDemGio);
    };
  }, []);

  return (
    <div className="co-may-thoi-gian">
      <h1>Bây giờ là:</h1>
      <ManHinhThoiGian thoiGian={gioHienTai} />
    </div>
  );
}

export default App;
