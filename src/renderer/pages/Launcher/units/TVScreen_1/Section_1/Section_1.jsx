import React, { useContext } from 'react';
import style from './section_1.module.css';
import TvButton from '../../../../../components/TvButton/TvButton';
import { LauncherContext } from '../../../../../context/LauncherContext';
import GridLayout from '../../../../../Layout/item-layout/GridLayout';
import GridArea from '../../../../../Layout/item-layout/GridArea';
import FlexLayout from '../../../../../Layout/item-layout/FlexLayout';
import FlexItem from '../../../../../Layout/item-layout/FlexItem';
import useFreeze from '../../../../../services/useFreeze';

export default function Section_1() {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);
  const freeze = useFreeze();

  return (
    <FlexLayout className={style.stretch} dir="column">
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="БОЕВОЙ РЕЖИМ" />
        <TvButton text="УПР. ИЗЛ. С КП" />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="ДЕЖУРНЫЙ РЕЖИМ" />
        <TvButton text="ОТКЛЮЧИТЬ ИЗЛ" />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="ОТКЛ ИЗЛ" />
        <TvButton text="ИЗЛ" state={launcherSettings?.mainPower && !freeze} />
        <TvButton text="УПР С КП" />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="ЦУ ПРИНЯТЬ" />
        <TvButton text="ОЭС-БУК" />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="ПУСК ОДИНОЧНЫЙ" />
        <TvButton text="КОМПЛЕКС. ТРЕНАЖ" />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="ЧУЖОЙ ПОДСВЕТ" />
        <TvButton text="ПОМЕХА СОЦ" hidden={true} />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton
          text="РАСПОЗН ВКЛ."
          state={launcherSettings?.mainPower && !freeze}
        />
        <TvButton text="НВЦ/НЦЦ" />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="АЦ" />
        <TvButton text="ТРИНАНГУЛ." />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <FlexItem className={style.stretch} dir="row">
          <TvButton text="ЦЕЛЬ СОУ" />
          <TvButton text="ЦЕЛЬ ПЗУ" />
        </FlexItem>
        <FlexItem className={style.stretch} dir="column">
          <TvButton
            normalColor={'transparent'}
            color="rgb(109, 199, 252)"
            className={`${style.c_blue} ${style.stretch}`}
            text={'БАРАБАН'}
            style={{
              padding: 0,
            }}
          />

          <FlexItem className={style.stretch} dir="row">
            <TvButton
              normalColor={'transparent'}
              color="rgb(109, 199, 252)"
              className={`${style.c_blue} ${style.stretch}`}
              text="С КП"
              style={{
                padding: 0,
              }}
            />

            <TvButton
              normalColor={'transparent'}
              color="rgb(109, 199, 252)"
              className={`${style.c_blue} ${style.stretch}`}
              text="УСТ"
              style={{
                padding: 0,
              }}
            />
          </FlexItem>
        </FlexItem>
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="1" />
        <TvButton text="1" />
        <TvButton text="" />
        <TvButton text="2" />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <FlexItem className={style.stretch} dir="row">
          <TvButton text="2" />
          <TvButton text="2" />
        </FlexItem>
        <FlexItem className={style.stretch} dir="column">
          <TvButton
            normalColor={'transparent'}
            color="rgb(109, 199, 252)"
            className={`${style.c_blue} ${style.stretch}`}
            text={'ЛИТЕР'}
            style={{
              padding: 0,
            }}
          />

          <FlexItem className={style.stretch} dir="row">
            <TvButton
              normalColor={'transparent'}
              color="rgb(109, 199, 252)"
              className={`${style.c_blue} ${style.stretch}`}
              text="С КП"
              style={{
                padding: 0,
              }}
            />

            <TvButton
              normalColor={'transparent'}
              color="rgb(109, 199, 252)"
              className={`${style.c_blue} ${style.stretch}`}
              text="УСТ"
              style={{
                padding: 0,
              }}
            />
          </FlexItem>
        </FlexItem>
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="3" />
        <TvButton text="3" />
        <TvButton text="" />
        <TvButton text="7" />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <FlexItem className={style.stretch} dir="row">
          <TvButton text="4" />
          <TvButton text="4" />
        </FlexItem>
        <FlexItem className={style.stretch} dir="column">
          <TvButton
            normalColor={'transparent'}
            color="rgb(109, 199, 252)"
            className={`${style.c_blue} ${style.stretch}`}
            text={'ЗОНА'}
            style={{
              padding: 0,
            }}
          />

          <FlexItem className={style.stretch} dir="row">
            <TvButton
              normalColor={'transparent'}
              color="rgb(109, 199, 252)"
              className={`${style.c_blue} ${style.stretch}`}
              text="С КП"
              style={{
                padding: 0,
              }}
            />

            <TvButton
              normalColor={'transparent'}
              color="rgb(109, 199, 252)"
              className={`${style.c_blue} ${style.stretch}`}
              text="УСТ"
              style={{
                padding: 0,
              }}
            />
          </FlexItem>
        </FlexItem>
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="РП СОУ" />
        <TvButton text="РП ПЗУ" />
        <TvButton text="" />
        <TvButton text={`${launcherSettings?.ЗОНА}`} />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="КОНТР С КП" hidden={true} />
        <TvButton text="ИСПР НА КП" />
        <TvButton text="ИСПР. СОУ" />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="СВЯЗЬ ПЗУ" />
        <TvButton text="ИСПРАВН ПЗУ" />
      </FlexItem>
      <FlexItem className={style.stretch} dir="row">
        <TvButton text="" />
        <TvButton text="" />
      </FlexItem>
      <FlexItem
        className={style.stretch}
        dir="row"
        style={{
          color: 'red',
          justifyContent: 'left',
        }}
      >
        {launcherSettings?.msg}
      </FlexItem>
    </FlexLayout>
  );
}
