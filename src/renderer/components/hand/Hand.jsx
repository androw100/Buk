import React, { useState, useRef, useEffect } from 'react';
import style from './hand.module.css';

export default function Hand({
  size,
  mouseMove = () => {},
  mouseDown = () => {},
  mouseUp = () => {},
  onAngleChange = () => {},
}) {
  const [MAX_WIDTH, setMAX_WIDTH] = useState(200);
  const [MAX_HEIGHT, setMAX_HEIGHT] = useState(200);

  useEffect(() => {
    if (size) {
      setMAX_WIDTH(size);
      setMAX_HEIGHT(size);
    }
  }, [size]);

  const OUTER_RADIUS = MAX_WIDTH / 2;
  const INNER_RADIUS = 25;

  const [position, setPosition] = useState({
    X: OUTER_RADIUS,
    Y: OUTER_RADIUS,
  });

  const [grabbing, setGrabbing] = useState(false);
  const outerCircleRef = useRef(null);

  const getRelativeMousePosition = (e) => {
    const rect = outerCircleRef.current.getBoundingClientRect();
    const scaleX = rect.width / outerCircleRef.current.offsetWidth;
    const scaleY = rect.height / outerCircleRef.current.offsetHeight;
    const x = (e.clientX - rect.left) / scaleX;
    const y = (e.clientY - rect.top) / scaleY;
    return { x, y };
  };

  const onMouseDown = (e) => {
    e.preventDefault();
    setGrabbing(true);
    mouseDown(true);
  };

  const onMouseMove = (e) => {
    if (!grabbing || !outerCircleRef.current) return;

    const { x, y } = getRelativeMousePosition(e);

    const dx = x - OUTER_RADIUS;
    const dy = y - OUTER_RADIUS;
    const distance = Math.sqrt(dx * dx + dy * dy);

    let angleInDegrees = (Math.atan2(dy, dx) * (180 / Math.PI)) % 360;
    if (angleInDegrees < 0) angleInDegrees += 360;

    if (distance + INNER_RADIUS <= OUTER_RADIUS) {
      setPosition({
        X: x,
        Y: y,
      });
    } else {
      setPosition({
        X:
          OUTER_RADIUS +
          (OUTER_RADIUS - INNER_RADIUS) *
            Math.cos(angleInDegrees * (Math.PI / 180)),
        Y:
          OUTER_RADIUS +
          (OUTER_RADIUS - INNER_RADIUS) *
            Math.sin(angleInDegrees * (Math.PI / 180)),
      });
    }

    // ⚡ Call mouseDown with the deltaX and deltaY during move
    onAngleChange(angleInDegrees, true);
    mouseMove(dx, dy);
  };

  const onMouseUp = () => {
    setGrabbing(false);
    setPosition({
      X: OUTER_RADIUS,
      Y: OUTER_RADIUS,
    });
    onAngleChange(0, false);
    mouseUp(false);
  };

  useEffect(() => {
    if (grabbing) {
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    } else {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
  }, [grabbing]);

  return (
    <div className={style.main}>
      <div className={style.container}>
        <div
          ref={outerCircleRef}
          className={style.outer_circle}
          style={{ width: MAX_WIDTH, height: MAX_HEIGHT }}
        >
          <div
            className={style.inner_circle}
            onMouseDown={onMouseDown}
            style={{
              top: position.Y,
              left: position.X,
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}
