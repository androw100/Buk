import React, { useEffect, useState } from 'react';
import { kmToPixels } from '../../utils/kmPx';
import Mark from './Mark';

export default function HorizontalScaling({
  portionWidth = 230,
  low = 0,
  high = 10,
  value = 8,
  marksPerPortion = 20,
  every = 0.5,
}) {
  const [width, setWidth] = useState(0);
  const [marks, setMarks] = useState([]);
  const [left, setLeft] = useState(0);

  useEffect(() => {
    setWidth(((portionWidth / marksPerPortion) * 5 * (high - low)) / every);
  }, [high, low]);

  useEffect(() => {
    let half = (portionWidth / marksPerPortion) * 10;
    let leftAmount = ((portionWidth / marksPerPortion) * value * 5) / every;

    // if the amount less than 0
    // this amount should be how mush to move the center to the left

    if (leftAmount - half < 0) {
      leftAmount = 0;
    }

    if (leftAmount >= width - half) {
      leftAmount = width - half;
    }

    setLeft(() => -1 * leftAmount + half);
  }, [value, width]);

  useEffect(() => {
    const newMarks = [];
    for (let i = 0; i <= (high / every) * 5; i++) {
      let distance = portionWidth / marksPerPortion;
      if (i % 5 === 0) {
        newMarks.push(
          <Mark
            key={i}
            bottom={'-0px'}
            left={distance * i}
            height={10}
            width={1}
            label={(i * every) / (high / 2)}
          />,
          <Mark
            key={i}
            bottom={'20px'}
            left={distance * i}
            height={'4000px'}
            width={1}
            opacity={0.2}
          />,
        );
      } else {
        newMarks.push(
          <Mark top={'0px'} key={i} left={distance * i} height={5} width={1} />,
        );
      }
    }
    setMarks(newMarks);
  }, [portionWidth, marksPerPortion]);

  return (
    <div
      style={{
        position: 'absolute',
        width: `${width}px`,
        height: 10,
        bottom: 10,
        left: `${left}px`,
      }}
    >
      {marks} {/* Directly render the marks array */}
    </div>
  );
}
