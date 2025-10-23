import React, { useEffect, useRef } from 'react';
import style from './targetsArea.module.css';
import GridLayout from '../../../../../../Layout/item-layout/GridLayout';
import GridArea from '../../../../../../Layout/item-layout/GridArea';
import { useTargets } from '../../../../../../context/TargetsContext';
import { Target } from '../../../../../../utils/Target';
import { useRockets } from '../../../../../../context/RocketsContext';

export default function TargetsArea() {
  const { queue: targets, edit: editTarget } = useTargets();
  const { queue: rockets } = useRockets();

  const moveRef = useRef();

  return (
    <div className={style.main}>
      <GridLayout className={style.container}>
        {/* Header Row */}
        <GridArea area="1 / 1 / 1 / 1">
          <table>
            {['H', 'S', 'A3', 'Д', 'Ц'].map((i) => (
              <tr key={i}>
                <th style={{ color: 'lime' }}>{i}</th>
              </tr>
            ))}
          </table>
        </GridArea>

        {/* Target Info Rows */}
        {[...targets]
          .filter((target) => target.scanned)
          .map((target, j) => {
            return (
              <GridArea key={target.id} area={`1 / ${j + 2} / 1 / ${j + 2}`}>
                <table>
                  {['H', 'S', 'A3', 'Д', 'Ц'].map((k) => (
                    <tr key={k}>
                      <th style={{ color: 'lime' }}>
                        {target[k] !== undefined ? target[k] : '-'}{' '}
                      </th>
                    </tr>
                  ))}
                </table>
              </GridArea>
            );
          })}

        {/* Target Rows */}
        {[...targets]
          .filter((target) => target.scanned)
          .map((target, j) => {
            return (
              <GridArea
                className={style.targetDraw}
                key={target.id}
                area={`2 / ${j + 2} / 2 / ${j + 2}`}
              >
                <div
                  className={`${style.target}`}
                  style={{
                    '--distance': target['Д'],
                  }}
                >
                  X
                </div>
                <div
                  className={`${style.bar} ${style.hit_point}`}
                  style={{
                    '--distance': 45,
                  }}
                ></div>
                <div
                  className={`${style.prediction}`}
                  style={{
                    '--distance': (function () {
                      const rocket = rockets.find(
                        (r) => r.id === target.rocket,
                      ) || { speed: 0, distance: 0 };

                      return new Target(target).prediction(rocket);
                    })(),
                  }}
                ></div>
              </GridArea>
            );
          })}

        {/* distance GridArea */}
        <GridArea className={style.distanceArea} area="2 / 1 / 2 / 1">
          {Array.from({ length: 11 }).map((_, i) => {
            return (
              <div
                className={`${style.bar} ${style.distanceBar}`}
                style={{
                  '--distance': `${i * 10}%`,
                }}
              >
                <span
                  style={{
                    opacity: [0, 100].includes(i * 10) ? 1 : 0,
                  }}
                >
                  {100 - i * 10}
                </span>
              </div>
            );
          })}
        </GridArea>

        {/* rocket info area */}
        <GridArea area="3 / 1 / 3 / 1">
          <table>
            {['0Ц', 'T', 'ИЗУ', 'НАЛ', 'ГОТ', 'Т3'].map((i) => (
              <tr key={i}>
                <th style={{ color: 'lime' }}>{i}</th>
              </tr>
            ))}
          </table>
        </GridArea>

        {targets
          .filter((target) => target.scanned)
          .map((target, j) => {
            const rocket = rockets.find((r) => r.id === target.rocket) || {
              speed: 0,
              distance: 0,
            };

            const priorityIndex =
              [...targets]
                .sort((a, b) => a.priority - b.priority)
                .findIndex((t) => t.id === target.id) + 1;

            const timeToLaunch = new Target(target).timeToDistance(45, rocket);

            return (
              <GridArea key={target.id} area={`3 / ${j + 2} / 3 / ${j + 2}`}>
                <table>
                  <tbody>
                    {[priorityIndex, timeToLaunch, '.', '.', '.', '.'].map(
                      (value, i) => (
                        <tr key={i}>
                          <th style={{ color: 'lime' }}>{value}</th>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </GridArea>
            );
          })}
      </GridLayout>
    </div>
  );
}
