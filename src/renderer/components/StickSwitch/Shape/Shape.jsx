import React, { useEffect, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import shapeStyle from './shapeStyle.module.css';

export const SwitchStates = Object.freeze({
  TOP: 'top',
  CENTER: 'center',
  BOTTOM: 'bottom',
});
export default function Shape({
  state = SwitchStates.BOTTOM,
  hasCenter,
  toggleSize,
  clickEvent = () => {},
}) {
  const [toggleClassName, setToggleClassName] = useState();

  const handleClick = (newPosition) => {
    if (newPosition === SwitchStates.TOP) {
      setToggleClassName(shapeStyle['toggle-top']);
    } else if (newPosition === SwitchStates.BOTTOM) {
      setToggleClassName(shapeStyle['toggle-bottom']);
    } else {
      setToggleClassName(shapeStyle['toggle-center']);
    }

    clickEvent(newPosition);
  };

  useEffect(() => {
    if (state === SwitchStates.TOP) {
      setToggleClassName(shapeStyle['toggle-top']);
    } else if (state === SwitchStates.BOTTOM) {
      setToggleClassName(shapeStyle['toggle-bottom']);
    } else {
      setToggleClassName(shapeStyle['toggle-center']);
    }
  }, [state]);

  return (
    <div
      className={shapeStyle.base}
      style={{
        width: toggleSize,
      }}
    >
      <div className={`${shapeStyle.path} ${toggleClassName}`}>
        <div
          className={shapeStyle.top}
          onClick={() => handleClick(SwitchStates.TOP)}
          role="button"
          tabIndex={0}
          aria-label="Toggle Top"
        />
        {hasCenter && (
          <div
            className={shapeStyle.center}
            onClick={() => handleClick(SwitchStates.CENTER)}
            role="button"
            tabIndex={0}
            aria-label="Toggle Center"
          />
        )}
        <div
          className={shapeStyle.bottom}
          onClick={() => handleClick(SwitchStates.BOTTOM)}
          role="button"
          tabIndex={0}
          aria-label="Toggle Bottom"
        />
        <div
          className={shapeStyle.toggle}
          style={{
            height: toggleSize / 2,
            width: toggleSize / 2,
          }}
        />
      </div>
    </div>
  );
}
