import { useState, useEffect } from 'react';

export const useBootingStatus = (launcherSettings, bootingTime = 10000) => {
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    if (!launcherSettings?.mainPower || !launcherSettings?.powerTime) {
      setIsBooting(false);
      return;
    }

    const timeSincePowerOn = Date.now() - launcherSettings.powerTime;

    if (timeSincePowerOn < 15000) {
      setIsBooting(true);

      // Set a timeout to end booting when 30s are up
      const remaining = 15000 - timeSincePowerOn;
      const timeout = setTimeout(() => setIsBooting(false), remaining);

      return () => clearTimeout(timeout);
    } else {
      setIsBooting(false);
    }
  }, [launcherSettings?.mainPower, launcherSettings?.powerTime]);

  return isBooting;
};
