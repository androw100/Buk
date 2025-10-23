import React, { useContext, useEffect, useState } from 'react';
import style from './direction.module.css';
import { LauncherContext } from '../../../../../../context/LauncherContext';
import { AngleConverter } from '../../../../../../utils/AnglesConverter';
import { DuConvert } from '../../../../../../utils/DuConverter';
import arrow from '../../../../../../../../assets/resources/ARROW.svg';

export default function Direction() {
  const { launcherSettings } = useContext(LauncherContext);
  const [value, setValue] = useState(0);
  const [info, setInfo] = useState();

  useEffect(() => {
    setValue(() => DuConvert.toDu(launcherSettings.north));
  }, [launcherSettings.north]);

  useEffect(() => {
    if (launcherSettings.ЗОНА === 1) {
      setInfo('90x7');
    } else if (launcherSettings.ЗОНА === 2) {
      setInfo('90x 7');
    } else {
      setInfo('40x38');
    }
  }, [launcherSettings.ЗОНА]);

  return (
    <div className={style.main}>
      <div className={style.container}>
        <div
          className={style.c}
          style={{
            '--angle': value,
            '--xAngle': Math.cos(AngleConverter.toRadians(value)),
            '--yAngle': Math.sin(AngleConverter.toRadians(value)),
          }}
        >
          C
        </div>
        <div className={style.load}></div>
        <div className={style.info}>
          <img src={arrow} alt="" />
          <pre>{info}</pre>
          <pre>{(value + 360) % 360}</pre>
        </div>
      </div>
    </div>
  );
}
