import React, { useContext, useEffect } from 'react';
import style from '../section_3.module.css';
import { LauncherContext } from '../../../../../../context/LauncherContext';

export default function Data_2({ setActiveMenu }) {
  const { keyboard } = useContext(LauncherContext);

  useEffect(() => {
    switch (keyboard) {
      case 6:
        setActiveMenu('data_7');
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
            <pre>{`ПРОГ 1`}</pre>
          </td>
          <td>
            <pre>{`ОТКЛ\n(ВКЛ)`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>4</pre>
          </td>
          <td>
            <pre>{`ПРОГ 4`}</pre>
          </td>
          <td>
            <pre>{`ОТКЛ\n(ВКЛ)`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>7</pre>
          </td>
          <td>
            <pre>{`АВТ ТРЕН`}</pre>
          </td>
          <td>
            <pre>{`ОТКЛ\n(ВКЛ)`}</pre>
          </td>
        </tr>
      </table>
      <table>
        <tr>
          <td>
            <pre>2</pre>
          </td>
          <td>
            <pre>{`ПРОГ 2`}</pre>
          </td>
          <td>
            <pre>{`ОТКЛ\n(ВКЛ)`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>5</pre>
          </td>
          <td>
            <pre>{`ПРОГ 5`}</pre>
          </td>
          <td>
            <pre>{`ОТКЛ\n(ВКЛ)`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>8</pre>
          </td>
          <td colSpan={2}>
            <pre>{`ВВОД`}</pre>
          </td>
        </tr>
      </table>
      <table>
        <tr>
          <td>
            <pre>3</pre>
          </td>
          <td>
            <pre>{`ПРОГ 3`}</pre>
          </td>
          <td>
            <pre>{`ОТКЛ\n(ВКЛ)`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>6</pre>
          </td>
          <td colSpan={2}>
            <pre>{`ПРОГ 6...10`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>9</pre>
          </td>
          <td colSpan={2}>
            <pre>{`СБРОС`}</pre>
          </td>
        </tr>
      </table>
    </div>
  );
}
