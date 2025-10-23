import React from 'react';

export default function Mark({
  bottom,
  top,
  left,
  height,
  width,
  label,
  opacity = 1,
}) {
  return (
    <div
      style={{
        position: 'absolute',
        height: height,
        width: width,
        bottom: bottom,
        top: top,
        left: left,
        background: 'black',
        opacity: opacity,
      }}
    >
      <pre
        style={{
          position: 'absolute',
          bottom: '-20px',

          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '12px',
        }}
      >
        {label}
      </pre>
    </div>
  );
}
