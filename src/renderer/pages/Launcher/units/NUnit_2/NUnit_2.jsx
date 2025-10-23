import React, { useContext, useState } from 'react';
import style from './unit_2.module.css';
import background from '../../../../../../assets/resources/unit_2_shasea.png';
import background2 from '../../../../../../assets/resources/38Н06-1М.png';
import background3 from '../../../../../../assets/resources/38Н06-1М.svg';
import ReactangleLed from '../../../../components/ReactangleLed/ReactangleLed';
import PushButton from '../../../../components/PushButton/PushButton';
import StickSwitch, {
  StickSwitchState,
} from '../../../../components/StickSwitch/StickSwitch';
import KnobSwitch from '../../../../components/KnobSwitch/KnobSwitch';
import { LauncherContext } from '../../../../context/LauncherContext';

export default function NUnit_2() {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);

  const [controlLamp, setControlLamp] = useState(false);
  return (
    <div className={style.main}>
      <div className={style.items}>
        <div className={style.row}>
          <ReactangleLed
            text={`ПИТ\n9С753`}
            background="green"
            width={50}
            height={25}
            state={
              (launcherSettings?.mainPower || controlLamp) &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
          <ReactangleLed
            text={`КОНТР\nИДЕТ`}
            background="#F18324"
            width={50}
            height={25}
            state={
              controlLamp &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
          <ReactangleLed
            text={`ИСПР\n9С753`}
            background="green"
            width={50}
            height={25}
            state={
              controlLamp &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
        </div>
        <div className={style.row}>
          <ReactangleLed
            text={`ПИТ\nшнк ЗВМ2`}
            background="green"
            width={50}
            height={25}
            state={
              (launcherSettings?.mainPower || controlLamp) &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
          <ReactangleLed
            text={`КОНТР\nИДЕТ`}
            background="green"
            width={50}
            height={25}
            state={
              controlLamp &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
          <ReactangleLed
            text={`НЕИСПР\n9С753`}
            background="red"
            textColor="yellow"
            width={50}
            height={25}
            state={
              controlLamp &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
        </div>
        <div className={style.row}>
          <ReactangleLed
            text={`ПИТ\nшнк 4ВМ2`}
            background="green"
            width={50}
            height={25}
            state={
              (launcherSettings?.mainPower || controlLamp) &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
          <div style={{ width: '50px' }}></div>
          <div style={{ width: '50px' }}></div>
        </div>
      </div>

      <div className={style.items}>
        <PushButton text="СБРОС 9C753" textOffset={-20} />
        <PushButton text="КОНТР 9C753" textOffset={-20} />
        <PushButton text="СБРОС КОНТР" textOffset={-20} />
      </div>

      <div className={style.items}>
        <StickSwitch
          topText="РЕЖИМ Б"
          bottomText="РЕЖИМ Д"
          textColor={'black'}
        />
        <PushButton text={'КОНТР'} />
        <StickSwitch topText="РЕГЛ.КОНТР" bottomText="ОТКЛ" />
        <StickSwitch topText="РАДИО" bottomText="ПРОВОД" />
      </div>

      <div className={style.items}>
        <div className={style.row}>
          <ReactangleLed
            text={'ПИТАНИЕ\n9И625'}
            background="green"
            width={50}
            height={25}
            state={
              (launcherSettings?.mainPower || controlLamp) &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
          <ReactangleLed
            text={'РАДИО\nИСПР'}
            background="green"
            width={50}
            height={25}
            state={
              (launcherSettings?.mainPower || controlLamp) &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
          <ReactangleLed
            text={'ПИТАНИЕ\n3ВЮБ-1М'}
            background="green"
            width={50}
            height={25}
            state={
              (launcherSettings?.mainPower || controlLamp) &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
        </div>
        <div className={style.row}>
          <ReactangleLed
            text={'СВЯЗЬ\nИСПР'}
            background="green"
            width={50}
            height={25}
            state={
              controlLamp &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
          <ReactangleLed
            text={'ПРОВОД\nИСПР'}
            background="green"
            width={50}
            height={25}
            state={
              (launcherSettings?.mainPower || controlLamp) &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
          <ReactangleLed
            text={'ИСПР\n3ВЮБ-1М'}
            background="green"
            width={50}
            height={25}
            state={
              (launcherSettings?.mainPower || controlLamp) &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
        </div>
        <div className={style.row}>
          <div style={{ width: '50px' }}></div>
          <div style={{ width: '50px' }}></div>
          <ReactangleLed
            text={'ЗАПР'}
            background="red"
            textColor="yellow"
            width={50}
            height={25}
            state={
              ((launcherSettings?.mainPower &&
                launcherSettings?.givingPower?.ЗАПР === StickSwitchState.UP) ||
                controlLamp) &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
        </div>
      </div>

      <div className={style.items}>
        <StickSwitch topText="ПИТАНИЕ" bottomText="ОТКЛ" />
      </div>

      <div className={style.items}>
        <p className={style.title}>t°зар</p>
        <KnobSwitch
          options={[
            { name: '0', angle: 0 },
            { name: '-10', angle: -30 },
            { name: '-20', angle: -65 },
            { name: '-30', angle: -100 },
            { name: '-40', angle: -130 },
            { name: '10', angle: 30 },
            { name: '20', angle: 65 },
            { name: '30', angle: 100 },
            { name: '40', angle: 130 },
          ]}
        />
      </div>

      <div className={style.items}>
        {Array.from({ length: 20 }, (_, i) => (
          <StickSwitch
            key={i}
            bottomText={`${i + 1}`}
            size={50}
            toggleSize={5}
          />
        ))}
      </div>

      <div className={style.items}>
        <StickSwitch
          topText="9C753"
          bottomText="ОТКЛ"
          hasMiddleState={false}
          onClick={(state) => {
            setLauncherSettings((prev) => ({
              ...prev,
              computerPower: state,
            }));
          }}
          state={launcherSettings?.computerPower}
        />
        <StickSwitch topText="ПРУЧН" bottomText="ПАВТ" />
      </div>

      <div className={style.items}>
        <PushButton text="СБРОС" />
        <PushButton text="ПУСК" />
      </div>

      <div className={style.items}>
        {Array.from({ length: 16 }, (_, i) => (
          <ReactangleLed
            key={i}
            width={20}
            background="#F6B480"
            height={20}
            text={i}
            state={
              controlLamp &&
              !(launcherSettings?.computerPower === StickSwitchState.DOWN)
            }
          />
        ))}
      </div>

      <div className={style.items}>
        <PushButton
          text="КОНТР. ЛАМП"
          textOffset={-20}
          onClick={() => setControlLamp(!controlLamp)}
        />
        <StickSwitch
          topText={`ЗАП\nЛПЗУ`}
          topTextWidth={'min-content'}
          state={launcherSettings?.givingPower?.switch6}
          hasMiddleState={false}
          onClick={(state) => {
            setLauncherSettings((prev) => ({
              ...prev,
              givingPower: {
                ...prev.givingPower,
                switch6: state,
              },
            }));
          }}
        />
        <PushButton text="ПУСК ТЕСТОВ" textOffset={-20} />
      </div>

      <div className={style.items}>
        <StickSwitch
          topText="4"
          bottomText="4P"
          height={50}
          switchHeight={25}
        />
        <StickSwitch
          topText="2"
          bottomText="5P"
          height={50}
          switchHeight={25}
        />
        <StickSwitch
          topText="1"
          bottomText="6P"
          height={50}
          switchHeight={25}
        />
      </div>

      <div className={style.items}>
        <StickSwitch
          topText="4"
          bottomText="4P"
          height={50}
          switchHeight={25}
        />
        <StickSwitch
          topText="2"
          bottomText="5P"
          height={50}
          switchHeight={25}
        />
        <StickSwitch
          topText="1"
          bottomText="6P"
          height={50}
          switchHeight={25}
        />
      </div>

      <div className={style.items}>
        <StickSwitch
          topText="4"
          bottomText="4P"
          height={50}
          switchHeight={25}
        />
        <StickSwitch
          topText="2"
          bottomText="5P"
          height={50}
          switchHeight={25}
        />
        <StickSwitch
          topText="1"
          bottomText="6P"
          height={50}
          switchHeight={25}
        />
      </div>

      <div className={style.items}>
        <StickSwitch
          topText="4"
          bottomText="4P"
          height={50}
          switchHeight={25}
        />
        <StickSwitch
          topText="2"
          bottomText="5P"
          height={50}
          switchHeight={25}
        />
        <StickSwitch
          topText="1"
          bottomText="6P"
          height={50}
          switchHeight={25}
        />
      </div>

      <div className={style.items}>
        <div className={style.row}>
          <StickSwitch topText="9C625M1" />
        </div>
        <div className={style.row}>
          <StickSwitch topText="ЦО" bottomText="ОТКЛ" />
          <StickSwitch
            topText="ЗАПРЕТ"
            bottomText="ОТКЛ"
            hasMiddleState={false}
          />
        </div>
      </div>

      <div className={style.items}>
        <StickSwitch topText="ЗВЮ6-1М" bottomText="ОТКР" />
        <StickSwitch
          topText={`ИЗЛ\nЗАПР`}
          bottomText="ОТКР"
          state={launcherSettings?.givingPower?.ЗАПР}
          hasMiddleState={false}
          onClick={(state) => {
            setLauncherSettings((prev) => ({
              ...prev,
              givingPower: {
                ...prev.givingPower,
                ЗАПР: state,
              },
            }));
          }}
        />
      </div>

      <div className={style.items}>
        <StickSwitch topText="РАДИО" bottomText="ПРОВОД" />
        <KnobSwitch
          options={[
            { name: '3', angle: 0 },
            { name: '2', angle: -30 },
            { name: '1', angle: -65 },

            { name: '4', angle: 30 },
          ]}
        />
      </div>

      <img src={background3} alt="" />
    </div>
  );
}
