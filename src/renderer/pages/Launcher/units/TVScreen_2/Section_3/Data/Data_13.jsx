import React from 'react';
import style from '../section_3.module.css';

export default function Data_12({ setActiveMenu }) {
  return (
    <div className={style.data}>
      <table>
        <tbody>
          {/* Column 1 */}
          <tr>
            <td>
              <pre>1</pre>
            </td>
            <td colSpan={2}>
              <pre>{``}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>4</pre>
            </td>
            <td>
              <pre>{`28ГПЧ`}</pre>
            </td>
            <td>
              <pre>{`200`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>7</pre>
            </td>
            <td>
              <pre>{`Fo`}</pre>
            </td>
            <td>
              <pre>{`999`}</pre>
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
            <td>
              <pre>{`Far`}</pre>
            </td>
            <td>
              <pre>440</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>5</pre>
            </td>
            <td>
              <pre>{`Fo-28`}</pre>
            </td>
            <td>
              <pre>{`625`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>8</pre>
            </td>
            <td>
              <pre>{'ВЫХ О'}</pre>
            </td>
            <td>
              <pre>{'000'}</pre>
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
            <td>
              <pre>{`28МГц`}</pre>
            </td>
            <td>
              <pre>{`215`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>6</pre>
            </td>
            <td>
              <pre>{`Fn`}</pre>
            </td>
            <td>
              <pre>{538}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>9</pre>
            </td>
            <td>
              <pre>{`ВЫХ П`}</pre>
            </td>
            <td>
              <pre>{`000`}</pre>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
