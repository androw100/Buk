import React, { useContext, useEffect } from 'react';
import style from '../section_3.module.css';
import { LauncherContext } from '../../../../../../context/LauncherContext';

export default function Data_4({ setActiveMenu }) {
  return (
    <div className={style.data}>
      <table>
        <tbody>
          <tr>
            <td>
              <pre>1</pre>
            </td>
            <td>
              <pre>{`ТЕСТ ПУ`}</pre>
            </td>
            <td>
              <pre>{`ОТКЛ\nВКЛ`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>4</pre>
            </td>
            <td colSpan={2}>
              <pre>{``}</pre>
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
        </tbody>
      </table>

      <table>
        <tbody>
          <tr>
            <td>
              <pre>2</pre>
            </td>
            <td colSpan={2}>
              <pre>{``}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>5</pre>
            </td>
            <td colSpan={2}>
              <pre>{``}</pre>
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
        </tbody>
      </table>
    </div>
  );
}
