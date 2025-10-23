import React, { useEffect, useRef } from 'react';
import { Viewer } from '@photo-sphere-viewer/core';
import '@photo-sphere-viewer/core/index.css';
import camera from '../../../../assets/resources/camera.jpg';

const ROTATE_SPEED = 0.005; // Adjust to tune how fast the view rotates

export default function PanoramaViewer({ className, style, angle, move }) {
  const containerRef = useRef();
  const viewerRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const viewer = new Viewer({
      container: containerRef.current,
      panorama: camera,
      mousewheel: false,
      mousemove: false,
      moveInertia: false,
      navbar: [],
    });

    viewerRef.current = viewer;

    return () => {
      viewer.destroy();
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  useEffect(() => {
    if (!viewerRef.current) return;

    cancelAnimationFrame(animationRef.current);

    if (!move || angle == null) return;

    const radians = angle * (Math.PI / 180);

    function animate() {
      const viewer = viewerRef.current;

      const { yaw, pitch } = viewer.getPosition();

      const dx = -Math.cos(radians) * ROTATE_SPEED;
      const dy = Math.sin(radians) * ROTATE_SPEED;

      viewer.rotate({
        yaw: yaw + dx,
        pitch: pitch + dy,
      });

      animationRef.current = requestAnimationFrame(animate);
    }

    animate();

    return () => cancelAnimationFrame(animationRef.current);
  }, [angle, move]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        width: '100%',
        height: '100vh',
        filter: 'grayscale(0.5)',
        transition: '111s linear',
        ...style,
      }}
    />
  );
}
