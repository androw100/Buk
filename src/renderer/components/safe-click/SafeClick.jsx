import React, { useEffect } from 'react';
import safeClickStyle from './safeClick.module.css';

export const SafeClickState = {
  SAFE: 'SAFE',
  NOT_SAFE: 'NOT_SAFE',
};

const safeClickVariants = {
  SAFE: {
    right: '80%',
  },
  NOT_SAFE: {
    right: 0,
  },
};

export default function SafeClick({
  state = SafeClickState.SAFE,
  onClick = () => {},
  style,
}) {
  const handleClick = () => {
    if (state === SafeClickState.SAFE) {
      onClick(SafeClickState.NOT_SAFE);
    } else {
      onClick(SafeClickState.SAFE);
    }
  };

  return (
    <div
      className={safeClickStyle.main}
      onClick={handleClick}
      style={{
        width: '15px',
        height: '40px',
        ...style,
      }}
    >
      <div
        className={safeClickStyle.safe}
        style={{
          ...safeClickVariants[state],
        }}
      ></div>
    </div>
  );
}
