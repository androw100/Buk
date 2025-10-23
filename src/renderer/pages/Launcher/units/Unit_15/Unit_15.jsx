import React, { useContext } from 'react';
import style from './unit_15.module.css';

import PushButton from '../../../../components/PushButton/PushButton';
import FlexItem from '../../../../Layout/item-layout/FlexItem';
import Bulb from '../../../../components/bulb/Bulb';
import { LauncherContext } from '../../../../context/LauncherContext';
import { useTargets } from '../../../../context/TargetsContext';
import { useRocketLaunchers } from '../../../../context/RocketLauncher';

export default function Unit_15() {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);
  const { queue: targets, removeTarget } = useTargets();
  const { queue: launchers, disconnectLauncher } = useRocketLaunchers();

  return (
    <div className={style.main}>
      <div className={style.container}>
        <div className={style.row}></div>
        <div
          className={style.row}
          style={{
            display: 'flex',
            alignItems: 'start',
          }}
        >
          <FlexItem>
            <table>
              <tr>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`ЗАПР`}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`P1+P2`}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`РЕЖ\nИ`}
                  />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`Ц1`}
                    onClick={() => {
                      setLauncherSettings((prev) => ({
                        ...prev,
                        selected_launcher: 1,
                      }));
                    }}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`Ц2`}
                    onClick={() => {
                      setLauncherSettings((prev) => ({
                        ...prev,
                        selected_launcher: 2,
                      }));
                    }}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`Ц3`}
                    onClick={() => {
                      setLauncherSettings((prev) => ({
                        ...prev,
                        selected_launcher: 3,
                      }));
                    }}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`Ц4`}
                    onClick={() => {
                      setLauncherSettings((prev) => ({
                        ...prev,
                        selected_launcher: 4,
                      }));
                    }}
                  />
                </th>
              </tr>
              <tr>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
              </tr>
              <tr>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`СБРОС\nЦ1`}
                    onClick={() => {
                      disconnectLauncher(1);
                    }}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`СБРОС\nЦ2`}
                    onClick={() => {
                      disconnectLauncher(2);
                    }}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`СБРОС\nЦ3`}
                    onClick={() => {
                      disconnectLauncher(3);
                    }}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`СБРОС\nЦ4`}
                    onClick={() => {
                      disconnectLauncher(4);
                    }}
                  />
                </th>
              </tr>
              <tr>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`P1`}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`P2`}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`P3`}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`P4`}
                  />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`ИНЕРЦ`}
                  />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={``} />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`P32`}
                  />
                </th>
              </tr>
            </table>
          </FlexItem>

          <FlexItem>
            <Bulb state={launcherSettings?.mainPower} />
          </FlexItem>

          <FlexItem>
            <table>
              <tr>
                <th>
                  <PushButton size={35} background="#808080" insideText={`1`} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={`2`} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={`3`} />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`СБРОС`}
                  />
                </th>
              </tr>
              <tr>
                <th>
                  <PushButton size={35} background="#808080" insideText={`4`} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={`5`} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={`6`} />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`ПСБР`}
                  />
                </th>
              </tr>
              <tr>
                <th>
                  <PushButton size={35} background="#808080" insideText={`7`} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={`8`} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={`9`} />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`ОТМ`}
                  />
                </th>
              </tr>
              <tr>
                <th>
                  <PushButton size={35} background="#808080" insideText={`-`} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={`0`} />
                </th>
                <th>
                  <PushButton size={35} background="#808080" insideText={`,`} />
                </th>
                <th>
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`ВВОД`}
                  />
                </th>
              </tr>
            </table>
          </FlexItem>
        </div>
      </div>
    </div>
  );
}
