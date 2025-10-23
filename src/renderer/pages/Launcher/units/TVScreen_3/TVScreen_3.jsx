import React, { useContext, useEffect, useState } from 'react';
import style from './Unit_9.module.css';
import border from '../../../../../../assets/resources/border.png';
import TvButton from '../../../../components/TvButton/TvButton';
import SquareWave from '../../../../components/SquareWave/SquareWave';
import Signal from '../../../../components/Signal/Signal';
import { SettingsContext } from '../../../../context/SettingsContext';
import { LauncherContext } from '../../../../context/LauncherContext';
import FrequencySignal from '../../../../components/Signal/FrequencySignal';
import { useRocketLaunchers } from '../../../../context/RocketLauncher';
import { useTargets } from '../../../../context/TargetsContext';
import { useBootingStatus } from '../../../../services/useBootingStatus';
import LoadingScreen from '../../../../components/loading-screen/LoadingScreen';
import useFreeze from '../../../../services/useFreeze';

export default function TVScreen_3() {
  const { launcherSettings } = useContext(LauncherContext);
  const { queue: launchers } = useRocketLaunchers();
  const { queue: targets } = useTargets();
  const freeze = useFreeze();

  const isBooting = useBootingStatus(launcherSettings, 12000);

  return (
    <div className={style.main}>
      <img src={border} alt="" />
      <div
        className={style.container}
        style={{
          display: launcherSettings?.mainPower ? 'flex' : 'none',
        }}
      >
        {isBooting ? (
          <LoadingScreen />
        ) : (
          <div className={style.content}>
            <div className={style.topSection}>
              <p className={style.topSectionTitle}>ЦЕЛЬ1</p>
              <div className={style.topSectionContent}>
                <TvButton text="ПABT" height="30px" width="50px" />
                <TvButton
                  text="ABT ДИ"
                  height="30px"
                  width="50px"
                  state={
                    launchers?.find((l) => l.id === 1)?.rocket !== null &&
                    !freeze
                  }
                />
                <TvButton text="РУЧНДИ" height="30px" width="50px" />
                <TvButton text="КНЕРЦ" height="30px" width="50px" />
                <TvButton text="ПОМ.РЕЖ.С" height="30px" width="50px" />
                <TvButton text="НЛЦ" height="30px" width="50px" />
                <TvButton text="К.ИНЕРЦ" height="30px" width="50px" />
              </div>
            </div>
            <div className={style.topSection}>
              <p className={style.topSectionTitle}>ЦЕЛЬ1</p>
              <div className={style.topSectionContent}>
                <TvButton text="ПABT" height="30px" width="50px" />
                <TvButton
                  text="ABT ДИ"
                  height="30px"
                  width="50px"
                  state={
                    launchers?.find((l) => l.id === 2)?.rocket !== null &&
                    !freeze
                  }
                />
                <TvButton text="РУЧНДИ" height="30px" width="50px" />
                <TvButton text="КНЕРЦ" height="30px" width="50px" />
                <TvButton text="ПОМ.РЕЖ.С" height="30px" width="50px" />
                <TvButton text="НЛЦ" height="30px" width="50px" />
                <TvButton text="К.ИНЕРЦ" height="30px" width="50px" />
              </div>
            </div>
            <div className={style.topSection}>
              <p className={style.topSectionTitle}>ЦЕЛЬ1</p>
              <div className={style.topSectionContent}>
                <TvButton text="ПABT" height="30px" width="50px" />
                <TvButton
                  text="ABT ДИ"
                  height="30px"
                  width="50px"
                  state={
                    launchers?.find((l) => l.id === 3)?.rocket !== null &&
                    !freeze
                  }
                />
                <TvButton text="РУЧНДИ" height="30px" width="50px" />
                <TvButton text="КНЕРЦ" height="30px" width="50px" />
                <TvButton text="ПОМ.РЕЖ.С" height="30px" width="50px" />
                <TvButton text="НЛЦ" height="30px" width="50px" />
                <TvButton text="К.ИНЕРЦ" height="30px" width="50px" />
              </div>
            </div>
            <div className={style.topSection}>
              <p className={style.topSectionTitle}>ЦЕЛЬ1</p>
              <div className={style.topSectionContent}>
                <TvButton text="ПABT" height="30px" width="50px" />
                <TvButton
                  text="ABT ДИ"
                  height="30px"
                  width="50px"
                  state={
                    launchers?.find((l) => l.id === 4)?.rocket !== null &&
                    !freeze
                  }
                />
                <TvButton text="РУЧНДИ" height="30px" width="50px" />
                <TvButton text="КНЕРЦ" height="30px" width="50px" />
                <TvButton text="ПОМ.РЕЖ.С" height="30px" width="50px" />
                <TvButton text="НЛЦ" height="30px" width="50px" />
                <TvButton text="К.ИНЕРЦ" height="30px" width="50px" />
              </div>
            </div>

            <SquareWave
              signal={
                <FrequencySignal
                  height={60}
                  width={150}
                  high={launchers?.find((l) => l.id === 1)?.rocket !== null}
                  freeze={freeze}
                />
              }
              height={80}
              width={150}
              value={targets?.find((target) => target.launcher === 1)?.Д || 10}
              range={1}
              gap={0.5}
              hasVerticalScaling={false}
              style={{
                border:
                  launcherSettings?.selected_launcher === 1
                    ? `1px solid white`
                    : null,
              }}
            />
            <SquareWave
              signal={
                <FrequencySignal
                  height={60}
                  width={150}
                  high={launchers?.find((l) => l.id === 2)?.rocket !== null}
                  freeze={freeze}
                />
              }
              height={80}
              width={150}
              value={targets?.find((target) => target.launcher === 2)?.Д || 10}
              range={1}
              gap={0.5}
              hasVerticalScaling={false}
              style={{
                border:
                  launcherSettings?.selected_launcher === 2
                    ? `1px solid white`
                    : null,
              }}
            />
            <SquareWave
              signal={
                <FrequencySignal
                  height={60}
                  width={150}
                  high={launchers?.find((l) => l.id === 3)?.rocket !== null}
                  freeze={freeze}
                />
              }
              height={80}
              width={150}
              value={targets?.find((target) => target.launcher === 3)?.Д || 10}
              range={1}
              gap={0.5}
              hasVerticalScaling={false}
              style={{
                border:
                  launcherSettings?.selected_launcher === 3
                    ? `1px solid white`
                    : null,
              }}
            />
            <SquareWave
              signal={
                <FrequencySignal
                  height={60}
                  width={150}
                  high={launchers?.find((l) => l.id === 4)?.rocket !== null}
                  freeze={freeze}
                />
              }
              height={80}
              width={150}
              value={targets?.find((target) => target.launcher === 4)?.Д || 10}
              range={1}
              gap={0.5}
              hasVerticalScaling={false}
              style={{
                border:
                  launcherSettings?.selected_launcher === 4
                    ? `1px solid white`
                    : null,
              }}
            />
            <div />
            <div className={style.doubleSignal}>
              <SquareWave
                signal={
                  <FrequencySignal height={60} width={350} freeze={freeze} />
                }
                height={80}
                width={350}
                value={10}
                range={1}
                gap={0.5}
              />
            </div>
            <div className={style.tripleSignal}>
              <SquareWave
                signal={
                  <FrequencySignal height={60} width={500} freeze={freeze} />
                }
                height={80}
                width={500}
                value={10}
                range={1}
                gap={0.5}
              />
            </div>
            <div className={style.bottomSection}>
              <SquareWave
                signal={
                  <FrequencySignal
                    height={60}
                    width={180}
                    freeze={freeze}
                    fill={true}
                  />
                }
                height={80}
                width={180}
                value={10}
                range={1}
                gap={0.5}
              />
              <div className={style.middleBot}>
                <p>PEЖИМ</p>
                <TvButton text="КНИ" height="36px" width="65px" />
                <TvButton
                  text="ИМП100"
                  height="36px"
                  width="65px"
                  state={true && !freeze}
                />
                <TvButton text="СБЩ" height="36px" width="65px" />
                <div />
                <p>РСЖ ЗАХЬ</p>
                <TvButton text="АВТОМАТ" height="36px" width="65px" />
                <TvButton text="ОП1" height="36px" width="65px" />
                <TvButton text="ОП2" height="36px" width="65px" />
                <div />
                <p>РЕЖ СОПР</p>
                <TvButton text="ПАВТ" height="36px" width="65px" />
                <TvButton
                  text="АВТДИ"
                  height="36px"
                  width="65px"
                  state={true && !freeze}
                />
                <TvButton text="РУЧНДИ" height="36px" width="65px" />
                <div />
                <p>ВКА ЦЕПСЖ</p>
                <TvButton text="Ц1" height="36px" width="65px" />
                <TvButton text="Ц2" height="36px" width="65px" />
                <TvButton text="Ц3" height="36px" width="65px" />
                <TvButton text="Ц4" height="36px" width="65px" />
                <p className={style.midText}>ЗАЖАТ ЦСПЖА</p>
                <TvButton
                  text="РА3Р 3АХВ"
                  style={{
                    height: '30px',
                  }}
                />
                <TvButton
                  text="1"
                  state={
                    launchers?.find((l) => l.id === 1)?.rocket !== null &&
                    !freeze
                  }
                  style={{
                    height: '30px',
                  }}
                />
                <TvButton
                  text="2"
                  state={
                    launchers?.find((l) => l.id === 2)?.rocket !== null &&
                    !freeze
                  }
                  style={{
                    height: '30px',
                  }}
                />
                <TvButton
                  text="3"
                  state={
                    launchers?.find((l) => l.id === 3)?.rocket !== null &&
                    !freeze
                  }
                  style={{
                    height: '30px',
                  }}
                />
                <TvButton
                  text="4"
                  state={
                    launchers?.find((l) => l.id === 4)?.rocket !== null &&
                    !freeze
                  }
                  style={{
                    height: '30px',
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
