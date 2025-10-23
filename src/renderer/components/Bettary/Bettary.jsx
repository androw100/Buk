import React from 'react';

export default function Bettary({ width = '100px', title, charge = 80 }) {
  return (
    <div
      className="main"
      style={{
        display: 'flex',
        flexDirection: 'column',
        placeItems: 'center',
        gap: 3,
      }}
    >
      <div
        className="title"
        style={{
          width: 'fit-content',
          padding: '5px 10px',
          background: charge >= 50 ? 'lime' : '#0C1F1F',
          color: charge >= 50 ? '#0C1F1F' : 'white',
          textAlign: 'center',
          borderRadius: 4,
        }}
      >
        {title}
      </div>
      <div
        style={{
          position: 'relative',
          width: width,
          height: '20px',
          background: '#0D1D1E',
          overflow: 'hidden',
          borderRadius: '3px',
          border: '1px solid white',
        }}
      >
        <div
          className="charge"
          style={{
            position: 'absolute',
            height: '100%',
            width: '100%',
            background: 'lime',
            transition: '200ms linear',
            right: `calc(100% - ${charge}%)`,
          }}
        ></div>
        {Array.from({ length: 9 }).map((_, i) => {
          return (
            <div
              className="bars"
              style={{
                position: 'absolute',
                height: 'calc(100% - 4px)',
                width: '1px',
                background: 'rgba(0,0,0, 0.7)',
                right: `calc(100% - ${(i + 1) * 10}% - 1px)`,
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            ></div>
          );
        })}
      </div>
    </div>
  );
}
