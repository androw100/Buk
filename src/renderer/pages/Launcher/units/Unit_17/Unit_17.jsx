import React, { useContext, useDebugValue, useEffect, useState } from 'react';
import style from './unit_17.module.css';
import background from '../../../../../../assets/resources/ПИТАНИЕ.png';
import Spinner from '../../../../components/Spinner/Spinner';
import StickSwitch, {
  StickSwitchState,
} from '../../../../components/StickSwitch/StickSwitch';
import { LauncherContext } from '../../../../context/LauncherContext';
export default function Unit_17() {
  const {
    launcherSettings,
    setLauncherSettings,
    spinner1,
    setSpinner1,
    setSpinner2,
  } = useContext(LauncherContext);

  return (
    <div
      className={style.main}
      style={{
        backgroundImage: `url(${background})`,
      }}
    >
      <div className={style.items}>
        <Spinner
          onRotate={(data) =>
            launcherSettings?.sickle === StickSwitchState.UP &&
            setSpinner1((prevSpinner) => data)
          }
        />
      </div>
      <div className={style.items}>
        <Spinner
          onRotate={(data) => {
            if (launcherSettings?.sickle === StickSwitchState.UP) {
              setSpinner2((prevSpinner) => data);
            }
          }}
        />
      </div>

      <div className={style.items}>
        <StickSwitch
          topText="I"
          hasMiddleState={false}
          state={launcherSettings?.launchersLed?.launcher_1}
          onClick={(state) => {
            setLauncherSettings((prev) => ({
              ...prev,
              launchersLed: {
                ...prev.launchersLed,
                launcher_1: state,
              },
            }));
          }}
        />
        <StickSwitch
          topText="II"
          hasMiddleState={false}
          state={launcherSettings?.launchersLed?.launcher_2}
          onClick={(state) => {
            setLauncherSettings((prev) => ({
              ...prev,
              launchersLed: {
                ...prev.launchersLed,
                launcher_2: state,
              },
            }));
          }}
        />
        <StickSwitch
          topText="III"
          hasMiddleState={false}
          state={launcherSettings?.launchersLed?.launcher_3}
          onClick={(state) => {
            setLauncherSettings((prev) => ({
              ...prev,
              launchersLed: {
                ...prev.launchersLed,
                launcher_3: state,
              },
            }));
          }}
        />
        <StickSwitch
          topText="IV"
          hasMiddleState={false}
          state={launcherSettings?.launchersLed?.launcher_4}
          onClick={(state) => {
            setLauncherSettings((prev) => ({
              ...prev,
              launchersLed: {
                ...prev.launchersLed,
                launcher_4: state,
              },
            }));
          }}
        />
      </div>

      <div className={style.items}>
        <StickSwitch topText={`РАЗР\nП`} />
        <StickSwitch topText={`АВТ\nР`} />
        <StickSwitch topText={`ЗАХВ`} />
        <StickSwitch topText={`Ц. ЗОН`} />
        <StickSwitch topText={`АВТ.\nКОНТР.`} />
      </div>
    </div>
  );
}
