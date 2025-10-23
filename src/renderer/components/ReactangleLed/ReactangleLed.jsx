import React, { useEffect, useState } from 'react';
import style from './reactangleLed.module.css';

const ledVariants = (color) => {
  return {
    ON: {
      backgroundColor: color,
      filter: `drop-shadow(0px 0px 10px  ${color}) brightness(171%)`,
    },
    OFF: {
      backgroundColor: `${color}`,
      filter: 'brightness(100%)',
    },
  };
};

export default function ReactangleLed({
  text,
  width = 70,
  height = 30,
  background = 'green',
  textColor = 'black',
  state,
}) {
  const [ledState, setLedState] = useState(false);

  useEffect(() => {
    setLedState(state);
  }, [state]);
  return (
    <div
      className={style.main}
      style={{
        width: width,
        height: height,
        ...ledVariants(background)[ledState ? 'ON' : 'OFF'],
      }}
    >
      <button
        className={style.offScreen}
        style={{
          opacity: ledState ? 0 : 0.6,
        }}
      ></button>
      <pre style={{ color: textColor }}>{text}</pre>
    </div>
  );
}
