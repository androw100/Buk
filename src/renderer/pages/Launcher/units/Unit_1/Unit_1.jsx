import React, { useContext, useEffect, useRef, useState } from 'react';
import style from './unit_1.module.css';
import StickSwitch, {
  StickSwitchState,
} from '../../../../components/StickSwitch/StickSwitch';
import ReactangleLed from '../../../../components/ReactangleLed/ReactangleLed';
import PushButton from '../../../../components/PushButton/PushButton';
import background from '../../../../../../assets/resources/Повторное включение.svg';
import { LauncherContext } from '../../../../context/LauncherContext';
import usePowerTime from '../../../../services/usePowerTime';
import { Clock } from '../../../../services/Clock';

export default function Unit_1() {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);
  const timeDiff = usePowerTime();

  return (
    <div
      className={style.main}
      style={{
        backgroundImage: `url(${background})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundColor: 'transparent',
      }}
    >
      <div className={style.items}>
        <StickSwitch
          topText="РАБ."
          bottomText="ПОДГОТ."
          textColor="black"
          hasMiddleState={false}
          state={launcherSettings?.givingPower?.switch4}
          onClick={(state) => {
            setLauncherSettings((prev) => ({
              ...prev,
              givingPower: {
                ...prev.givingPower,
                switch4: state,
              },
            }));
          }}
        />
        <StickSwitch
          topText="ГПК"
          bottomText="ЗК"
          textColor="black"
          hasMiddleState={false}
          state={launcherSettings?.givingPower?.switch5}
          onClick={(state) => {
            setLauncherSettings((prev) => ({
              ...prev,
              givingPower: {
                ...prev.givingPower,
                switch5: state,
              },
            }));
          }}
        />
        <PushButton />
      </div>

      <div className={style.items}>
        <ReactangleLed
          text={'ИСПР. ИНФ. КВ'}
          background="yellow"
          state={
            Clock.after(2.5, timeDiff) &&
            launcherSettings?.givingPower?.switch4 === StickSwitchState.UP &&
            launcherSettings?.givingPower?.switch5 === StickSwitchState.UP
          }
        />
        <ReactangleLed
          text={'ГОТОВН. КВ'}
          background="yellow"
          state={
            Clock.after(2.5, timeDiff) &&
            (launcherSettings?.givingPower?.switch4 === StickSwitchState.DOWN ||
              launcherSettings?.givingPower?.switch5 === StickSwitchState.DOWN)
          }
        />
      </div>
    </div>
  );
}
