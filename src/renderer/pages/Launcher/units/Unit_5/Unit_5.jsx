import React, { useContext } from 'react';
import unit5Blank from '../../../../../../assets/resources/OTKP.png';
import style from './unit_5.module.css';
import PushButton from '../../../../components/PushButton/PushButton';
import ReactangleLed from '../../../../components/ReactangleLed/ReactangleLed';
import StickSwitch from '../../../../components/StickSwitch/StickSwitch';
import { LauncherContext } from '../../../../context/LauncherContext';
import { SettingsContext } from '../../../../context/SettingsContext';
import { SwitchStates } from '../../../../components/StickSwitch/Shape/Shape';
import GridItem from '../../../../Layout/item-layout/GridItem';
import { useBootingStatus } from '../../../../services/useBootingStatus';

export default function Unit_5() {
  const { setKeyboard, launcherSettings, setLauncherSettings } =
    useContext(LauncherContext);
  const isBoating = useBootingStatus(launcherSettings, 15000);

  return (
    <div
      className={style.main}
      style={{
        backgroundImage: `url(${unit5Blank})`,
      }}
    >
      <div className={style.items}>
        <ReactangleLed
          width={50}
          height={50}
          background={'red'}
          text={'I'}
          textColor="white"
        />
        <ReactangleLed
          width={50}
          height={50}
          background={'red'}
          text={'II'}
          textColor="white"
        />
        <ReactangleLed
          width={50}
          height={50}
          background={'red'}
          text={'III'}
          textColor="white"
        />
        <ReactangleLed
          width={50}
          height={50}
          background={'red'}
          text={'IV'}
          textColor="white"
        />
      </div>

      <div className={style.items}>
        <GridItem>
          <pre
            style={{ 'grid-area': 'top-center', fontSize: 11 }}
          >{`РПН/СОУ\nВКЛ`}</pre>

          <StickSwitch
            style={{
              'grid-area': 'middle-center',
            }}
            state={launcherSettings?.givingPower?.switch3?.value}
            hasMiddleState={false}
            onClick={(state) => {
              setLauncherSettings((prev) => ({
                ...prev,
                givingPower: {
                  ...prev.givingPower,
                  switch3: {
                    ...prev.givingPower.switch3,
                    value: state,
                  },
                },
              }));
            }}
          />
        </GridItem>
      </div>

      <div className={style.items}>
        <ReactangleLed
          width={50}
          height={50}
          background={'red'}
          text={'П'}
          textColor="white"
        />
      </div>

      <div className={style.items}>
        <ReactangleLed
          width={50}
          height={50}
          background={'yellow'}
          text={`КОНТР\nИЗД`}
          textColor="black"
        />
        <ReactangleLed
          width={50}
          height={50}
          background={'green'}
          text={`РЕЖИМ\nПУ`}
          textColor="white"
        />
        <ReactangleLed
          width={50}
          height={50}
          background={'green'}
          text={`ЦУ\nПРИНИМ`}
          textColor="white"
        />
      </div>

      <div className={style.items}>
        <ReactangleLed
          width={50}
          height={50}
          background={'red'}
          text={`П`}
          textColor="white"
        />
      </div>

      <div className={style.items}>
        <div className={style.row}>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="1"
              disabled={isBoating}
              onClick={() => setKeyboard(1)}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="2"
              disabled={isBoating}
              onClick={() => setKeyboard(2)}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="3"
              disabled={isBoating}
              onClick={() => setKeyboard(3)}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="СБРОС"
              disabled={isBoating}
              onClick={() => setKeyboard('СБРОС')}
            />
          </div>
        </div>
        <div className={style.row}>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="4"
              disabled={isBoating}
              onClick={() => setKeyboard(4)}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="5"
              disabled={isBoating}
              onClick={() => setKeyboard(5)}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="6"
              disabled={isBoating}
              onClick={() => setKeyboard(6)}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="ПСБР"
              disabled={isBoating}
              onClick={() => setKeyboard('ПСБР')}
            />
          </div>
        </div>
        <div className={style.row}>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="7"
              disabled={isBoating}
              onClick={() => setKeyboard(7)}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="8"
              disabled={isBoating}
              onClick={() => setKeyboard(8)}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="9"
              disabled={isBoating}
              onClick={() => setKeyboard(9)}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="ОТМ"
              disabled={isBoating}
              onClick={() => setKeyboard('ОТМ')}
            />
          </div>
        </div>
        <div className={style.row}>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="*"
              disabled={isBoating}
              onClick={() => setKeyboard('*')}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="0"
              disabled={isBoating}
              onClick={() => setKeyboard(0)}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="#"
              disabled={isBoating}
              onClick={() => setKeyboard('#')}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText="ВВОД"
              disabled={isBoating}
              onClick={() => setKeyboard('ВВОД')}
            />
          </div>
        </div>
      </div>

      <div className={style.items}>
        <div className={style.row}>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`УПР\nСКП`}
              disabled={isBoating}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`ЗОНА\nО`}
              disabled={isBoating}
              onClick={() =>
                setLauncherSettings((prev) => ({
                  ...prev,
                  ЗОНА: (prev.ЗОНА % 3) + 1,
                }))
              }
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`БАР\nУСТ`}
              disabled={isBoating}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`ЛИТЕР\nУСТ`}
              disabled={isBoating}
            />
          </div>
        </div>

        <div className={style.row}>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`РАСП\nВКЛ`}
              disabled={isBoating}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`АЦ`}
              disabled={isBoating}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`ВИНТ`}
              disabled={isBoating}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`БЦ`}
              disabled={isBoating}
            />
          </div>
        </div>

        <div className={style.row}>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`ИСП\nИЗД`}
              disabled={isBoating}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`Кон тр\nПЗУ 1`}
              disabled={isBoating}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`Кон тр\nПЗУ 2`}
              disabled={isBoating}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`НВЦ\nНЗЦ`}
              disabled={isBoating}
            />
          </div>
        </div>

        <div className={style.row}>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`ПУСК\nДФК`}
              disabled={isBoating}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`ВЫСЬ`}
              disabled={isBoating}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`СТР\nСЛЕД`}
              disabled={isBoating}
            />
          </div>
          <div className={style.col}>
            <PushButton
              size={35}
              background="#808080"
              insideText={`ТРАНС`}
              disabled={isBoating}
            />
          </div>
        </div>

        <div className={style.row}>
          <div
            className={style.col}
            style={{
              width: 'calc(100% / 4)px',
            }}
          >
            <div className={style.row}>
              <PushButton
                size={35}
                background="#808080"
                insideText={`Ц1`}
                disabled={isBoating}
              />
            </div>
            <div className={style.row}>
              <PushButton
                size={35}
                background="#808080"
                insideText={`Ц2`}
                disabled={isBoating}
              />
            </div>
            <div className={style.row}>
              <PushButton
                size={35}
                background="#808080"
                insideText={`Ц3`}
                disabled={isBoating}
              />
            </div>
            <div className={style.row}>
              <PushButton
                size={35}
                background="#808080"
                insideText={`Ц4`}
                disabled={isBoating}
              />
            </div>
          </div>

          <div
            className={style.col}
            style={{
              width: 'calc(100% / 2)px',
              border: 'none',
            }}
          >
            <div className={style.col}>
              <div className={style.row}>
                <div
                  className={style.col}
                  style={{
                    border: 'none',
                  }}
                >
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`ЗАД 1\nВЫП`}
                    disabled={isBoating}
                  />
                </div>
                <div
                  className={style.col}
                  style={{
                    border: 'none',
                  }}
                >
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`ЗАД 2\nВЫП`}
                    disabled={isBoating}
                  />
                </div>
              </div>
              <div className={style.row}>
                <div
                  className={style.col}
                  style={{
                    border: 'none',
                  }}
                >
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`ЗАД 2\nВЫП`}
                    disabled={isBoating}
                  />
                </div>
                <div
                  className={style.col}
                  style={{
                    border: 'none',
                  }}
                >
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`ЗАД 4\nВЫП`}
                    disabled={isBoating}
                  />
                </div>
              </div>
            </div>

            <div className={style.col}>
              <div className={style.row}>
                <div
                  className={style.col}
                  style={{
                    border: 'none',
                  }}
                >
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`Ц\nПЗУ1\nСОУ`}
                    disabled={isBoating}
                  />
                </div>
                <div
                  className={style.col}
                  style={{
                    border: 'none',
                  }}
                >
                  <PushButton
                    size={35}
                    background="#808080"
                    insideText={`Ц\nПЗУ2\nПЗУ`}
                    disabled={isBoating}
                  />
                </div>
              </div>
              <div className={style.row}>
                <div
                  className={style.col}
                  style={{
                    border: 'none',
                  }}
                >
                  <PushButton
                    size={35}
                    background="#808080"
                    disabled={isBoating}
                    insideText={
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="24px"
                        viewBox="0 -960 960 960"
                        width="24px"
                        fill="#e8eaed"
                      >
                        <path d="M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z" />
                      </svg>
                    }
                  />
                </div>
                <div
                  className={style.col}
                  style={{
                    border: 'none',
                  }}
                >
                  <PushButton
                    size={35}
                    background="#808080"
                    disabled={isBoating}
                    insideText={
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="24px"
                        viewBox="0 -960 960 960"
                        width="24px"
                        fill="#e8eaed"
                      >
                        <path d="M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z" />
                      </svg>
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            className={style.col}
            style={{
              width: 'calc(100% / 4)px',
            }}
          >
            <div className={style.row}>
              <PushButton
                size={35}
                background="#808080"
                insideText={`ИСП\nИЗД`}
                disabled={isBoating}
              />
            </div>
            <div className={style.row}>
              <PushButton
                size={35}
                background="#808080"
                insideText={`ИСП\nИЗД`}
                disabled={isBoating}
              />
            </div>
            <div className={style.row}>
              <PushButton
                size={35}
                background="#808080"
                insideText={`ИСП\nИЗД`}
                disabled={isBoating}
              />
            </div>
            <div className={style.row}>
              <PushButton
                size={35}
                background="#808080"
                insideText={`ИСП\nИЗД`}
                disabled={isBoating}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
