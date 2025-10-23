import React from 'react';

export default function Column({ children, style }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        height: '100%',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
