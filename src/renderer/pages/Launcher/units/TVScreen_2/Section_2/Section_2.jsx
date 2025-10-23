import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import style from './section_2.module.css';
import HScale from './HScale';
import ScanArea from './ScanArea';
import VScale from './VScale';
import marker from '../../../../../../../assets/resources/marker.png';
import { LauncherContext } from '../../../../../context/LauncherContext';
import { useTargets } from '../../../../../context/TargetsContext';
import FlexItem from '../../../../../Layout/item-layout/FlexItem';

export default function Section_2() {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);
  const height = 630;
  const width = 450;

  const [showTargets, setShowTargets] = useState(false);
  const { queue: targets, enqueue: addTarget } = useTargets();

  return (
    <div className={style.main}>
      <div className={style.container}>
        <div
          className={style.workArea}
          style={{
            height: height,
            width: width,
          }}
        >
          <div
            className={style.area}
            style={{
              position: 'absolute',
            }}
          >
            <div className={style.targetArea}>
              {targets?.map((target, i) => {
                const priorityIndex =
                  [...targets]
                    .sort((a, b) => a.priority - b.priority)
                    .findIndex((t) => t.id === target.id) + 1;

                return (
                  <div
                    key={target.id}
                    className={style.target}
                    style={{
                      bottom: `${(height * target.Д) / launcherSettings?.scanAreaDistance}px`,
                      left: `${target.A3}px`,
                    }}
                  >
                    <FlexItem
                      dir="row"
                      style={{
                        display: target.scanned ? 'flex' : 'none',
                        position: 'absolute',
                        left: '0px',
                        transform: 'translate(-0%, -10%)',
                      }}
                    >
                      <span
                        style={{
                          display: target.scanned ? 'block' : 'none',
                        }}
                      >
                        X
                      </span>
                      <span>{priorityIndex}</span>
                    </FlexItem>
                  </div>
                );
              })}
            </div>
          </div>
          <div className={style.area}>
            <div
              className={style.marker}
              style={{
                bottom: `${(height * launcherSettings?.mark_coordinates?.distance) / 110}px`,
                left: `calc(50% - ${(width * launcherSettings?.mark_coordinates?.direction) / 120}px)`,
                backgroundImage: `url(${marker})`,
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
              }}
            />
          </div>
        </div>
        <HScale WIDTH={407} value={0} range={60} gap={10} />
        <VScale HEIGHT={565} end={launcherSettings?.scanAreaDistance} />
        <ScanArea left={10} width={10} />
      </div>
    </div>
  );
}
