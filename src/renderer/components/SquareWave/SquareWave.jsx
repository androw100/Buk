import React from 'react';
import moduleStyle from './squareWave.module.css';
import HorizontalScaling from './HorizontalScaling';
import VerticalScaling from './VerticalScaling';
import Signal from '../Signal/Signal';
import HScale from '../../pages/Launcher/units/TVScreen_2/Section_2/HScale';

export default function SquareWave({
  signal,
  height = 130,
  width = 230,
  range,
  gap,
  value,
  hasVerticalScaling = true,
  style,
}) {
  return (
    <div
      className={moduleStyle.main}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        ...style,
      }}
    >
      <div className={moduleStyle.signal}>{signal}</div>
      <div className={moduleStyle.scaleContainer}>
        <div
          className={moduleStyle.horizontal}
          style={{
            position: 'absolute',
            height: '100%',
            width: '100%',
            right: 0,
            overflow: 'hidden',
          }}
        >
          <HScale WIDTH={width} value={value} range={range} gap={gap} />
        </div>
        <div
          className={moduleStyle.vertical}
          style={{
            position: 'absolute',
            height: '87%',
            width: '100%',
            overflow: 'hidden',
          }}
        >
          {hasVerticalScaling && <VerticalScaling portionHeight={height} />}
        </div>
      </div>
    </div>
  );
}
