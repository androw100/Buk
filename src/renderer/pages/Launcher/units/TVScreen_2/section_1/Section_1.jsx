import React, { useContext, useEffect, useState } from 'react';
import style from './section_1.module.css';
import TvButton from '../../../../../components/TvButton/TvButton';
import { LauncherContext } from '../../../../../context/LauncherContext';
import FlexItem from '../../../../../Layout/item-layout/FlexItem';
import usePowerTime from '../../../../../services/usePowerTime';
import { Clock } from '../../../../../services/Clock';
import useFreeze from '../../../../../services/useFreeze';

export default function Section_1() {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);
  const timePassed = usePowerTime();
  const [scan, setScan] = useState(1);
  const [kpop, setKpop] = useState(false);
  const freeze = useFreeze();

  useEffect(() => {
    if (!launcherSettings?.data?._217) {
      setTimeout(() => {
        setKpop(() => true);
      }, 10000);
    } else {
      setKpop(() => false);
    }
  }, [launcherSettings?.data?._217]);

  useEffect(() => {
    const interval = setInterval(() => {
      setScan((prev) => (prev === 4 ? 1 : prev + 1));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={style.main}>
      <div className={style.section}>
        <table>
          <tr>
            <td colSpan={2}>
              <TvButton height={50} text={`ПОМЕХА\nГЛАВ. ЛУЧ`} />
            </td>
            <td colSpan={2}>
              <TvButton height={50} text={`КОМАНДА\nПОМЕХА`} />
            </td>
          </tr>
          <tr>
            <td colSpan={2}>
              <TvButton height={50} text={`ПОМЕХА\nБОК ЛУЧ`} />
            </td>
            <td colSpan={2}>
              <TvButton height={50} text={`ВК`} />
            </td>
          </tr>
          <tr>
            <td colSpan={2}>
              <TvButton height={50} text={`СПТ`} />
            </td>
            <td colSpan={2}>
              <TvButton
                height={50}
                text={`ВКЛЮЧИ\nКОРР`}
                activeColor="yellow"
                state={kpop && !freeze}
              />
            </td>
          </tr>
          <tr>
            <td>
              <TvButton
                height={50}
                text={`АВТ`}
                state={launcherSettings?.automatic_catch && !freeze}
              />
            </td>
            <td>
              <TvButton
                height={50}
                text={`РУЧН`}
                activeColor="yellow"
                state={!launcherSettings?.automatic_catch && !freeze}
              />
            </td>
            <td>
              <TvButton height={50} text={`РУЧН\nЗАХВ`} />
            </td>
            <td>
              <TvButton height={50} text={`ТРИАН\nЗАХВ`} />
            </td>
          </tr>
          <tr>
            <td colSpan={2}>
              <pre>ЗАТУХАНИЕ</pre>
            </td>
            <td colSpan={2}>
              <TvButton text={'ОТКЛ'} />
            </td>
          </tr>
        </table>
      </div>
      <div className={style.section}>
        <table>
          <tr>
            <td
              colSpan={3}
              style={{
                color: 'white',
              }}
            >
              ЗОНА
            </td>
          </tr>
          <tr>
            <td></td>
            <td rowSpan={2}>
              <TvButton
                activeColor={'#0A74CB'}
                height={'100%'}
                text={3}
                state={launcherSettings?.ЗОНА === 3 && !freeze}
              />
            </td>
            <td></td>
          </tr>
          <tr></tr>
          <tr>
            <td colSpan={3}>
              <TvButton
                activeColor={'#8DD1F0'}
                text={2}
                state={launcherSettings?.ЗОНА === 2 && !freeze}
              />
            </td>
          </tr>
          <tr>
            <td colSpan={3}>
              <TvButton
                text={1}
                activeColor={'yellow'}
                state={launcherSettings?.ЗОНА === 1 && !freeze}
              />
            </td>
          </tr>
        </table>
        <table>
          <tr>
            <td
              colSpan={3}
              style={{
                color: 'white',
              }}
            >
              СТРОКА
            </td>
          </tr>
          <tr>
            <td></td>
            <td>
              <TvButton text={4} state={scan === 4 && !freeze} />
            </td>
          </tr>
          <tr>
            <td></td>
            <td>
              <TvButton text={3} state={scan === 3 && !freeze} />
            </td>
          </tr>
          <tr>
            <td></td>
            <td>
              <TvButton text={2} state={scan === 2 && !freeze} />
            </td>
          </tr>
          <tr>
            <td></td>
            <td>
              <TvButton text={1} state={scan === 1 && !freeze} />
            </td>
          </tr>
        </table>
      </div>
      <div className={style.section}>
        <FlexItem gap={3}>
          <FlexItem dir="row" gap={3}>
            <TvButton
              hidden={Clock.after(3, timePassed)}
              text={'ИСПР РПДУ'}
              state={true && !freeze}
              activeColor={Clock.after(3, timePassed) ? 'lime' : 'red'}
              height={'30px'}
            />
            <TvButton hidden={true} />
          </FlexItem>
          <FlexItem dir="row" gap={3}>
            <TvButton
              text={Clock.after(3, timePassed) ? 'ТЕК\nИСПР' : 'ИСПР РЛА'}
              state={true && !freeze}
              activeColor={Clock.after(3, timePassed) ? 'lime' : 'red'}
              height={'30px'}
            />
            <TvButton text={`ЗАПРЕТ\nПЕРЕХОДА`} height={'30px'} />
          </FlexItem>
        </FlexItem>
      </div>
    </div>
  );
}
