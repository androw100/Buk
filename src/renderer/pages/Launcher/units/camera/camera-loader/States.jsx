import React from 'react';
import style from './cameraLoader.module.css';
export function State_1() {
  return <div className={`${style.stateStyle1}`}>BCK-</div>;
}

export function State_2() {
  return <div className={`${style.stateStyle1}`}>BCK-OK</div>;
}

export function State_3() {
  return (
    <div className={`${style.stateStyle2}`}>
      <p className={style.highlight}>Source</p>
      <p>Contrast</p>
      <p>V-Pos.</p>
      <p>H-Pos.</p>
      <p>Color</p>
      <p>Brightn.</p>
    </div>
  );
}

export function State_4() {
  return (
    <div className={`${style.stateStyle2}`}>
      <p className={style.highlight}>Contrast</p>
      <p>V-Pos.</p>
      <p>H-Pos.</p>
      <p>Color</p>
      <p>Brightn.</p>
      <p>Source</p>
    </div>
  );
}

export function State_5() {
  return (
    <div className={`${style.stateStyle2}`}>
      <p></p>
      <p></p>
      <p>Save</p>
      <p>EE-Prom</p>
      <p></p>
      <p></p>
    </div>
  );
}
