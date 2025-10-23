import { useEffect, useRef } from 'react';

function SaltPaperNoise({
  className,
  style,
  is_scan = false,
  width = 700,
  height = 100,
  noise = 0.1,
  setFirstScan = () => {},
}) {
  // const { data } = useContext(DataContext);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const beamX = useRef(0); // Use useRef to persist the beamX value

  let noiseLevel = 0.2;
  let noisy = true;

  // Function to add full random salt and pepper noise to the entire frame
  function addFullSaltAndPepperNoise(data, width, height, level) {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const index = (y * width + x) * 4;

        const isNoisy = Math.random() < level;
        const color = isNoisy ? (Math.random() < 0.1 ? 255 : 0) : data[index]; // Black or white

        data[index] = color;
        data[index + 1] = color;
        data[index + 2] = color;
        data[index + 3] = 255;
      }
    }
  }

  // Function to add salt and pepper noise
  function addSaltAndPepperNoise(data, width, height, xPosition) {
    for (let y = 0; y < height; y++) {
      for (let x = xPosition - 5; x <= xPosition + 5; x++) {
        if (x >= 0 && x < width) {
          const index = (y * width + x) * 4;

          const color = Math.random() < noiseLevel ? 0 : 255; // 0 for black, 150 for grey

          data[index] = color; // Red
          data[index + 1] = color; // Green
          data[index + 2] = color; // Blue
          data[index + 3] = 255; // Alpha
        }
      }
    }
  }

  useEffect(() => {
    if (!is_scan) {
      setFirstScan(false);
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    function animateNoise() {
      let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let data = imageData.data;

      addFullSaltAndPepperNoise(data, canvas.width, canvas.height, noise);

      ctx.putImageData(imageData, 0, 0);

      animationRef.current = requestAnimationFrame(animateNoise);
    }

    animateNoise();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [is_scan, noise]);

  return (
    <div
      className={className}
      style={{
        ...style,
      }}
    >
      <canvas
        id="myCanvas"
        ref={canvasRef}
        width={width}
        height={height}
        style={{ backgroundColor: 'transparent' }}
      ></canvas>
    </div>
  );
}

export default SaltPaperNoise;
