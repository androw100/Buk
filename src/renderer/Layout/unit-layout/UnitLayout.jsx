import React from 'react';
import unitStyle from './unit.module.css';
import Label from 'renderer/ui/label/Label';

export const UnitComponents = {
  TITLE: 1,
  LEFT_HANDLE: 2,
  RIGHT_HANDLE: 3,
};

export default function UnitLayout({ children, LeftSide, RightSide, style }) {
  return (
    <div
      className={unitStyle.unit}
      style={{ width: 1600, height: 500, ...style }}
    >
      <div className={unitStyle.unitTexture}></div>
      <div className={unitStyle.unitSpots}></div>
      {LeftSide}
      <div className={unitStyle.container}>{children}</div>
      {RightSide}
    </div>
  );
}
