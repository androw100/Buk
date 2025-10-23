import React, { useContext, useEffect, useState } from 'react';
import { LauncherContext } from '../context/LauncherContext';
import { StickSwitchState } from '../components/StickSwitch/StickSwitch';

export default function useFreeze() {
  const { launcherSettings } = useContext(LauncherContext);

  const [freeze, setFreeze] = useState(false);

  useEffect(() => {
    if (launcherSettings?.computerPower === StickSwitchState.DOWN) {
      setFreeze(true);
    } else {
      setFreeze(false);
    }
  }, [launcherSettings?.computerPower]);
  return freeze;
}
