import React, { useContext, useEffect } from 'react';
import style from './unit_12.module.css';
import background from '../../../../../../assets/resources/ВНИЗ.png';
import ReactangleLed from '../../../../components/ReactangleLed/ReactangleLed';
import StickSwitch, {
  StickSwitchState,
} from '../../../../components/StickSwitch/StickSwitch';
import Measure from '../../../../components/Measure/Measure';
import { LauncherContext } from '../../../../context/LauncherContext';
import { SettingsContext } from '../../../../context/SettingsContext';
import GridItem from '../../../../Layout/item-layout/GridItem';
import SafeClick, {
  SafeClickState,
} from '../../../../components/safe-click/SafeClick';
import { useTargets } from '../../../../context/TargetsContext';

export default function Unit_12() {
  const {
    spinner1,
    setSpinner1,
    spinner2,
    launcherSettings,
    setLauncherSettings,
  } = useContext(LauncherContext);

  return (
    <div
      className={style.main}
      style={{
        backgroundImage: `url(${background})`,
      }}
    >
      <div className={style.items}>
        <div className={style.row}>
          <div className={style.col}>
            <div className={style.row}>
              <div className={style.col}>
                <ReactangleLed background="red" text="ЛЮКИ" />
                <ReactangleLed
                  background="yellow"
                  text={`ПОЖ\nP1 «ЗК»`}
                  state={
                    launcherSettings?.givingPower?.switch1?.value ===
                      StickSwitchState.UP &&
                    launcherSettings?.givingPower?.switch2.value ===
                      StickSwitchState.DOWN
                  }
                />
                <ReactangleLed
                  background="yellow"
                  text={`БП\nP1 «ЗК»`}
                  state={
                    launcherSettings?.givingPower?.switch2.value ===
                    StickSwitchState.MIDDLE
                  }
                />
                <ReactangleLed
                  background="yellow"
                  text={'ПОЖ\nПУ'}
                  state={
                    launcherSettings?.givingPower?.switch1?.value ===
                      StickSwitchState.UP &&
                    launcherSettings?.sickle === StickSwitchState.DOWN
                  }
                />
              </div>
              <div className={style.col}>
                <ReactangleLed
                  background="yellow"
                  text="НАЛ. I"
                  state={
                    launcherSettings?.launchersLed?.launcher_1 ===
                    StickSwitchState.UP
                  }
                />
                <ReactangleLed
                  background="yellow"
                  text="НАЛ. II"
                  state={
                    launcherSettings?.launchersLed?.launcher_2 ===
                    StickSwitchState.UP
                  }
                />
                <ReactangleLed
                  background="yellow"
                  text="НАЛ. III"
                  state={
                    launcherSettings?.launchersLed?.launcher_3 ===
                    StickSwitchState.UP
                  }
                />
                <ReactangleLed
                  background="yellow"
                  text="НАЛ. IV"
                  state={
                    launcherSettings?.launchersLed?.launcher_4 ===
                    StickSwitchState.UP
                  }
                />
              </div>
            </div>
          </div>
          <div className={style.col}>
            <div className={style.row}>
              <div className={style.col}>
                <ReactangleLed text="ОТР. ЦУ I" />
                <ReactangleLed text="ОТР. ЦУ II" />
                <ReactangleLed text="ОТР. ЦУ III" />
                <ReactangleLed text="ОТР. ЦУ IV" />
              </div>
              <div className={style.col}>
                <ReactangleLed text="ОТР АЗ" />
                <ReactangleLed text="ОТР УМ" />
                <ReactangleLed text="ИСП ПУ" />
                <ReactangleLed text="РАЗР. П" />
              </div>
            </div>
          </div>
          <div className={style.col}>
            <div className={style.row}>
              <div className={style.col}>
                <ReactangleLed text="Ц" />
                <ReactangleLed text="ЗАХВАТ" />
                <ReactangleLed text="Ц. ЗОН" />
                <div style={{ height: 30 }} />
              </div>
              <div className={style.col}>
                <ReactangleLed text="ОТКАЗ I" background="red" />
                <ReactangleLed text="ОТКАЗ II" background="red" />
                <ReactangleLed text="ОТКАЗ III" background="red" />

                <ReactangleLed text="ОТКАЗ IV" background="red" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={style.items}>
        <GridItem>
          <p style={{ 'grid-area': 'top-center' }}>ВКЛ. ПУ</p>
          <StickSwitch
            style={{ 'grid-area': 'middle-center' }}
            hasMiddleState={false}
            safe={launcherSettings?.givingPower?.switch1?.safe}
            onClick={(state) => {
              setLauncherSettings((prev) => ({
                ...prev,
                givingPower: {
                  ...prev.givingPower,
                  switch1: {
                    ...prev.givingPower.switch1,
                    value: state,
                  },
                },
              }));
            }}
          />
          <p style={{ 'grid-area': 'bottom-center' }}>ВЫКЛ</p>
          <SafeClick
            state={launcherSettings?.givingPower?.switch1?.safe}
            onClick={(state) => {
              setLauncherSettings((prev) => ({
                ...prev,
                givingPower: {
                  ...prev.givingPower,
                  switch1: {
                    ...prev.givingPower.switch1,
                    safe: state,
                  },
                },
              }));
            }}
            style={{ 'grid-area': 'middle-right' }}
          />
        </GridItem>
      </div>

      <div className={style.items}>
        <GridItem>
          <p style={{ 'grid-area': 'top-center' }}>ОРИЕНТ</p>
          <StickSwitch
            style={{ 'grid-area': 'middle-center' }}
            safe={launcherSettings?.givingPower?.switch2?.safe}
            hasUpState={false}
            onClick={(state) => {
              setLauncherSettings((prev) => ({
                ...prev,
                givingPower: {
                  ...prev.givingPower,
                  switch2: {
                    ...prev.givingPower.switch2,
                    value: StickSwitchState.UP,
                  },
                },
              }));
              setTimeout(() => {
                setLauncherSettings((prev) => ({
                  ...prev,
                  givingPower: {
                    ...prev.givingPower,
                    switch2: {
                      ...prev.givingPower.switch2,
                      value: state,
                    },
                  },
                }));
              }, 3000);
            }}
          />
          <p style={{ 'grid-area': 'bottom-center' }}>ЛОХ. Р-1.3К</p>
          <SafeClick
            state={launcherSettings?.givingPower?.switch2?.safe}
            onClick={(state) => {
              setLauncherSettings((prev) => ({
                ...prev,
                givingPower: {
                  ...prev.givingPower,
                  switch2: {
                    ...prev.givingPower.switch2,
                    safe: state,
                  },
                },
              }));
            }}
            style={{ 'grid-area': 'middle-right' }}
          />
          <p style={{ 'grid-area': 'middle-left' }}>БП Ц1~3К</p>
        </GridItem>
      </div>

      <div className={style.items}>
        <GridItem>
          <pre
            style={{
              fontSize: '11px',
              'grid-area': 'middle-left',
            }}
          >
            ABT.
          </pre>
          <StickSwitch
            state={launcherSettings?.sickle}
            onClick={(state) => {
              setLauncherSettings((prev) => ({
                ...prev,
                sickle: state,
              }));
            }}
            style={{
              'grid-area': 'middle-center',
            }}
          />
          <p
            style={{
              'grid-area': 'top-center',
            }}
          >
            РУЧН
          </p>
          <p
            style={{
              'grid-area': 'bottom-center',
            }}
          >
            пож.
          </p>
        </GridItem>
      </div>

      <div className={style.items}>
        <Measure
          reset={launcherSettings?.sickle === StickSwitchState.DOWN}
          value={spinner2.delta}
          endAngle={60}
          onData={(north) => {
            setLauncherSettings((prev) => ({ ...prev, north }));
          }}
        />
      </div>

      <div className={style.items}>
        <Measure data={spinner1} endAngle={20} />
      </div>
    </div>
  );
}
