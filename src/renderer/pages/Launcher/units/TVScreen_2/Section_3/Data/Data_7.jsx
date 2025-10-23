import React, { useContext, useEffect } from 'react';
import style from '../section_3.module.css';
import { LauncherContext } from '../../../../../../context/LauncherContext';

export default function Data_7({ setActiveMenu }) {
  const { keyboard2 } = useContext(LauncherContext);

  useEffect(() => {
    switch (keyboard2) {
      case 2:
        setActiveMenu('data_13');
      case 4:
        setActiveMenu('data_10');
        break;
    }
  }, [keyboard2]);

  return (
    <div className={style.data}>
      <table>
        <tbody>
          {/* Column 1 */}
          <tr>
            <td>
              <pre>1</pre>
            </td>
            <td>
              <pre>{`ТК РЕЖИМ`}</pre>
            </td>
            <td>
              <pre>{`РУЧН\n(АВТ)`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>4</pre>
            </td>
            <td colSpan={2}>
              <pre>{`ВЫБОР РУЧН`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>7</pre>
            </td>
            <td colSpan={2}>
              <pre></pre>
            </td>
          </tr>
        </tbody>
      </table>

      <table>
        <tbody>
          {/* Column 2 */}
          <tr>
            <td>
              <pre>2</pre>
            </td>
            <td colSpan={2}>
              <pre>{`ТК АВТ`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>5</pre>
            </td>
            <td colSpan={2}>
              <pre>{`ТК КОНТР`}</pre>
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
          {/* Column 3 */}
          <tr>
            <td>
              <pre>3</pre>
            </td>
            <td colSpan={2}>
              <pre></pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>6</pre>
            </td>
            <td>
              <pre>{`ТК\nзнач`}</pre>
            </td>
            <td>
              <pre>{`***`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>9</pre>
            </td>
            <td colSpan={2}>
              <pre></pre>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
