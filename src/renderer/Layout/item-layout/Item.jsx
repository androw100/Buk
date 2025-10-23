import React from 'react';
import style from './item.module.css';

export default function Item({ children, style }) {
  return <div style={{ ...style }}>{children}</div>;
}
