import React, { useEffect, useRef, useState } from 'react';

const SignalesVariant = {
  high: {
    frequency: 10,
    amplitude: 20,
    signalLength: 5,
    lowRegionWidth: 50,
  },
  low: {
    amplitude: 5,
    signalLength: 0,
    frequency: 100,
    lowRegionWidth: 0,
  },
  freeze: {
    amplitude: 0,
    signalLength: 0,
    frequency: 0,
    lowRegionWidth: 0,
  },
};

export default function FrequencySignal({
  height,
  width,
  high = false,
  fill = false,
  freeze = false,
}) {
  const [points, setPoints] = useState([]);
  const intervalId = useRef(null);

  const [signals, setSignals] = useState(SignalesVariant['low']);

  useEffect(() => {
    if (freeze) {
      setSignals(SignalesVariant['freeze']);
      return;
    }

    setSignals(high ? SignalesVariant['high'] : SignalesVariant['low']);

    if (high && fill) {
      setSignals((prev) => ({
        ...prev,
        lowRegionWidth: 0,
      }));
    }
  }, [high, freeze]);

  useEffect(() => {
    intervalId.current = setInterval(() => {
      let randomX = Math.random() * signals.lowRegionWidth;
      const newPoints = [
        [0, height],
        [signals.lowRegionWidth, height],
        [signals.lowRegionWidth, height - signals.amplitude],
      ];

      for (let i = 0; i < signals.frequency; i = i + 1) {
        let deltaX =
          (width - signals.lowRegionWidth * 2) / (signals.frequency + 1);

        let newX = newPoints[newPoints.length - 1][0] + deltaX;
        let newY =
          height -
          signals.amplitude +
          (Math.random() * signals.signalLength + 1) *
            (Math.random() < 0.5 ? 1 : -1);

        newPoints.push([newX, newY]);
      }

      newPoints.push([
        width - signals.lowRegionWidth,
        height - signals.amplitude,
      ]);
      newPoints.push([width - signals.lowRegionWidth, height]);
      newPoints.push([width, height]);

      setPoints(newPoints);
    }, 100);

    return () => {
      if (intervalId.current) {
        clearInterval(intervalId.current);
      }
    };
  }, [signals, height]);

  return (
    <svg
      style={{
        width: width,
        height: height,
        top: 0,
        left: 0,
        position: 'absolute',
      }}
    >
      <polyline
        points={`${points}`}
        fill={`${fill ? 'lime' : 'none'}`}
        stroke="lime"
        strokeWidth="1"
      />
    </svg>
  );
}
