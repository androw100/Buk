import React, { useId } from 'react';
import './KnobSwitch.css';

const KnobSwitch = ({
  id: providedId = null,
  width = 120,
  height = 90,
  options = [
    { name: 'Option 1', angle: 0 },
    { name: 'Option 2', angle: 45 },
    { name: 'Option 3', angle: 90 },
    { name: 'Option 4', angle: 135 },
    { name: 'Option 5', angle: 180 },
  ],
  fontSize = 10,
  text = '',
}) => {
  // Generate a unique ID if none is provided
  const generatedId = `${useId()}-${options.map((option) => option.name).join('-')}`;
  const id = providedId ?? generatedId;

  const [selectedOption, setSelectedOption] = React.useState(
    options.find((option) => option.name === options[0]),
  );

  const handleOptionClick = (option) => {
    setSelectedOption(option);
  };

  const handleKnobClick = () => {
    const currentIndex = options.findIndex(
      (option) => option.name === selectedOption.name,
    );
    const nextIndex = (currentIndex + 1) % options.length; // Wrap around to the first option
    const nextOption = options[nextIndex];
    setSelectedOption(nextOption);
  };

  // Calculate the radius for option positioning based on container size
  const radius = Math.min(width, height) * 0.35;

  return (
    <div
      className="knob-container"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        '--container-width': `${width}px`,
        '--container-height': `${height}px`,
        fontSize: `${fontSize}px`,
      }}
    >
      {/* Options around the knob */}
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => handleOptionClick(option)}
          className="option-button"
          style={{
            left: `${50 + radius * Math.cos(((option.angle - 90) * Math.PI) / 180)}%`,
            top: `${50 + radius * Math.sin(((option.angle - 90) * Math.PI) / 180)}%`,
            transform: 'translate(-50%, -50%)',
            color: 'black',
          }}
        >
          {option.name}
        </button>
      ))}

      {/* Knob with the SVG */}
      <div
        className="knob-center"
        onClick={handleKnobClick} // Added click event handler
      >
        <div
          className="knob"
          style={{
            transform: `translate(-50%, -50%)`,
          }}
        >
          <svg
            className="test"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            width="100%"
            height="100%"
            viewBox="0 0 36 48"
            style={{
              transform: `rotate(${selectedOption?.angle || 0}deg)`,
              transition: 'transform 0.5s ease-in-out',
            }}
          >
            <path
              id="shape0"
              fill="black"
              fillRule="evenodd"
              stroke="#ffffff"
              strokeWidth={0.3696}
              strokeLinecap="square"
              strokeLinejoin="bevel"
              d="M0 35.91L16.92 0L36 35.37C22.44 51.63 10.44 51.81 0 35.91Z"
            />
          </svg>
          <p className="text" style={{ color: 'black' }}>
            {text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default KnobSwitch;
