import React from 'react';
import style from './circleAngles.module.css';
import { AngleConverter } from '../../utils/AnglesConverter';

const DegreeVariants = (angle) => {
  return {
    normal: {
      'background-color': 'rgba(0, 0, 0, 0.18)',
    },
    bold: {
      'background-color': 'rgba(0, 0, 0, 1)',
      '--content': `"${angle}"`,
    },
  };
};

export default function Degree({ r, angle }) {
  const radianAngle = ((angle - 90) * Math.PI) / 180;
  const top = r + r * Math.sin(radianAngle);
  const left = r + r * Math.cos(radianAngle);
  const flag = angle % 30 === 0 ? 'bold' : 'normal';
  return (
    <div
      className={style.degree}
      style={{
        position: 'absolute',
        top: top,
        left: left,
        transform: `translate(-50%, -50%) rotate(${angle}deg)`,
        ...DegreeVariants(angle)[flag],
      }}
    ></div>
  );
}
