import React from 'react';
import flexStyle from './item.module.css';

export default function FlexLayout({ children, className, dir, style }) {
  return (
    <div
      className={`${flexStyle.flex_layout} ${className}`}
      style={{ flexDirection: dir, ...style }}
    >
      {children}
    </div>
  );
}
