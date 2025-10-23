import React, { useEffect } from 'react';
import buttonStyle from './tvButton.module.css';

const TvButtonVariants = (activeColor, normalColor) => {
  return {
    default: {
      backgroundColor: normalColor,
      color: 'whitesmoke',
    },
    active: {
      backgroundColor: activeColor,
      filter: 'brightness(125%)',
      color: 'black',
    },
  };
};

export default function TvButton({
  hidden = false,
  text,
  state,
  width = null,
  height,
  onClick = () => {},
  activeColor = 'lime',
  blink = false,
  color = 'whitesmoke',
  normalColor = '#0C1F1F',
  style,
}) {
  return (
    <button
      className={blink ? buttonStyle.animation : ''}
      style={{
        opacity: hidden ? 0 : 0.8,
        // display: hidden ? 'none' : 'block',
        padding: 10,
        width: '100%',
        height: `${height ? height : `100%`}`,
        border: 'none',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '5px',
        ...TvButtonVariants(activeColor, normalColor)[
          state ? 'active' : 'default'
        ],

        ...style,
      }}
      onClick={onClick}
    >
      <pre
        style={{
          color: state ? 'black' : color,
          textAlign: 'center',
          height: 'fit-content',
          textWrap: 'wrap',
        }}
      >
        {text}
      </pre>
    </button>
  );
}
