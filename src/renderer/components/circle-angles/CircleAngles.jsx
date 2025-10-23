import React from 'react';
import style from './circleAngles.module.css';
import { AngleConverter } from '../../utils/AnglesConverter';
import Degree from './Degree';

export default function CircleAngles({ size }) {
  return (
    <div
      className={style.main}
      style={{
        width: size,
        height: size,
      }}
    >
      <div className={style.container}>
        {Array.from({ length: 360 }).map((_, i) => {
          return <Degree r={size / 2} angle={i} />;
        })}
      </div>
    </div>
  );
}
