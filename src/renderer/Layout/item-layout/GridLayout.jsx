import React from 'react';
import gridStyle from './item.module.css';

export default function GridLayout({ children, className, style }) {
  return (
    <div
      className={`${gridStyle.GridLayout} ${className}`}
      style={{
        ...style,
      }}
    >
      {children}
    </div>
  );
}
