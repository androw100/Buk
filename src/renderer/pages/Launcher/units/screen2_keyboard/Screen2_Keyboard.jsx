import React, { useContext } from 'react';
import style from './unit_13.module.css';
import ReactangleLed from '../../../../components/ReactangleLed/ReactangleLed';
import StickSwitch from '../../../../components/StickSwitch/StickSwitch';
import PushButton from '../../../../components/PushButton/PushButton';
import Hand from '../../../../components/hand/Hand';
import { LauncherContext } from '../../../../context/LauncherContext';
import FlexItem from '../../../../Layout/item-layout/FlexItem';
import Bulb from '../../../../components/bulb/Bulb';
import { useTargets } from '../../../../context/TargetsContext';
import { Target } from '../../../../utils/Target';
import { useRocketLaunchers } from '../../../../context/RocketLauncher';
import Launcher from '../../Launcher';
import { RocketLauncher } from '../../../../utils/RocketLauncher';

export default function Screen2_Keyboard() {
  const { launcherSettings, setLauncherSettings, setKeyboard2 } =
    useContext(LauncherContext);

  const { queue: targets, edit: editTarget } = useTargets();
  const { queue: launchers, disconnectLauncher } = useRocketLaunchers();

  return (
    <div className={style.main}>
      <div className={style.items}>
        <div className={style.row}>
          <div className={style.col}>
            <ReactangleLed width={50} height={50} />
            <p>СТИРАНИЕ</p>
          </div>
          <StickSwitch topText="Дистн" bottomText="Местн" />
        </div>
        <div className={style.row}>
          <StickSwitch topText="Блокир" bottomText="Выкл." />
        </div>
      </div>
      <div className={style.items}>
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
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={``}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`ПОМ`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`ВК`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`СПТ`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`РУЧН\nЗАХЕВ`}
                    />
                  </th>
                </tr>
                <tr>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`АВТ`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`КД`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`КОД\nСО`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={``}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`КНИ`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`ИМП`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`СБЩ`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`ДИСТ`}
                      onClick={() => {
                        let awaytTargets = targets.filter(
                          (t) => t.Д > 50 && t.scanned,
                        );

                        awaytTargets.map((t) => {
                          disconnectLauncher(t.launcher);
                        });

                        setLauncherSettings((prev) => ({
                          ...prev,
                          scanAreaDistance:
                            prev?.scanAreaDistance === 100 ? 50 : 100,
                        }));
                      }}
                    />
                  </th>
                </tr>
                <tr>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`КД+КП`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`КП`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`АНТ\nЗКВ`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={``}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`ЛИТ`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={``}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={``}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`АВТ\nРУЧН`}
                      onClick={() =>
                        setLauncherSettings((prev) => ({
                          ...prev,
                          automatic_catch: !prev?.automatic_catch,
                        }))
                      }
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
                      insideText={`ЗАТУХ`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`ЗАТУХ\nОТКЛ`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`СБРОС\nЗАХВ`}
                    />
                  </th>
                  <th>
                    <PushButton
                      size={35}
                      background="#808080"
                      insideText={`P31`}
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
                <tbody>
                  <tr>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`1`}
                        onClick={() => setKeyboard2(1)}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`2`}
                        onClick={() => setKeyboard2(2)}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`3`}
                        onClick={() => setKeyboard2(3)}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`СБРОС`}
                        onClick={() => setKeyboard2('СБРОС')}
                      />
                    </th>
                  </tr>
                  <tr>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`4`}
                        onClick={() => setKeyboard2(4)}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`5`}
                        onClick={() => setKeyboard2(5)}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`6`}
                        onClick={() => setKeyboard2(6)}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`ПСБР`}
                        onClick={() => setKeyboard2('ПСБР')}
                      />
                    </th>
                  </tr>
                  <tr>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`7`}
                        onClick={() => setKeyboard2(7)}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`8`}
                        onClick={() => setKeyboard2(8)}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`9`}
                        onClick={() => setKeyboard2(9)}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`ОТМ`}
                        onClick={() => setKeyboard2('ОТМ')}
                      />
                    </th>
                  </tr>
                  <tr>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`-`}
                        onClick={() => setKeyboard2('-')}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`0`}
                        onClick={() => setKeyboard2(0)}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`,`}
                        onClick={() => setKeyboard2(',')}
                      />
                    </th>
                    <th>
                      <PushButton
                        size={35}
                        background="#808080"
                        insideText={`ВВОД`}
                        onClick={() => setKeyboard2('ВВОД')}
                      />
                    </th>
                  </tr>
                </tbody>
              </table>
            </FlexItem>
          </div>
        </div>
      </div>
      <div className={style.items}>
        <FlexItem
          dir="row"
          style={{
            height: '100%',
            gap: 20,
          }}
        >
          <Hand
            mouseMove={(dx, dy) => {
              setLauncherSettings((prev) => ({
                ...prev,
                mark_coordinates: {
                  ...prev?.mark_coordinates,
                  distance:
                    prev?.mark_coordinates.distance - 0.5 * Math.sign(dy),
                  direction:
                    prev?.mark_coordinates.direction - 0.5 * Math.sign(dx),
                },
              }));
            }}
          />
          <StickSwitch
            hasMiddleState={false}
            state={launcherSettings?.radiation}
            onClick={(state) => {
              setLauncherSettings((prev) => ({
                ...prev,
                radiation: state,
              }));
            }}
          />
        </FlexItem>
      </div>
    </div>
  );
}
