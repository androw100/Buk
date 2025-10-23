import React, { useState, useEffect, useRef } from 'react';
import style from './layout.module.css';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Right-click drag
  useEffect(() => {
    const container = containerRef.current;

    const handleMouseDown = (e) => {
      if (e.button === 2) {
        isDragging.current = true;
        dragStart.current = { x: e.clientX, y: e.clientY };
        e.preventDefault();
      }
    };

    const handleMouseMove = (e) => {
      if (isDragging.current) {
        const dx = e.clientX - dragStart.current.x;
        const dy = e.clientY - dragStart.current.y;
        dragStart.current = { x: e.clientX, y: e.clientY };
        setOffset((prev) => ({
          x: prev.x + dx,
          y: prev.y + dy,
        }));
      }
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Mouse wheel zoom centered on cursor
  useEffect(() => {
    const container = containerRef.current;

    const handleWheel = (e) => {
      if (!e.ctrlKey) {
        e.preventDefault();

        const delta = -e.deltaY;
        const zoomFactor = 1.1;
        const newScale = delta > 0 ? scale * zoomFactor : scale / zoomFactor;

        // Get cursor position relative to the container
        const rect = container.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        // Calculate logical coordinates under cursor before scaling
        const x = (mouseX - offset.x) / scale;
        const y = (mouseY - offset.y) / scale;

        // Compute new offset to keep point under cursor stable
        const newOffset = {
          x: mouseX - x * newScale,
          y: mouseY - y * newScale,
        };

        setScale(newScale);
        setOffset(newOffset);
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, [scale, offset, setScale]);

  return (
    <div
      className={style.layout}
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()} // prevent right click menu
    >
      <main
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}
