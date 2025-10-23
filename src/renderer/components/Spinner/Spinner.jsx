import React, { useRef, useState, useEffect, useCallback } from 'react';
import style from './spinner.module.css';

export default function Spinner({
  size = 100,
  onRotate = () => {},
  sensitivity = 1,
}) {
  const spinnerRef = useRef(null);
  const isDragging = useRef(false);
  const lastAngleRef = useRef(0);
  const [rotation, setRotation] = useState(0);

  const getCenter = useCallback(() => {
    const rect = spinnerRef.current.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }, []);

  const getAngleFromMouse = useCallback(
    (e) => {
      const { x, y } = getCenter();
      const dx = e.clientX - x;
      const dy = e.clientY - y;
      return Math.atan2(dy, dx) * (180 / Math.PI);
    },
    [getCenter],
  );

  const normalizeAngle = (angle) => {
    return ((angle + 180) % 360) - 180;
  };

  const handleMouseDown = (e) => {
    if (!spinnerRef.current) return;
    isDragging.current = true;
    lastAngleRef.current = getAngleFromMouse(e);
  };

  const handleMouseMove = useCallback(
    (e) => {
      if (!isDragging.current || !spinnerRef.current) return;

      const currentAngle = getAngleFromMouse(e);
      const delta =
        normalizeAngle(currentAngle - lastAngleRef.current) * sensitivity;

      setRotation((prev) => {
        const newRotation = prev + delta;
        onRotate({ dir: newRotation, delta });
        return newRotation;
      });

      lastAngleRef.current = currentAngle;
    },
    [getAngleFromMouse, sensitivity, onRotate],
  );

  const stopDragging = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', stopDragging);
    window.addEventListener('mouseleave', stopDragging);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('mouseleave', stopDragging);
    };
  }, [handleMouseMove]);

  return (
    <div
      className={style.main}
      style={{ width: size, height: size }}
      ref={spinnerRef}
      onMouseDown={handleMouseDown}
    >
      <div
        className={style.container}
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <div className={style.knob}>
          <div className={style.circle}></div>
          <div className={style.circle}></div>
        </div>
      </div>
    </div>
  );
}
