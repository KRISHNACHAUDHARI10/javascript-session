import React from 'react';

const ColorList = ({ colors }) => {
  return (
    <ul>
      {colors.map((color, index) => (
        <li key={index}>{color}</li>
      ))}
    </ul>
  );
};
export default ColorList;