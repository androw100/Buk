import React, { useContext, useEffect } from 'react';
import style from '../section_3.module.css';
import { LauncherContext } from '../../../../../../context/LauncherContext';
import Data_2 from './Data_2';
import { useTargets } from '../../../../../../context/TargetsContext';
import { useBootingStatus } from '../../../../../../services/useBootingStatus';
import usePowerTime from '../../../../../../services/usePowerTime';
import { Clock } from '../../../../../../services/Clock';

export default function Data_1({ setActiveMenu }) {
  const { launcherSettings, setLauncherSettings, keyboard } =
    useContext(LauncherContext);
  const { queue: targets } = useTargets();
  const isBoating = useBootingStatus(launcherSettings, 15000);

  const powerTime = usePowerTime();

  useEffect(() => {
    switch (keyboard) {
      case 1:
        setLauncherSettings((prev) => ({
          ...prev,
          data: {
            ...prev.data,
            _111: !prev.data._111,
          },
        }));
        break;
      case 2:
        setActiveMenu('data_2');
        break;
      case 4:
        if (!(launcherSettings?.mainPower && Clock.after(3, powerTime))) break;

        setLauncherSettings((prev) => ({
          ...prev,
          data: {
            ...prev.data,
            _114: !prev.data._114,
          },
        }));
        break;
      case 5:
        setActiveMenu('data_3');
        break;
      case 6:
        setActiveMenu('data_4');
        break;
      case 8:
        setActiveMenu('data_5');
        break;
      case 9:
        setActiveMenu('data_6');
        break;
    }
  }, [keyboard]);
  return (
    <div className={style.data}>
      <table>
        <tr>
          <td>
            <pre>1</pre>
          </td>
          <td>
            <pre>{`СОВМ ТРЕН`}</pre>
          </td>
          <td>
            <pre>{launcherSettings?.data?._111 ? 'ВКЛ' : 'ОТКЛ'}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>4</pre>
          </td>
          <td>
            <pre>{`TPACCbI`}</pre>
          </td>
          <td>
            <pre>{launcherSettings?.data?._114 ? 'ВКЛ' : 'ОТКЛ'}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>7</pre>
          </td>
          <td>
            <pre>{``}</pre>
          </td>
          <td>
            <pre>{``}</pre>
          </td>
        </tr>
      </table>
      <table>
        <tr>
          <td>
            <pre>2</pre>
          </td>
          <td colSpan={2}>
            <pre>{`АВТ\nТРЕН`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>5</pre>
          </td>
          <td colSpan={2}>
            <pre>{`КОНТР\nУКРОП`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>8</pre>
          </td>
          <td colSpan={2}>
            <pre>{`СПРАВКА\АФК`}</pre>
          </td>
        </tr>
      </table>
      <table>
        <tr>
          <td>
            <pre>3</pre>
          </td>
          <td colSpan={2}>
            <pre>{``}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>6</pre>
          </td>
          <td colSpan={2}>
            <pre>{`КОНТР\nПЧ`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>9</pre>
          </td>
          <td colSpan={2}>
            <pre>{`ТЕСТЫ\nАРМ`}</pre>
          </td>
        </tr>
      </table>
    </div>
  );
}
