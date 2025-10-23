import React, { useContext } from 'react';
import style from '../cameraElements.module.css';
import useCameraPowerTime from '../../../../../../services/useCameraPowerTime';
import { formatTime } from '../../../../../../utils/formateTime';
import { LauncherContext } from '../../../../../../context/LauncherContext';
import usePowerTime from '../../../../../../services/usePowerTime';

export default function CameraTimer() {
  const { launcherSettings } = useContext(LauncherContext);
  const powerTimer = usePowerTime();

  const today = new Date();
  const formattedDate = `${today.getFullYear().toString().slice(-2)}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <div className={style.cameraTimer}>
      <p>{formattedDate}</p>
      <p>{formatTime(powerTimer, 1)}</p>
    </div>
  );
}
