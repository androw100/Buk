import React from 'react';

export default function Row({ children }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        width: '100%',
      }}
    >
      {children}
    </div>
  );
}
