import React, { useContext, useEffect, useState } from 'react';
import style from './cameraLoader.module.css';
import { LauncherContext } from '../../../../../context/LauncherContext';
import { State_1, State_2, State_3, State_4, State_5, State_6 } from './States';
import SaltPaperNoise from '../../../../../components/salt-paper-noise/SaltPaperNoise';

const STATES = [
  <State_1 />,
  <State_2 />,
  <State_3 />,
  <State_4 />,
  <State_5 />,
];

export default function CameraLoader({ className }) {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex >= STATES.length - 1) return;

    if (currentIndex >= 2)
      setLauncherSettings((prev) => ({
        ...prev,
        showCameraElements: true,
      }));

    const delay = 5000;

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <div className={`${className} ${style.main}`}>
      <div className={style.loadingElements}>{STATES[currentIndex]}</div>
    </div>
  );
}
