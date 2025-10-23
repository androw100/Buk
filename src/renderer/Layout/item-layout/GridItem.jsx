import React from 'react';
import itemStyle from './item.module.css';

export default function GridItem({ children, style }) {
  return (
    <div className={itemStyle.grid_item} style={{ ...style }}>
      {children}
    </div>
  );
}
