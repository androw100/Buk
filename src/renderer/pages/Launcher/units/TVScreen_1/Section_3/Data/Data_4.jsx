import React from 'react';
import style from '../section_3.module.css';

export default function Data_4() {
  return (
    <div className={style.data}>
      <table>
        <tr>
          <td>
            <pre>1</pre>
          </td>
          <td>
            <pre>{`КОНТР ПЧ`}</pre>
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
            <pre>{`КС ПЧ 20 дБ`}</pre>
          </td>
          <td>
            <pre>{`ОТКЛ\n(ВКЛ)`}</pre>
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
            <pre>{`СКОР`}</pre>
          </td>
          <td>
            <pre style={{ letterSpacing: 3 }}>{`***`}</pre>
          </td>
        </tr>
        <tr>
          <td>
            <pre>5</pre>
          </td>
          <td>
            <pre>{`КС ПЧ 40 дБ`}</pre>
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
            <pre>{``}</pre>
          </td>
        </tr>
      </table>
      <table>
        <tr>
          <td>
            <pre>3</pre>
          </td>
          <td>
            <pre>{`УСТ`}</pre>
          </td>
          <td>
            <pre style={{ color: 'limegreen', letterSpacing: 3 }}>{`***`}</pre>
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
