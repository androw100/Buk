import React, { useEffect, useState } from 'react';
import style from './measure.module.css';
import { max } from '../../utils/max';
import { DuConvert } from '../../utils/DuConverter';

export default function Measure({
  value,
  reset = false,
  onData = () => {},
  endAngle = 60,
}) {
  let height = 40;
  let width = 100;
  let borderSize = 1;

  const [rotation, setRotation] = useState(0);
  const [unitsAngle, setUnitsAngle] = useState(6);

  useEffect(() => {
    if (reset) {
      setRotation(0);
    }
  }, [reset]);

  useEffect(() => {
    setRotation((prev) => {
      return (prev || 0) + 0.5 * Math.sign(value);
    });
  }, [value]);

  useEffect(() => {
    onData(rotation || 0);
  }, [rotation]);

  const renderMarks = () => {
    const marks = [];
    const totalMarks = 360;
    const radius = 50;

    for (let i = 0; i < totalMarks; i += unitsAngle) {
      const angle = i * (Math.PI / 180); // Convert angle to radians

      if (i % 5 === 0) {
        marks.push(
          <div
            key={i}
            className={style.unit}
            style={{
              position: 'absolute',
              height: '9px',
              top: `${max(height, width) / 2 + radius * Math.sin(-angle)}px`,
              left: `${max(height, width) / 2 + radius * Math.cos(-angle)}px`,
              transform: `translate(-50%, -50%) rotate(${90 - i}deg)`,
            }}
          >
            <span
              className={style.label}
              style={{
                position: 'absolute',
                top: '10px',
                transform: `translate(-50%, 0)`, // Rotate label back to horizontal
              }}
            >
              {Math.floor((i / 360) * endAngle)}
            </span>
          </div>,
        );
      } else {
        marks.push(
          <div
            key={i}
            className={style.unit}
            style={{
              position: 'absolute',
              height: '5px',
              top: `${max(height, width) / 2 + radius * Math.sin(angle)}px`,
              left: `${max(height, width) / 2 + radius * Math.cos(angle)}px`,
              transform: `translate(-50%, -50%) rotate(${90 + i}deg)`,
            }}
          >
            <span></span>
          </div>,
        );
      }
    }

    return marks;
  };

  return (
    <div
      className={style.main}
      style={{
        width: width,
        height: height,
      }}
    >
      <svg
        className={style.triangle}
        xmlns="http://www.w3.org/2000/svg"
        height="24px"
        viewBox="0 -960 960 960"
        width="24px"
      >
        <path d="M320-200v-560l440 280-440 280Zm80-280Zm0 134 210-134-210-134v268Z" />
      </svg>

      <div
        className={style.container}
        style={{
          width: max(height, width),
          height: max(height, width),
          transform: `translate(-50%, 0) rotate(${rotation + 90}deg)`,
        }}
      >
        <div className={style.units}>{renderMarks()}</div>
      </div>
    </div>
  );
}
