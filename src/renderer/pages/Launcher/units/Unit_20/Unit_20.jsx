import React from 'react';
import style from './unit_20.module.css';
import Spinner from '../../../../components/Spinner/Spinner';
import RotateButton from '../../../../components/RotateButton/RotateButton';

export default function Unit_20() {
  return (
    <div className={style.main}>
      <div className={`${style.row} ${style.topRow}`}>
        <p className={style.leftText}>СКОРОСТЬ</p>
        <p className={style.rightText}>ДАЛЬНОСТЬ</p>
      </div>
      <div className={`${style.row} ${style.bottomRow}`}>
        <div className={`${style.container} ${style.leftSpinner}`}>
          <Spinner size={150} />
        </div>

        <div className={`${style.col} ${style.center}`}>
          <div className={style.container}>
            <div className={style.item}>
              <RotateButton />
              <p>ppy I</p>
            </div>
            <div className={style.item}>
              <RotateButton />
              <p>ppy B</p>
            </div>
          </div>
        </div>
        <div className={`${style.container} ${style.rightSpinner}`}>
          <Spinner size={150} />
        </div>
      </div>
    </div>
  );
}
