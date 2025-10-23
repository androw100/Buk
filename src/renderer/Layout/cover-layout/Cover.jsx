import React, { useState } from 'react';
import coverStyle from './cover.module.css';

const CoverDirections = {
  UP: 'UP',
  LEFT: 'LEFT',
};

const CoverVariants = () => {
  return {
    [CoverDirections.UP]: {
      'transform-origin': 'top',
      'border-radius': '0px 0px 20px 20px',
      'border-bottom': '1px solid white',
      'border-left': '1px solid white',
      'border-right': '1px solid white',
    },
    [CoverDirections.LEFT]: {
      'transform-origin': 'left',
      'border-radius': '0px 20px 20px 0px',
      'border-bottom': '1px solid white',
      'border-top': '1px solid white',
      'border-right': '1px solid white',
    },
  };
};

export default function Cover({
  children,
  direction = CoverDirections.UP,
  style,
}) {
  const [coverState, setCoverState] = useState(false);

  return (
    <div
      className={coverStyle.cover}
      style={{
        borderRadius: `${CoverVariants()[direction]['border-radius']}`,
        ...style,
      }}
    >
      <div
        className={coverStyle.door}
        onClick={() => setCoverState(!coverState)}
        style={{
          transform: `translate(-50%, -50%) rotate(${coverState ? 180 : 0}deg)`,
          ...CoverVariants()[direction],
        }}
      ></div>
      {children}
    </div>
  );
}
