import React from 'react';
import itemStyle from './item.module.css';

export default function FlexItem({ children, className, dir, gap, style }) {
  return (
    <div
      className={`${itemStyle.flex_item} ${className}`}
      style={{ 'flex-direction': dir, gap: gap, ...style }}
    >
      {children}
    </div>
  );
}
