import React, { useContext, useEffect, useState } from 'react';
import { LauncherContext } from '../context/LauncherContext';

export default function useCameraPowerTime() {
  const { launcherSettings } = useContext(LauncherContext);
  const [timePassed, setTimePassed] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const powerTime = launcherSettings?.cameraPowerTime;

      const powerInterval = Date.now() - powerTime;

      setTimePassed(powerInterval);
    }, 1000);

    return () => clearInterval(interval);
  }, [launcherSettings?.cameraPowerTime]);

  return timePassed;
}
