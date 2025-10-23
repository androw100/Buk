import React from 'react';
import style from './rationalCounter.module.css';
import background from '../../../../assets/resources/Counter.png';

export default function RationalCounter() {
  return (
    <div className={style.main}>
      <div className={style.measure}></div>
      <img src={background} alt="background" className={style.background} />
    </div>
  );
}
