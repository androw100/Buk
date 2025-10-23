import React from 'react';
import style from './unit3.module.css';
import Measure from '../../../../components/Measure/Measure';
import background from '../../../../../../assets/resources/туц.svg';
export default function Unit_3() {
  return (
    <div
      className={style.main}
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
      }}
    ></div>
  );
}
