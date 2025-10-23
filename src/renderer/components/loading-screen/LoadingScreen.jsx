import React, { useEffect, useState, useRef } from 'react';

// A function to generate random Lorem Ipsum sentences
const generateLoremIpsum = (wordsCount) => {
  const lorem =
    'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua '.split(
      ' ',
    );
  let result = [];
  while (wordsCount--) {
    result.push(lorem[Math.floor(Math.random() * lorem.length)]);
  }
  return result.join(' ') + '.';
};

const statuses = ['[  OK  ]', '[FAILED]', '[ INFO ]', '[WARN ]'];

const randomLine = () => {
  const time = `[${(Math.random() * 10).toFixed(3).padStart(6, '0')}]`;
  const status =
    Math.random() < 0.85
      ? statuses[Math.floor(Math.random() * statuses.length)]
      : '';
  const wordsCount = Math.floor(Math.random() * 20 + 5); // Random length between 5 and 25 words
  const message = generateLoremIpsum(wordsCount); // Generate random Lorem Ipsum message
  const padding = ' '.repeat(Math.floor(Math.random() * 20));
  return `${time} ${padding}${message}${status ? '   ' + status : ''}`;
};

export default function LoadingScreen() {
  const [lines, setLines] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    let intervalId = setInterval(() => {
      setLines((prev) => {
        const newLines = [...prev, randomLine()];
        // Limit to last 200 lines to prevent memory overflow
        return newLines.slice(-200);
      });
    }, 500); // Random delay

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: 'black',
        color: '#00FF00',
        fontFamily: 'Courier New, monospace',
        fontSize: '13px',
        lineHeight: '1.4',
        padding: '1rem',
        overflowY: 'auto',
        whiteSpace: 'pre',
        textAlign: 'left',
        overflow: 'hidden',
      }}
    >
      {/* System Header */}
      <div
        style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '10px' }}
      >
        BCK Launcher Simulator
      </div>

      {/* Boot Lines */}
      <div style={{ textAlign: 'left' }}>
        [ INFO ] Developed By Hazem Mohamed Azzam - 01142221039
      </div>
      {lines.map((line, index) => (
        <div key={index} style={{ textAlign: 'left' }}>
          {line}
        </div>
      ))}

      <span className="cursor">█</span>

      <style>
        {`
          .cursor {
            animation: blink 1s step-start infinite;
            display: inline-block;
            margin-left: 4px;
          }

          @keyframes blink {
            50% {
              opacity: 0;
            }
          }
        `}
      </style>
    </div>
  );
}
