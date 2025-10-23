import React, { useContext } from 'react';
import style from './section_2.module.css';
import { LauncherContext } from '../../../../../context/LauncherContext';
import CircleAngles from '../../../../../components/circle-angles/CircleAngles';
import TargetsArea from './TargetsArea/TargetsArea';
import Direction from './Direction/Direction';

const settings = {
  size: 460,
};

export default function Section_2() {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);

  return (
    <div className={style.main}>
      <div className={style.container}>
        <CircleAngles size={settings.size} />
        <TargetsArea />
        <Direction />
      </div>
    </div>
  );
}
