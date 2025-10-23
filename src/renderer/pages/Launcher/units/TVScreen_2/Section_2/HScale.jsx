import React, { useEffect, useState } from 'react';
import style from './section_2.module.css';

export default function HScale({ WIDTH, value = 0, range = 60, gap = 10 }) {
  const [numberOfMarks, setNumberOfMarks] = useState(108);
  const [markWidth, setMarkWidth] = useState();
  const [marks, setMarks] = useState([]);

  useEffect(() => {
    if (gap <= 1) setNumberOfMarks((range * 2) / gap);
    else setNumberOfMarks(((range * 2) / gap) * (gap - 1));
  }, [range, gap]);

  useEffect(() => {
    setMarkWidth(WIDTH / numberOfMarks);
  }, [WIDTH, numberOfMarks]);

  useEffect(() => {
    if (!markWidth || !numberOfMarks || !gap) return;

    let displayValue = 360 - (-value + range);

    const newMarks = Array.from({ length: numberOfMarks + gap + 3 }, (_, i) => {
      if (i % gap === 0) {
        const mark = (
          <div
            key={i}
            style={{
              position: 'absolute',
              background: 'black',
              height: 4,
              width: 1,
              left: `${markWidth * i}px`,
              background: 'rgba(0, 0, 0, 0.3)',
            }}
          >
            <span
              className="line"
              style={{
                position: 'absolute',
                top: '-630px',
                height: 'calc(630px - 4px)',
                width: 1,
                background: 'rgba(0, 0, 0, 0.3)',
              }}
            ></span>
            <span
              style={{
                position: 'absolute',
                top: '10px',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                color: 'rgba(0, 0, 0, 0.5)',
              }}
            >
              {(displayValue % 360).toFixed(2)}
            </span>
          </div>
        );
        displayValue += gap;
        return mark;
      } else {
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              background: 'rgba(0, 0, 0, 0.397)',
              height: 2,
              width: 1,
              left: `${markWidth * i}px`,
            }}
          ></div>
        );
      }
    });

    setMarks(newMarks);
  }, [markWidth, numberOfMarks, gap, value, range]);

  return <div className={style.hScale}>{marks}</div>;
}
