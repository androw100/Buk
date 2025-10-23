import React from 'react';

export default function PyramidSignal({
  width = 200,
  height = 100,
  spikes = 10, // Number of spikes in the pyramid
  spikeColor = 'blue',
  baseColor = 'lightgray',
}) {
  // Generate spikes
  const renderSpikes = () => {
    const elements = [];
    const spikeWidth = width / spikes; // Width of each spike
    const half = Math.floor(spikes / 2); // Midpoint for the pyramid shape

    for (let i = 0; i < spikes; i++) {
      const spikeHeight =
        i <= half
          ? (height / half) * i // Ascend
          : (height / half) * (spikes - i - 1); // Descend

      elements.push(
        <div
          key={i}
          style={{
            width: `${spikeWidth}px`,
            height: `${spikeHeight}px`,
            backgroundColor: spikeColor,
            display: 'inline-block',
            margin: '0',
          }}
        />,
      );
    }
    return elements;
  };

  return (
    <div
      style={{
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: baseColor,
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        overflow: 'hidden',
      }}
    >
      {renderSpikes()}
    </div>
  );
}
