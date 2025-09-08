import React from 'react';

function ManHinhThoiGian(props) {
  return (
    <div className="man-hinh-so">
      {props.thoiGian.toLocaleTimeString()}
    </div>
  );
}

export default ManHinhThoiGian;