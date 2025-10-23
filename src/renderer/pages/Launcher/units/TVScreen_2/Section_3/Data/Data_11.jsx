import React from 'react';
import style from '../section_3.module.css';

export default function Data_11({ setActiveMenu }) {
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
              <pre>{`КНИ\nСОВМ`}</pre>
            </td>
            <td>
              <pre>{`АВТ\n(РУЧН`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>4</pre>
            </td>
            <td colSpan={2}>
              <pre></pre>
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
            <td>
              <pre>ВЫБОР</pre>
            </td>
            <td>
              <pre>{`КЧМ-5\n(СОВМ)`}</pre>
            </td>
          </tr>
          <tr>
            <td>
              <pre>5</pre>
            </td>
            <td colSpan={2}>
              <pre></pre>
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
            <td colSpan={2}>
              <pre></pre>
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
