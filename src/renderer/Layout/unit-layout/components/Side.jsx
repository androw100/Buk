import React from 'react';
import style from './side.module.css';

export default function Side({ children }) {
  return <div className={style.side}>{children}</div>;
}
