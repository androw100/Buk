import React, { useContext, useEffect, useState } from 'react';
import { LauncherContext } from '../context/LauncherContext';

export default function usePowerTime() {
  const { launcherSettings } = useContext(LauncherContext);
  const [timePassed, setTimePassed] = useState(0);

  useEffect(() => {
    if (!launcherSettings?.mainPower) {
      setTimePassed(0);
      return;
    }
    const interval = setInterval(() => {
      const powerTime = launcherSettings?.powerTime;
      const powerInterval =
        (Date.now() - powerTime) * launcherSettings?.timeSpeed;

      setTimePassed(powerInterval);
    }, 1000);

    return () => clearInterval(interval);
  }, [launcherSettings?.powerTime]);

  return timePassed;
}
