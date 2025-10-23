import React from 'react';
import CameraTimer from './camera-timer/CameraTimer';

export default function CameraElements({ className, style }) {
  return (
    <div
      className={`${className}`}
      style={{
        ...style,
      }}
    >
      <CameraTimer />
    </div>
  );
}
