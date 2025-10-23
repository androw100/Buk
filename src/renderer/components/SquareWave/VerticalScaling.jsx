import React, { useEffect, useState } from 'react';
import { kmToPixels } from '../../utils/kmPx';
import Mark from './Mark';

export default function VerticalScaling({
  portionHeight = 230,
  low = 0,
  high = 10,
  value,
  marksPerPortion = 20,
  every = 0.5,
}) {
  const [height, setHeight] = useState(0);
  const [marks, setMarks] = useState([]);
  const [top, setTop] = useState(0);

  useEffect(() => {
    setHeight(((portionHeight / marksPerPortion) * 5 * (high - low)) / every);
  }, [high, low]);

  useEffect(() => {
    let half = (portionHeight / marksPerPortion) * 10;
    let topAmount = ((portionHeight / marksPerPortion) * value * 5) / every;

    // if the amount is less than 0
    // this amount should be how much to move the center upwards

    if (topAmount - half < 0) {
      topAmount = 0;
    }

    if (topAmount >= height - half) {
      topAmount = height - half;
    }

    setTop(() => -1 * topAmount + half);
  }, [value, height]);

  useEffect(() => {
    const newMarks = [];
    for (let i = 0; i <= (high / every) * 5; i++) {
      let distance = portionHeight / marksPerPortion;
      if (i % 5 === 0) {
        // Add unique keys for both Mark elements in the same loop iteration
        newMarks.push(
          <Mark
            key={`mark-${i}-main`} // Unique key for main mark
            left={'0px'}
            top={distance * i}
            width={10}
            height={1}
          />,
          <Mark
            key={`mark-${i}-overlay`} // Unique key for overlay mark
            left={'0px'}
            top={distance * i}
            width={4000}
            height={1}
            opacity={0.2}
          />,
        );
      } else {
        newMarks.push(
          <Mark
            key={`mark-${i}`} // Unique key for the smaller mark
            left={'5px'}
            top={distance * i}
            width={5}
            height={1}
          />,
        );
      }
    }
    setMarks(newMarks);
  }, [portionHeight, marksPerPortion]);

  return (
    <div
      style={{
        position: 'absolute',
        height: `${height}px`,
        width: 10, // Adjusting for vertical orientation
        left: 0,
        top: `${top}px`,
      }}
    >
      {marks} {/* Directly render the marks array */}
    </div>
  );
}
