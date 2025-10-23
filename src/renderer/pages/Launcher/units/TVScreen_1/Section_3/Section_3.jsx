import React, { useContext, useEffect, useState } from 'react';
import styles from './section_3.module.css';
import TvButton from '../../../../../components/TvButton/TvButton';
import Data_1 from './Data/Data_1';
import Data_2 from './Data/Data_2';
import Data_3 from './Data/Data_3';
import Data_4 from './Data/Data_4';
import Data_5 from './Data/Data_5';
import Data_6 from './Data/Data_6';
import Data_7 from './Data/Data_7';
import { LauncherContext } from '../../../../../context/LauncherContext';
import { formatTime } from '../../../../../utils/formateTime';
import GridLayout from '../../../../../Layout/item-layout/GridLayout';
import GridArea from '../../../../../Layout/item-layout/GridArea';
import FlexLayout from '../../../../../Layout/item-layout/FlexLayout';
import FlexItem from '../../../../../Layout/item-layout/FlexItem';

export default function Section_3() {
  const currentDate = new Date().toLocaleString(); // Get the current date and time in a localized format
  const { launcherSettings, keyboard, setKeyboard } =
    useContext(LauncherContext);
  const [stack, setStack] = useState(['data_1']); // Initialize the stack with 'data_1'.

  const [powerTime, setPowerTime] = useState(0); // State to hold the power time.

  useEffect(() => {
    const interval = setInterval(() => {
      const powerTime = launcherSettings?.powerTime;
      const powerInterval = Date.now() - powerTime;

      setPowerTime(powerInterval);
    }, 1000);

    return () => clearInterval(interval);
  }, [launcherSettings?.powerTime]);

  // Helper to get the active menu (top of the stack).
  const activeMenu = stack[stack.length - 1];

  useEffect(() => {
    if (keyboard === 'ОТМ' && stack.length > 1) {
      setStack(stack.slice(0, -1)); // Remove the last item from the stack.
    } else if (keyboard === 'СБРОС') {
      setStack(['data_1']); // Reset the stack.
    }
    setKeyboard(null); // Reset the keyboard value.
  }, [keyboard]);

  const pushToStack = (menu) => {
    setStack([...stack, menu]); // Add a new item to the stack.
  };

  return (
    <div className={styles.main}>
      <div className={styles.buttons}>
        <FlexLayout dir="column" className={styles.container}>
          <FlexItem dir={'row'} className={styles.stretch}>
            <TvButton
              normalColor={'transparent'}
              color={'cyan'}
              text="КОД ГО:"
            />
            <TvButton text="КЛ" />
          </FlexItem>
          <FlexItem dir={'row'} className={styles.stretch}>
            <TvButton
              normalColor={'transparent'}
              color={'cyan'}
              text="КОД ОО:"
            />
            <TvButton text={'ОТКЛ'} />
          </FlexItem>
          <FlexItem dir={'row'} className={styles.stretch}>
            <TvButton text="РЕЖ. 1" />
            <TvButton state={true} text={'РЕЖ. И'} />
          </FlexItem>
          <FlexItem dir={'row'} className={styles.stretch}>
            <TvButton state={true} text="ДИСТ" />
            <TvButton text={'МЕСТ'} />
          </FlexItem>
          <FlexItem dir={'row'} className={styles.stretch}>
            <TvButton text="ГОТ" />
            <TvButton text={'ИСЛРАВН.'} />
          </FlexItem>
          <FlexItem dir={'row'} className={styles.stretch}>
            <TvButton state={true} />
            <TvButton text="ЗАПРОС" />
          </FlexItem>
          <FlexItem dir={'row'} className={styles.stretch}>
            <TvButton text="КД" />
            <TvButton text="КЛ" />
          </FlexItem>
        </FlexLayout>
      </div>
      <div className={styles.row}>
        <pre>{formatTime(powerTime, launcherSettings.timeSpeed)}</pre>
      </div>
      <div className={styles.row}>
        <pre>APM-K</pre>
      </div>
      <div
        className={styles.row}
        style={{
          height: '100%',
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
          ))}
      </div>
    </div>
  );
}
