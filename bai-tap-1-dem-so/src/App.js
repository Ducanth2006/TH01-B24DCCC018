import React, { useState } from 'react';
import HienThiSo from './bai1';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const tang = () => {
    setCount(count + 1);
  };

  const giam = () => {
    setCount(count - 1);
  };

  return (
    <div className="App">
      <p>Giá trị hiện tại:</p>
      <HienThiSo giaTri={count} />
      <button onClick={giam}> -</button>
      <button onClick={tang}> +</button>
    </div>
  );
}

export default App;