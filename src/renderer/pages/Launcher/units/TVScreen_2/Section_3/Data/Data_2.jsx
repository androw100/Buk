import React, { useContext, useEffect } from 'react';
import style from '../section_3.module.css';
import { LauncherContext } from '../../../../../../context/LauncherContext';

export default function Data_2({ setActiveMenu }) {
  const { launcherSettings, setLauncherSettings, keyboard2 } =
    useContext(LauncherContext);

  useEffect(() => {
    switch (keyboard2) {
      case 1:
        setLauncherSettings((prev) => ({
          ...prev,
          data: {
            ...prev.data,
            _2821: !prev.data._2821,
          },
        }));
        break;
      case 2:
        setLauncherSettings((prev) => ({
          ...prev,
          data: {
            ...prev.data,
            _2822: !prev.data._2822,
          },
        }));
        break;
      case 4:
        setLauncherSettings((prev) => ({
          ...prev,
          data: {
            ...prev.data,
            _2824: Date.now(),
          },
        }));
        break;
      case 5:
        setActiveMenu('data_5');
        break;
    }
  }, [keyboard2]);

  return (
    <div className={style.data}>
      <table>
        <tr>
          <td>
            <pre>1</pre>
          </td>
          <td>
            <pre>{`ОБЗОР 1к`}</pre>
          </td>
          <td>
            <pre>{launcherSettings?.data?._2821 ? 'ВКЛ' : 'ОТКЛ'}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>4</pre>
          </td>
          <td colSpan={2}>
            <pre>{`откл СВЧ`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>7</pre>
          </td>
          <td colSpan={2}>
            <pre>{``}</pre>
          </td>
        </tr>
      </table>
      <table>
        <tr>
          <td>
            <pre>2</pre>
          </td>
          <td>
            <pre>{`ОБЗОР 2к`}</pre>
          </td>
          <td>
            <pre>{launcherSettings?.data?._2822 ? 'ВКЛ' : 'ОТКЛ'}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>5</pre>
          </td>
          <td colSpan={2}>
            <pre>{`ЗАПИР ПОД`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>8</pre>
          </td>
          <td colSpan={2}>
            <pre>{``}</pre>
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
            <pre>{``}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>9</pre>
          </td>
          <td colSpan={2}>
            <pre>{``}</pre>
          </td>
        </tr>
      </table>
    </div>
  );
}
