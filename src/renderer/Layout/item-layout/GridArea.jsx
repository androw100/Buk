import React from 'react';

export default function GridArea({
  className,
  children,
  area,
  rstart,
  rend,
  cstart,
  cend,
  style = {},
}) {
  return (
    <div
      className={className}
      style={{
        // width: '100%',
        // height: '100%',
        ...(area ? { gridArea: area } : {}),
        ...(rstart ? { gridRowStart: rstart } : {}),
        ...(rend ? { gridRowEnd: rend } : {}),
        ...(cstart ? { gridColumnStart: cstart } : {}),
        ...(cend ? { gridColumnEnd: cend } : {}),
        ...style,
      }}
    >
      {children}
    </div>
  );
}
