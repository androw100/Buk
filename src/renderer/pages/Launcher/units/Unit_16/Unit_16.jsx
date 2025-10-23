import React from 'react';
import background from '../../../../../../assets/resources/UNIT_16.svg';
import style from './unit_16.module.css';
import Hand from '../../../../components/hand/Hand';
import StickSwitch from '../../../../components/StickSwitch/StickSwitch';
import ReactangleLed from '../../../../components/ReactangleLed/ReactangleLed';
import { useCameraHand } from '../../../../context/CameraHandContext';
export default function Unit_16() {
  const {
    angle,
    setAngle: setCameraAngle,
    setMove: setCameraMove,
  } = useCameraHand();
  return (
    <div className={style.main}>
      <div className={style.items}>
        <div className={style.col}>
          <div className={style.row}>
            <StickSwitch topText="ТОВ БЕЗ ИЗЛ" bottomText="ВЫКЛ" />
          </div>
          <div className={style.row}>
            <ReactangleLed text={'ТОВ'} background="green" />
            <ReactangleLed text={'УПОР, ТОВ'} background="green" />
          </div>
          <div className={style.row}>
            <StickSwitch topText="П/АВТ" />
            <StickSwitch topText="КОР.ТОЧН" />
          </div>
        </div>
        <div className={style.col}>
          <Hand
            size={100}
            onAngleChange={(angle, move) => {
              setCameraAngle(angle);
              setCameraMove(move);
            }}
          />
        </div>
      </div>
      <img src={background} alt="" />
    </div>
  );
}
