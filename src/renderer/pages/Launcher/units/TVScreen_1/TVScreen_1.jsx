import React, { useContext, useEffect, useState } from 'react';
import style from './unit_6.module.css';
import Section_1 from './Section_1/Section_1';
import Section_2 from './Section_2/Section_2';
import Section_3 from './Section_3/Section_3';
import border from '../../../../../../assets/resources/border.png';
import { LauncherContext } from '../../../../context/LauncherContext';
import LoadingScreen from '../../../../components/loading-screen/LoadingScreen';
import { useBootingStatus } from '../../../../services/useBootingStatus';

export default function TVScreen_1() {
  const { launcherSettings } = useContext(LauncherContext);

  const showScreen = launcherSettings?.mainPower;

  const isBooting = useBootingStatus(launcherSettings);

  return (
    <div className={style.main}>
      <img src={border} alt="" />
      <div
        className={style.container}
        style={{
          background: isBooting ? 'black' : '',
          display: showScreen ? 'flex' : 'none',
        }}
      >
        {isBooting ? (
          <LoadingScreen />
        ) : (
          <>
            <div className={style.section_1}>
              <Section_1 />
            </div>
            <div className={style.col}>
              <div className={style.section_2}>
                <Section_2 />
              </div>
              <div className={style.section_3}>
                <Section_3 />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
