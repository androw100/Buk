import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import style from './RotateButton.module.css'; // Import the CSS file

export default function RotateButton({
  text = '',
  start = 0,
  beginAt = 0,
  end = 100,
  width = 50,
  height = 50,
  background = 'black',
  onChange = () => {},
}) {
  const size = 50;
  const dashCount = 8; // Number of dashes
  const radius = size / 2 + 3; // Radius for positioning dashes

  const [rotation, setRotation] = useState(beginAt); // Current rotation angle
  const [grab, setGrab] = useState(false);

  useEffect(() => {
    onChange(rotation);
  }, [rotation]);

  const handleMouseDown = (event) => {
    let startX = event.clientX;
    setGrab(true);

    const handleMouseMove = (moveEvent) => {
      const diffX = moveEvent.clientX - startX;

      setRotation((prevRotation) => {
        let newRotation = prevRotation + diffX;

        // Normalize the new rotation value to a 360-degree range
        newRotation = newRotation;

        // Adjust the rotation so that start is considered 0 degrees visually
        const adjustedRotation = newRotation - start;

        // Calculate the current value based on the adjusted rotation
        const value = (adjustedRotation + 360) % 360;

        if (newRotation % 359 <= 0) {
          return 0;
        } else if (newRotation % 359 >= end) {
          return end;
        }

        return newRotation;
      });

      startX = moveEvent.clientX; // Update startX to the current X position
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      setGrab(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const dashes = Array.from({ length: dashCount });

  return (
    <div
      className={style.rotate_button_container}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        transform: `rotate(${start}deg)`,
      }}
    >
      <div
        className={style.circle}
        style={{
          transform: `rotate(${rotation}deg)`,
          cursor: grab ? 'grabbing' : 'grab',
          backgroundColor: background,
        }}
        role="button"
        tabIndex="0" // Add tabIndex attribute to make it focusable
        onMouseDown={handleMouseDown}
      >
        {dashes.map((_, i) => {
          const angle = (360 / dashCount) * i;
          const left = size / 2 + radius * Math.cos((angle * Math.PI) / 180);
          const top = size / 2 + radius * Math.sin((angle * Math.PI) / 180);

          return (
            <div
              key={i}
              className={style.dash}
              style={{
                background: i === 0 ? 'white' : 'black',
                transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
                left: left,
                top: top,
              }}
            ></div>
          );
        })}
        <div className={style.circle_text}>
          {text.split('\n').map((line) => (
            <p key={`circBtn-${line}`}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

RotateButton.propTypes = {
  text: PropTypes.string,
  start: PropTypes.number,
  end: PropTypes.number,
  width: PropTypes.number,
  height: PropTypes.number,
  background: PropTypes.string,
};

RotateButton.defaultProps = {
  text: '',
  start: 0,
  end: 100,
  width: 50,
  height: 50,
  background: 'black',
};
