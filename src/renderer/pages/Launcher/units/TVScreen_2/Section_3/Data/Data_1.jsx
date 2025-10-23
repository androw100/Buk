import React, { useContext, useEffect } from 'react';
import style from '../section_3.module.css';
import { LauncherContext } from '../../../../../../context/LauncherContext';

export default function Data_1({ setActiveMenu }) {
  const { launcherSettings, setLauncherSettings, keyboard2 } =
    useContext(LauncherContext);

  useEffect(() => {
    switch (keyboard2) {
      case 1:
        setLauncherSettings((prev) => ({
          ...prev,
          data: {
            ...prev.data,
            _217: !prev?.data?._217,
          },
        }));
        break;
      case 6:
        setLauncherSettings((prev) => ({
          ...prev,
          data: {
            ...prev.data,
            _216: !prev?.data?._216,
          },
        }));
        break;
      case 8:
        setActiveMenu('data_3');
        break;
      case 9:
        setActiveMenu('data_4');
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
          <td colSpan={2}>
            <pre>{`СТРОКА 1`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>4</pre>
          </td>
          <td colSpan={2}>
            <pre>{`СТРОКА 4`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>7</pre>
          </td>
          <td colSpan={2}>
            <pre>{`КОРР. ИКВ`}</pre>
          </td>
        </tr>
      </table>
      <table>
        <tr>
          <td>
            <pre>2</pre>
          </td>
          <td colSpan={2}>
            <pre>{`СТРОКА 2`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>5</pre>
          </td>
          <td colSpan={2}>
            <pre>{`СБРОС СТРОК`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>8</pre>
          </td>
          <td colSpan={2}>
            <pre>{`ОБЗОР`}</pre>
          </td>
        </tr>
      </table>
      <table>
        <tr>
          <td>
            <pre>3</pre>
          </td>
          <td colSpan={2}>
            <pre>{`СТРОКА 3`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>6</pre>
          </td>
          <td>
            <pre>{`ЭКВ`}</pre>
          </td>
          <td>
            <pre>{launcherSettings.data._216 ? `ВКЛ` : `ОТКЛ`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>9</pre>
          </td>
          <td colSpan={2}>
            <pre>{`тесты АРМ`}</pre>
          </td>
        </tr>
      </table>
    </div>
  );
}
