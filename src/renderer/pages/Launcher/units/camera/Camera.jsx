import React, { useContext, useEffect, useState } from 'react';
import style from './Unit_10.module.css';
import { LauncherContext } from '../../../../context/LauncherContext';
import { StickSwitchState } from '../../../../components/StickSwitch/StickSwitch';
import PanoramaViewer from '../../../../components/panorama-viewer/PanoramaViewer';
import { useCameraHand } from '../../../../context/CameraHandContext';
import SaltPaperNoise from '../../../../components/salt-paper-noise/SaltPaperNoise';
import CameraLoader from './camera-loader/CameraLoader';
import border from '../../../../../../assets/resources/border.png';
import CameraElements from './camera-elements/CameraElements';
import { Clock } from '../../../../services/Clock';
import useCameraPowerTime from '../../../../services/useCameraPowerTime';
import image_1 from '../../../../../../assets/resources/c28874fa5b347023.gif';
import image_2 from '../../../../../../assets/resources/78d1c080b40532e6.gif';
import image_3 from '../../../../../../assets/resources/smudges.jpg';

export default function Camera() {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);
  const { angle: cameraAngle, move } = useCameraHand();
  const timePassed = useCameraPowerTime();

  return (
    <div className={style.main}>
      <img src={border} alt="" />
      <div className={style.camera}>
        {launcherSettings?.mainPower &&
          launcherSettings?.cameraPower === StickSwitchState.UP && (
            <div className={style.container}>
              {Clock.beforeMils(5000 * 6, timePassed) && <CameraLoader />}

              {launcherSettings?.showCameraElements && (
                <CameraElements className={style.cameraElements} />
              )}

              {/* <div className={style.saltAndPaperContainer}>
                <img className={style.salt} src={image_1} />
                <img className={style.salt} src={image_2} />
                <img className={style.salt} src={image_3} />
              </div> */}

              {launcherSettings?.showCameraElements &&
                launcherSettings?.cameraCover && (
                  <SaltPaperNoise
                    className={style.saltAndPaperContainer}
                    is_scan={true}
                    width={500}
                    height={450}
                  />
                )}

              {!launcherSettings?.cameraCover &&
                Clock.afterMils(5000 * 6, timePassed) && (
                  <PanoramaViewer
                    className={style.panoramaViewer}
                    angle={cameraAngle}
                    move={move}
                  />
                )}
            </div>
          )}
      </div>
    </div>
  );
}
