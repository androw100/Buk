import React, { useContext, useEffect, useRef, useState } from 'react';
import style from './section_2.module.css';
import { useTargets } from '../../../../../context/TargetsContext';
import { useQueue } from '../../../../../services/useQueue';
import { LauncherContext } from '../../../../../context/LauncherContext';
import { StickSwitchState } from '../../../../../components/StickSwitch/StickSwitch';
import useFreeze from '../../../../../services/useFreeze';

export default function ScanArea({ width = 340 }) {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);
  const { queue: targets, edit: editTargets } = useTargets();
  const [scanningTarget, setScanningTarget] = useState(null);

  const ref = useRef(null);

  const freeze = useFreeze();
  useEffect(() => {
    if (freeze) {
      setScanningTarget(null);
    }
  }, [freeze]);

  useEffect(() => {
    if (!launcherSettings?.automatic_catch) return;
    const unscannedTarget = targets.find(
      (target) =>
        target.scanned === false &&
        target.Д < launcherSettings?.scanAreaDistance,
    );

    if (!scanningTarget && unscannedTarget) {
      setScanningTarget(unscannedTarget);
      setTimeout(() => {
        const targetAfter4Seconds = targets.find(
          (t) => t.id === unscannedTarget.id,
        );
        editTargets(unscannedTarget.id, {
          ...targetAfter4Seconds,
          scanned: true,
        });
        setScanningTarget(null);
      }, 4000);
    } else {
      return () => {};
    }
  }, [targets, scanningTarget, launcherSettings?.automatic_catch]);

  return (
    <div
      className={style.scanArea}
      style={{
        position: 'relative',
        width: scanningTarget ? '7px' : '100%',
        left: scanningTarget ? scanningTarget.A3 - 2 : 0,
        background: scanningTarget ? '' : 'rgba(116, 230, 192, 0.1)',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <div
        className={style.beam}
        style={{
          position: 'absolute',
          height: '100%',
          width: '2px',
          background: 'rgba(0, 255, 255, 0.4)',
          animationDuration: scanningTarget ? '100ms' : freeze ? '0s' : '1s',
        }}
      ></div>
    </div>
  );
}
