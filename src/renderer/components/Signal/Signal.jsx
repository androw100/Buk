import React, { useEffect, useState } from 'react';

export default function Signal({ width = 150, height = 80 }) {
  // Initial points array
  const initialPoints = [
    [width * 0.1, height * 0.9],
    [width * 0.2, height * 0.9],
    [width * 0.3, height * 0.3], // Central peak
    [width * 0.7, height * 0.3], // Central peak
    [width * 0.8, height * 0.9],
    [width * 0.9, height * 0.9],
    [width, height * 0.9],
  ];

  const [signalWidth, setSignalWidth] = useState(150);

  // State to hold the animated points
  const [points, setPoints] = useState(initialPoints);

  useEffect(() => {
    setSignalWidth(width);
  }, [width]);

  useEffect(() => {
    // Function to generate small random offsets
    const generateOffset = () => Math.random() * 6 - 1; // Random value between -3 and 3

    // Interval to update points
    const interval = setInterval(() => {
      setPoints((prevPoints) =>
        prevPoints.map(([x, y], index) => {
          // Define clamping ranges based on the position of the point
          const minY =
            index <= 2 || index >= 9 ? 90 : index <= 4 || index >= 7 ? 40 : 30; // Higher for center
          const maxY =
            index <= 2 || index >= 9 ? 80 : index <= 4 || index >= 7 ? 60 : 50; // Lower for sides

          // Clamp y values within the range
          const newY = y + generateOffset();
          return [x, Math.min(maxY, Math.max(minY, newY))];
        }),
      );
    }, 100); // Update every 100ms

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, []);

  // Convert points array to a string for the `points` attribute
  const pointsString = points.map(([x, y]) => `${x},${y}`).join(' ');

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="red"
      style={{
        width: width,
        height: height,
        top: 0,
        left: 11,
        position: 'absolute',
      }}
    >
      {/* <rect x="80" width="2" height="100" fill="black" /> */}
      {/* <rect x="150" width="2" height="100" fill="black" /> */}
      <polyline
        points={`${initialPoints}`}
        fill="none"
        stroke="lime"
        stroke-width="2"
      />
    </svg>
  );
}
