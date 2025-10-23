import React from 'react';
import style from './pushButton.module.css';

export default function PushButton({
  text = '',
  insideText = '',
  size = 25,
  background = '#432206',
  textOffset = -10,
  onClick = () => {},
  color = 'white',
  disabled = false,
}) {
  return (
    <div className={style.main}>
      <p style={{ top: `${textOffset}px` }}>{text}</p>
      <button
        onClick={() => onClick()}
        disabled={disabled}
        style={{
          background: background,
          width: size,
          height: size,
        }}
      >
        <pre
          style={{
            color: color,
          }}
        >
          {insideText}
        </pre>
      </button>
    </div>
  );
}
