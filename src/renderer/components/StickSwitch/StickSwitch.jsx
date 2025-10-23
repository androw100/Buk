import React, { useEffect, useState } from 'react';
import stickStyle from './stick-switch.module.css';
import { SafeClickState } from '../safe-click/SafeClick';

export const StickSwitchState = {
  UP: 'UP',
  DOWN: 'DOWN',
  MIDDLE: 'MIDDLE',
};

const StickSwitchVariants = {
  UP: {
    transform: 'translate(-50%, -100%) rotate(0deg)',
    'border-radius': '25% 25% 40% 40%',
  },
  DOWN: {
    transform: 'translate(-50%, -100%) rotate(180deg)',
    'border-radius': '25% 25% 40% 40%',
  },
  MIDDLE: {
    'border-radius': '50%',
    transform: 'translate(-45%, -50%)',
  },
};

export default function StickSwitch({
  size = 50,
  safe = 'SAFE',
  onClick = () => {},
  state = StickSwitchState.DOWN,
  hasMiddleState = true,
  hasUpState = true,
  style,
}) {
  const [currentState, setCurrentState] = useState(state);

  const handleCurrentState = () => {
    if (safe === 'NOT_SAFE') return;

    setCurrentState((prevState) => {
      switch (prevState) {
        case StickSwitchState.UP:
          return StickSwitchState.DOWN;
        case StickSwitchState.DOWN:
          return hasMiddleState ? StickSwitchState.MIDDLE : StickSwitchState.UP;
        case StickSwitchState.MIDDLE:
          return hasUpState ? StickSwitchState.UP : StickSwitchState.DOWN;
        default:
          return StickSwitchState.UP;
      }
    });
  };

  useEffect(() => {
    onClick(currentState);
  }, [currentState]);

  return (
    <div
      className={stickStyle.container}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        ...style,
      }}
      onClick={() => handleCurrentState()}
    >
      <div
        className={stickStyle.stickContainer}
        style={{
          width: `${size / 2}px`,
          height: `${size / 2}px`,
        }}
      >
        <div
          className={stickStyle.base}
          style={{
            width: `${size / 4}px`,
            height: `${size / 4}px`,
          }}
        >
          <div
            className={stickStyle.stick}
            style={{
              width: `${size / 5}px`,
              height: `${
                currentState === StickSwitchState.MIDDLE ? size / 5 : size / 2
              }px`,
              ...StickSwitchVariants[currentState],
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}
