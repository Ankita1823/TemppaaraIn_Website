import React from 'react';

const PlaceholderImage = ({ width = 300, height = 300, text = "Product" }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width={width} height={height} fill="#F5F5F5" />
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize="16"
        fill="#999"
      >
        {text}
      </text>
    </svg>
  );
};

export default PlaceholderImage;
