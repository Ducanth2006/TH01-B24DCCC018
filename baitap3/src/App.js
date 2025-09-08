import React, { useState } from 'react';
import HopMauKyDieu from './bai3';
import './App.css';

function App() {
  // Chỉ thay đổi ở dòng này
  const [mauHienTai, setMauHienTai] = useState(null);

  const danhSachMau = ['red', 'green', 'blue', 'yellow'];

  return (
    <div className="bang-dieu-khien">
      <h1>Bài 3 ứng dụng đổi 4 màu hình vuông </h1>
      <div>
        {danhSachMau.map(mau => (
          <button 
            key={mau} 
            className="nut-bam-mau"
            onClick={() => setMauHienTai(mau)}
          >
            {mau}
          </button>
        ))}
      </div>

      <HopMauKyDieu mauNen={mauHienTai} />
    </div>
  );
}

export default App;