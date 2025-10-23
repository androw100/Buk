import React, { useContext, useEffect, useState } from 'react';
import style from './section_3.module.css';
import SquareWave from '../../../../../components/SquareWave/SquareWave';
import Signal from '../../../../../components/Signal/Signal';
import TvButton from '../../../../../components/TvButton/TvButton';
import Bettary from '../../../../../components/Bettary/Bettary';
import Data_1 from './Data/Data_1';
import Data_2 from './Data/Data_2';
import Data_3 from './Data/Data_3';
import Data_5 from './Data/Data_5';
import Data_8 from './Data/Data_8';
import Data_9 from './Data/Data_9';
import Data_10 from './Data/Data_10';
import Data_11 from './Data/Data_11';
import Data_12 from './Data/Data_12';
import Data_13 from './Data/Data_13';
import Data_14 from './Data/Data_14';
import { LauncherContext } from '../../../../../context/LauncherContext';
import Data_4 from './Data/Data_4';
import Data_7 from './Data/Data_7';
import FrequencySignal from '../../../../../components/Signal/FrequencySignal';
import Data_6 from './Data/Data_6';
import { DuConvert } from '../../../../../utils/DuConverter';
import { StickSwitchState } from '../../../../../components/StickSwitch/StickSwitch';
import { formatTime } from '../../../../../utils/formateTime';
import useFreeze from '../../../../../services/useFreeze';

const ЗОНАVariants = {
  1: 4.5,
  2: 10.5,
  3: 33.25,
};

export default function Section_3() {
  const { launcherSettings, setLauncherSettings, keyboard2, setKeyboard2 } =
    useContext(LauncherContext);
  const [time, setTime] = useState();

  const [stack, setStack] = useState(['data_1']); // Initialize the stack with 'data_1'.
  const freeze = useFreeze();

  // Helper to get the active menu (top of the stack).
  const activeMenu = stack[stack.length - 1];

  const [powerTime, setPowerTime] = useState(0); // State to hold the power time.

  useEffect(() => {
    const interval = setInterval(() => {
      const powerTime = launcherSettings?.powerTime;
      const powerInterval = Date.now() - powerTime;

      setPowerTime(powerInterval);
    }, 1000);

    return () => clearInterval(interval);
  }, [launcherSettings?.powerTime]);

  const [target1, setTarget1] = useState(false);
  const [target2, setTarget2] = useState(false);
  const [target3, setTarget3] = useState(false);
  const [target4, setTarget4] = useState(false);

  useEffect(() => {
    let intervalId = setInterval(() => {
      setTime(new Date().toLocaleString());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (keyboard2 === 'ОТМ' && stack.length > 1) {
      setStack(stack.slice(0, -1)); // Remove the last item from the stack.
    } else if (keyboard2 === 'СБРОС') {
      setStack(['data_1']); // Reset the stack.
    }
    setKeyboard2(null); // Reset the keyboard value.
  }, [keyboard2]);

  const pushToStack = (menu) => {
    setStack([...stack, menu]); // Add a new item to the stack.
  };

  useEffect(() => {
    if (launcherSettings?.targets) {
      setTarget1(launcherSettings?.targets?.find((t) => t.id === 1 && t.show));
      setTarget2(launcherSettings?.targets?.find((t) => t.id === 2 && t.show));
      setTarget3(launcherSettings?.targets?.find((t) => t.id === 3 && t.show));
      setTarget4(launcherSettings?.targets?.find((t) => t.id === 4 && t.show));
    }
  }, [launcherSettings?.targets]);

  return (
    <div className={style.main}>
      <div className={style.row}>
        <p
          style={{
            color: 'white',
          }}
        >
          СОПР.ЦЕЛЬ:
        </p>
        <div className={style.items}>
          <TvButton text={'Ц1'} height="20px" />
          <TvButton text={'Ц2'} height="20px" />
          <TvButton text={'Ц3'} height="20px" />
          <TvButton text={'Ц4'} height="20px" />
        </div>
      </div>
      <SquareWave
        signal={<FrequencySignal height={60} width={230} freeze={freeze} />}
        height={80}
        width={230}
        value={10}
        range={1}
        gap={0.5}
      />
      <SquareWave
        signal={<FrequencySignal height={60} width={230} freeze={freeze} />}
        height={80}
        width={230}
        range={50}
        gap={10}
        value={50}
      />
      <table>
        <tr>
          <td>РЕЖИМ:</td>
          <td>
            <TvButton text={'КНИ'} height={'30px'} width={'50px'} />
          </td>
          <td>
            <TvButton
              text={`ИМП ${launcherSettings?.scanAreaDistance}`}
              height={'30px'}
              width={'50px'}
            />
          </td>
          <td>
            <TvButton text={'СБЩ'} height={'30px'} width={'50px'} />
          </td>
        </tr>
        <tr>
          <td>РЕЖИМ:</td>

          <td>
            <TvButton
              text={`${(DuConvert.toDu(launcherSettings.north) + 360) % 360}`}
              height={'30px'}
              width={'100%'}
              color={'lime'}
            />
          </td>
          <td>УГОЛ МЕСТА:</td>
          <td>
            <TvButton
              text={`${ЗОНАVariants[launcherSettings?.ЗОНА]}`}
              height={'30px'}
              width={'50px'}
            />
          </td>
        </tr>
      </table>
      <table>
        <caption>ЗАХВАТ ЦЕЛЕЙ</caption>
        <tr>
          <td>
            <TvButton
              className={target1 ? style.blink : ''}
              text={'1'}
              width={'100%'}
              height="20px"
              blink={target1}
              state={target1 && !freeze}
            />
          </td>
          <td>
            <TvButton
              className={target2 ? style.blink : ''}
              text={'2'}
              width={'100%'}
              height="20px"
              blink={target2}
              state={target2 && !freeze}
            />
          </td>
          <td>
            <TvButton
              className={target3 ? style.blink : ''}
              text={'3'}
              width={'100%'}
              height="20px"
              blink={target3}
              state={target3 && !freeze}
            />
          </td>
          <td>
            <TvButton
              className={target4 ? style.blink : ''}
              text={'4'}
              width={'100%'}
              height="20px"
              blink={target4}
              state={target4 && !freeze}
            />
          </td>
        </tr>
      </table>
      <div
        className={style.items}
        style={{
          width: '100%',
          height: '30px',
          justifyContent: 'flex-end',
        }}
      >
        <div
          className={style.row}
          style={{
            gap: 5,
            width: '60%',
          }}
        >
          <TvButton
            text={'ГОТ. ИЗЛ.'}
            height="30px"
            state={
              powerTime > (60 * 3 * 1000) / launcherSettings.timeSpeed &&
              !freeze
            }
          />
          <TvButton
            text={'ИЗЛ.'}
            height="30px"
            state={
              powerTime > (60 * 3 * 1000) / launcherSettings.timeSpeed &&
              !freeze
            }
          />
          <TvButton
            text={launcherSettings?.data?._216 ? 'ЭКВ' : 'АНТ'}
            height="30px"
            activeColor={launcherSettings?.data?._216 ? 'red' : 'lime'}
            state={true && !freeze}
          />
        </div>
      </div>
      <div className={style.row}>
        <div className={style.col}>
          <table
            style={{
              gap: 10,
            }}
          >
            <tr>
              <td>ПРОГ.О:</td>
              <td>
                <TvButton text={4} height="20px" color="lime" />
              </td>
            </tr>
            <tr>
              <td>ЛИТ.О:</td>
              <td>
                <TvButton text={1} height="20px" color="lime" />
              </td>
            </tr>
          </table>
        </div>
        <div className={style.col}>
          <Bettary
            width="120px"
            title={'МОЩН.О'}
            charge={
              launcherSettings?.radiation === StickSwitchState.UP && !freeze
                ? 70
                : 0
            }
          />
        </div>
      </div>
      <div className={style.row}>
        <div className={style.col}>
          <table
            style={{
              gap: 10,
            }}
          >
            <tr>
              <td>БАР.П:</td>
              <td>
                <TvButton text={1} height="20px" color="lime" />
              </td>
            </tr>
            <tr>
              <td>ЛИТ.П:</td>
              <td>
                <TvButton text={4} height="20px" color="lime" />
              </td>
            </tr>
          </table>
        </div>
        <div className={style.col}>
          <Bettary width="120px" title={'МОЩН.П'} charge={0} />
        </div>
      </div>
      <div className={style.menus}>
        <div
          className={style.time}
          style={{
            width: '70%',
          }}
        >
          {formatTime(powerTime, launcherSettings?.timeSpeed)}
        </div>
        <div className={style.title}>APM-I</div>
        <div
          style={{
            width: '100%',
            height: '70px',
          }}
        >
          {(activeMenu === 'data_1' && (
            <Data_1 setActiveMenu={(menu) => pushToStack(menu)} />
          )) ||
            (activeMenu === 'data_2' && (
              <Data_2 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_3' && (
              <Data_3 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_4' && (
              <Data_4 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_5' && (
              <Data_5 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_6' && (
              <Data_6 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_7' && (
              <Data_7 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_8' && (
              <Data_8 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_9' && (
              <Data_9 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_10' && (
              <Data_10 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_11' && (
              <Data_11 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_12' && (
              <Data_12 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_13' && (
              <Data_13 setActiveMenu={(menu) => pushToStack(menu)} />
            )) ||
            (activeMenu === 'data_14' && (
              <Data_14 setActiveMenu={(menu) => pushToStack(menu)} />
            ))}
        </div>
      </div>
    </div>
  );
}
