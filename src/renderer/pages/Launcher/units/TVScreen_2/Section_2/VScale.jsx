import React, { useEffect, useState } from 'react';
import style from './section_2.module.css';

export default function VScale({
  HEIGHT = 500,
  start = 0,
  end = 110,
  gap = 10,
}) {
  const [numberOfMarks, setNumberOfMarks] = useState();
  const [markHeight, setMarkHeight] = useState();
  const [marks, setMarks] = useState([]);

  useEffect(() => {
    setNumberOfMarks(((end - start) / gap) * (gap - 1));
  }, [start, end, gap]);

  useEffect(() => {
    setMarkHeight(HEIGHT / numberOfMarks);
  }, [HEIGHT, numberOfMarks]);

  useEffect(() => {
    if (!markHeight || !numberOfMarks) return;

    let displayMark = end;

    const newMarks = Array.from({ length: numberOfMarks + gap + 2 }, (_, i) => {
      if (i % gap === 0) {
        const mark = (
          <div
            key={i}
            style={{
              position: 'absolute',
              background: 'black',
              width: 4,
              height: 1,
              top: `${markHeight * i}px`,
              left: -2,
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: '-8px',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                color: 'rgba(0, 0, 0, 0.5)',
              }}
            >
              {displayMark}
            </span>
          </div>
        );
        displayMark -= gap;
        return mark;
      } else {
        const mark = (
          <div
            key={i}
            style={{
              position: 'absolute',
              background: 'black',
              width: 2,
              height: 1,
              top: `${markHeight * i}px`,
            }}
          ></div>
        );
        return mark;
      }
    });

    setMarks(newMarks);
  }, [markHeight, numberOfMarks, gap, end]);

  return <div className={style.vScale}>{marks}</div>;
}
