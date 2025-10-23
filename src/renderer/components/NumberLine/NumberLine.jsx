import React, { useEffect, useRef, useState } from 'react';

const NumberLine = ({
  min = -4,
  max = 4,
  step = 1,
  triangleTop = -3,
  triangleBottom = -4,
  showTopTriangles = true,
  showBotTriangles = true,
  squarePosition = 1,
  centerValue = 400,
  showCenterValue = true,
  orientation = 'horizontal',
  width = 600,
  height = 100,
  fontSize = 12,
  fillParentWidth = false,
  fillParentHeight = false,
  showRect = true,
}) => {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width, height });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const parent = containerRef.current.parentElement;
        const newDimensions = {
          width: fillParentWidth ? parent.clientWidth : width,
          height: fillParentHeight ? parent.clientHeight : height,
        };
        setDimensions(newDimensions);
      }
    };

    updateDimensions();

    if (fillParentWidth || fillParentHeight) {
      window.addEventListener('resize', updateDimensions);
      return () => window.removeEventListener('resize', updateDimensions);
    }
  }, [fillParentWidth, fillParentHeight, width, height]);

  const mainLength =
    orientation === 'horizontal' ? dimensions.width : dimensions.height;
  const crossLength =
    orientation === 'vertical' ? dimensions.width : dimensions.height;
  const tickLength = Math.min(dimensions.width, dimensions.height) * 0.2;
  const dashLength = tickLength * 1.5;
  const rectWidth = Math.min(dimensions.width, dimensions.height) * 0.5;
  const rectHeight = rectWidth * 0.5;

  const numSteps = Math.floor((max - min) / step);
  const spacing = mainLength / numSteps;

  const getPosition = (value) => {
    if (orientation === 'horizontal') {
      return ((value - min) / (max - min)) * mainLength;
    } else {
      return mainLength - ((value - min) / (max - min)) * mainLength;
    }
  };

  const transformTriangle = (pos, isTop) => {
    const triangleSize = Math.min(dimensions.width, dimensions.height) * 0.08;
    const triangleOffset = Math.min(dimensions.width, dimensions.height) * 0.15;
    const triangleTip = Math.min(dimensions.width, dimensions.height) * 0.25;

    if (orientation === 'horizontal') {
      const y = isTop
        ? crossLength / 2 - triangleOffset
        : crossLength / 2 + triangleOffset;
      const tipY = isTop
        ? crossLength / 2 - triangleTip
        : crossLength / 2 + triangleTip;
      return `M ${getPosition(pos)} ${y}
              L ${getPosition(pos) - triangleSize} ${tipY}
              L ${getPosition(pos) + triangleSize} ${tipY} Z`;
    } else {
      const x = isTop
        ? crossLength / 2 - triangleOffset
        : crossLength / 2 + triangleOffset;
      const tipX = isTop
        ? crossLength / 2 - triangleTip
        : crossLength / 2 + triangleTip;
      return `M ${x} ${getPosition(pos)}
              L ${tipX} ${getPosition(pos) - triangleSize}
              L ${tipX} ${getPosition(pos) + triangleSize} Z`;
    }
  };

  const containerStyle = {
    width: fillParentWidth ? '100%' : dimensions.width,
    height: fillParentHeight ? '100%' : dimensions.height,
    padding: '5px',
    boxSizing: 'border-box',
  };

  const svgStyle = {
    display: 'block',
    width: '100%',
    height: '100%',
  };

  return (
    <div ref={containerRef} style={containerStyle}>
      <svg
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        style={svgStyle}
      >
        <line
          {...(orientation === 'horizontal'
            ? {
                x1: '0',
                y1: dimensions.height / 2,
                x2: dimensions.width,
                y2: dimensions.height / 2,
              }
            : {
                x1: dimensions.width / 2,
                y1: '0',
                x2: dimensions.width / 2,
                y2: dimensions.height,
              })}
          style={{
            stroke: 'silver',
            strokeWidth: '2px',
          }}
        />

        {Array.from({ length: numSteps + 1 }, (_, i) => {
          const value = min + i * step;
          const pos = getPosition(value);

          return (
            <g key={value}>
              {orientation === 'horizontal' && (
                <line
                  x1={pos}
                  y1={dimensions.height / 2 - tickLength / 2}
                  x2={pos}
                  y2={dimensions.height / 2 + tickLength / 2}
                  style={{
                    stroke: 'silver',
                    strokeWidth: '2px',
                  }}
                />
              )}

              {orientation === 'horizontal' ? (
                <text
                  x={pos}
                  y={dimensions.height - tickLength + fontSize - 40}
                  style={{
                    textAnchor: 'middle',
                    fontSize: `${fontSize}px`,
                    fill: 'silver',
                  }}
                >
                  {showCenterValue && value === 0 ? centerValue : value}
                </text>
              ) : (
                <>
                  {/* <line
                    x1={dimensions.width / 1.8 - dashLength}
                    y1={pos}
                    x2={dimensions.width / 1.8 - tickLength}
                    y2={pos}
                    style={{
                      stroke: 'silver',
                      strokeWidth: '2px',
                    }}
                  /> */}
                  <rect
                    x={dimensions.width / 2.2 - fontSize * 0.5}
                    y={pos - (fontSize * 0.8) / 1.3}
                    width={fontSize * 1.6}
                    height={fontSize * 1.2}
                    style={{
                      fill: 'gray',
                    }}
                  />
                  <text
                    x={dimensions.width / 2}
                    y={pos}
                    style={{
                      textAnchor: 'middle',
                      dominantBaseline: 'middle',
                      fontSize: `${fontSize}px`,
                      fill: 'silver',
                    }}
                  >
                    {showCenterValue && value === 0 ? centerValue : value}
                  </text>
                  {/* <line
                    x1={dimensions.width / 2.5 + tickLength}
                    y1={pos}
                    x2={dimensions.width / 2.5 + dashLength}
                    y2={pos}
                    style={{
                      stroke: 'silver',
                      strokeWidth: '2px',
                    }}
                  /> */}
                </>
              )}
            </g>
          );
        })}

        {showRect && (
          <rect
            {...(orientation === 'horizontal'
              ? {
                  x: getPosition(squarePosition) - rectWidth / 2,
                  y: dimensions.height / 2 - rectHeight / 2,
                }
              : {
                  x: dimensions.width / 2 - rectWidth / 2,
                  y: getPosition(squarePosition) - rectHeight / 2,
                })}
            width={rectWidth}
            height={rectHeight}
            style={{
              fill: 'transparent',
              stroke: 'silver',
              strokeWidth: '2px',
            }}
          />
        )}

        {showTopTriangles && (
          <path
            d={transformTriangle(triangleTop, true)}
            style={{
              fill: 'silver',
            }}
          />
        )}
        {showBotTriangles && (
          <path
            d={transformTriangle(triangleBottom, false)}
            style={{
              fill: 'silver',
            }}
          />
        )}
      </svg>
    </div>
  );
};

export default NumberLine;
