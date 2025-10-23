import React, { useEffect, useState } from 'react';
import bulbStyle from './bulb.module.css';

const BulbVariants = (ledColor) => {
  return {
    ON: {
      backgroundColor: ledColor,
      filter: `drop-shadow(0px 0px 2px  ${ledColor}) brightness(171%)`,
    },
    OFF: {
      backgroundColor: `${ledColor}`,
      filter: 'brightness(25%)',
    },
  };
};

export default function Bulb({
  width,
  height,
  size = 25,
  ledColor = 'green',
  state = false,
  style,
}) {
  const [currentState, setCurrentState] = useState(state);

  useEffect(() => {
    setCurrentState(state);
  }, [state]);

  return (
    <div
      className={bulbStyle.base}
      style={{
        width: `${width || size}px`,
        height: `${height || size}px`,
        ...style,
      }}
      // onClick={() => setCurrentState(!currentState)}
    >
      <div
        className={bulbStyle.bulb}
        style={{
          width: `${size - 5}px`,
          height: `${size - 5}px`,
          ...BulbVariants(ledColor)[currentState ? 'ON' : 'OFF'],
        }}
      ></div>
    </div>
  );
}
