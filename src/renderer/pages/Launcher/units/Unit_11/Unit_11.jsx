import React, { useContext } from 'react';
import style from './unit_11.module.css';
import background from '../../../../../../assets/resources/kah.svg';
import StickSwitch, {
  StickSwitchState,
} from '../../../../components/StickSwitch/StickSwitch';
import PushButton from '../../../../components/PushButton/PushButton';
import FlexLayout from '../../../../Layout/item-layout/FlexLayout';
import Row from '../../../../Layout/directions-layout/Row';
import Column from '../../../../Layout/directions-layout/Column';
import GridLayout from '../../../../Layout/item-layout/GridLayout';
import GridItem from '../../../../Layout/item-layout/GridItem';
import GridArea from '../../../../Layout/item-layout/GridArea';
import { Grid } from '@mui/system';
import Bulb from '../../../../components/bulb/Bulb';
import { SETTINGS } from '../../../../context/SETTINGS';
import { LauncherContext } from '../../../../context/LauncherContext';
import useCameraPowerTime from '../../../../services/useCameraPowerTime';
import { Clock } from '../../../../services/Clock';

export default function Unit_11() {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);
  const cameraTimePassed = useCameraPowerTime();

  return (
    <div className={style.main}>
      <GridLayout
        style={{
          gap: 4,
          'align-content': 'center',
        }}
      >
        <GridArea cstart={1} rstart={1}>
          <StickSwitch />
        </GridArea>
        <GridArea cstart={1} rstart={2}>
          <PushButton />
        </GridArea>

        <GridArea cstart={2} rstart={1}>
          <StickSwitch />
        </GridArea>
        <GridArea cstart={2} rstart={2}>
          <PushButton />
        </GridArea>

        <GridArea cstart={3} rstart={1}>
          <PushButton />
        </GridArea>
        <GridArea cstart={3} rstart={2}>
          <PushButton
            onClick={() => {
              if (Clock.beforeMils(5000 * 6, cameraTimePassed)) return;
              setLauncherSettings((prev) => ({
                ...prev,
                cameraCover: !prev.cameraCover,
              }));
            }}
          />
        </GridArea>

        <GridArea cstart={4} rstart={1}>
          <PushButton />
        </GridArea>
        <GridArea cstart={4} rstart={2}>
          <PushButton />
        </GridArea>

        <GridArea cstart={5} rstart={1}>
          <PushButton />
        </GridArea>
        <GridArea cstart={5} rstart={2}>
          <PushButton />
        </GridArea>

        <GridArea cstart={6} rstart={1}>
          <StickSwitch />
        </GridArea>
        <GridArea cstart={6} rstart={2}>
          <PushButton />
        </GridArea>

        <GridArea cstart={7} rstart={1}>
          <StickSwitch />
        </GridArea>

        <GridArea cstart={8} rstart={1}>
          <StickSwitch />
        </GridArea>
        <GridArea cstart={8} rstart={2}>
          <StickSwitch />
        </GridArea>

        <GridArea cstart={9} rstart={1}>
          <StickSwitch />
        </GridArea>
        <GridArea cstart={9} rstart={2}>
          <StickSwitch />
        </GridArea>

        <GridArea cstart={10} rstart={1}>
          <StickSwitch />
        </GridArea>
        <GridArea cstart={10} rstart={2}>
          <StickSwitch
            hasMiddleState={false}
            state={launcherSettings?.cameraPower}
            onClick={(state) => {
              setLauncherSettings((prev) => ({
                ...prev,
                cameraPower: state,
                cameraPowerTime: state === StickSwitchState.UP ? Date.now() : 0,
                cameraCover: true,
                showCameraElements: false,
              }));
            }}
          />
        </GridArea>

        <GridArea cstart={11} rstart={1}>
          <Bulb
            state={
              launcherSettings?.mainPower &&
              launcherSettings?.cameraPower === StickSwitchState.UP
            }
          />
        </GridArea>
      </GridLayout>
    </div>
  );
}
