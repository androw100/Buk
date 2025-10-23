import React, { useContext, useEffect } from 'react';
import style from '../section_3.module.css';
import { LauncherContext } from '../../../../../../context/LauncherContext';

export default function Data_3({ setActiveMenu }) {
  const { keyboard2 } = useContext(LauncherContext);

  useEffect(() => {
    switch (keyboard2) {
      case 1:
        setActiveMenu('data_6');
        break;
      case 2:
        setActiveMenu('data_2');
        break;
      case 5:
        setActiveMenu('data_14');
        break;
    }
  }, [keyboard2]);

  return (
    <div className={style.data}>
      <table>
        <tbody>
          <tr>
            <td>
              <pre>1</pre>
            </td>
            <td colSpan={2}>
              <pre>{`РПДУ`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>4</pre>
            </td>
            <td colSpan={2}>
              <pre>{`НАРАБОТКА`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>7</pre>
            </td>
            <td colSpan={2}>
              <pre>{`индикация\nКНИ`}</pre>
            </td>
          </tr>
        </tbody>
      </table>

      <table>
        <tbody>
          <tr>
            <td>
              <pre>2</pre>
            </td>
            <td colSpan={2}>
              <pre>{`РПРУ`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>5</pre>
            </td>
            <td colSpan={2}>
              <pre>{`ТЕХН.\nРЕЖИМ`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>8</pre>
            </td>
            <td colSpan={2}>
              <pre></pre>
            </td>
          </tr>
        </tbody>
      </table>

      <table>
        <tbody>
          <tr>
            <td>
              <pre>3</pre>
            </td>
            <td colSpan={2}>
              <pre>{`КОНТР\nТК`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>6</pre>
            </td>
            <td>
              <pre>{`КОНТР 1Л24`}</pre>
            </td>
            <td>
              <pre>{`ОТКЛ\nВКЛ`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>9</pre>
            </td>
            <td>
              <pre>{`ДИАП. 1Л24`}</pre>
            </td>
            <td>
              <pre>{`7 (3)`}</pre>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
