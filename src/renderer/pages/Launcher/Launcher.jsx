import React, { useContext, useEffect, useRef } from 'react';
import style from './launcher.module.css';
import Unit_1 from './units/Unit_1/Unit_1';
import Unit_3 from './units/Unit_3/Unit_3';
import Unit_4 from './units/Unit_4/Unit_4';
import NUnit_2 from './units/NUnit_2/NUnit_2';
import Unit_5 from './units/Unit_5/Unit_5';
import Unit_12 from './units/Unit_12/Unit_12';
import Unit_17 from './units/Unit_17/Unit_17';
import { LauncherContext } from '../../context/LauncherContext';
import Screen2_Keyboard from './units/screen2_keyboard/Screen2_Keyboard';
import Unit_20 from './units/Unit_20/Unit_20';
import Unit_15 from './units/Unit_15/Unit_15';
import Unit_8 from './units/Unit_8/Unit_8';
import Unit_11 from './units/Unit_11/Unit_11';
import TVScreen_1 from './units/TVScreen_1/TVScreen_1';
import TVScreen_2 from './units/TVScreen_2/TVScreen_2';
import TVScreen_3 from './units/TVScreen_3/TVScreen_3';
import Camera from './units/camera/Camera';
import Unit_16 from './units/Unit_16/Unit_16';
import Engine from '../Engine/Engine';
import RationalCounter from '../../components/RationalCounter/RationalCounter';
import { StickSwitchState } from '../../components/StickSwitch/StickSwitch';
import { SETTINGS } from '../../context/SETTINGS';
import { useTargets } from '../../context/TargetsContext';
import { Target } from '../../utils/Target';
import { createTarget } from '../../utils/createTarget';
import { useRockets } from '../../context/RocketsContext';
import { useRocketLaunchers } from '../../context/RocketLauncher';
import { assignLauncherToTarget } from '../../utils/assignLauncherToTarget';
import {
  unassignRocketsFromLaunchers,
  unassignTargetsFromLaunchers,
} from '../../../services/RocketLauncherServices';
import useFreeze from '../../services/useFreeze';

export default function Launcher() {
  const { launcherSettings, setLauncherSettings } = useContext(LauncherContext);
  const {
    queue: targets,
    enqueue: addTarget,
    remove: removeTarget,
    clear: clearTargets,
    edit: editTarget,
  } = useTargets();

  const {
    queue: rockets,
    enqueue: launchRocket,
    clear: clearRockets,
  } = useRockets();
  const {
    queue: rocketLaunchers,
    edit: editRocketLauncher,
    clear: clearRocketLaunchers,
    enqueue: addRocketLauncher,
    initialize: initializeLaunchers,
  } = useRocketLaunchers();

  const freeze = useFreeze();

  const reset = () => {
    setLauncherSettings((prev) => ({
      ...prev,
      msg: '',
    }));
    unassignTargetsFromLaunchers(targets, editRocketLauncher);
    clearTargets();
    unassignRocketsFromLaunchers(rockets, editRocketLauncher);
    clearRockets();
  };

  useEffect(() => {
    if (launcherSettings?.givingPower?.switch3.value === StickSwitchState.UP) {
      setLauncherSettings((prev) => ({
        ...prev,
        mainPower: true,
        powerTime: Date.now(),
      }));
      clearTargets();
      clearRockets();
      initializeLaunchers();
    } else {
      setLauncherSettings(SETTINGS);
      clearTargets();
      clearRockets();
      clearRocketLaunchers();
    }
  }, [launcherSettings?.givingPower?.switch3.value]);

  useEffect(() => {
    if (freeze) {
      reset();
    }
  }, [freeze]);

  useEffect(() => {
    if (launcherSettings?.data?._2821 && launcherSettings?.data?._2822) {
      setLauncherSettings((prev) => ({
        ...prev,
        signals: {
          frequency: 50,
          amplitude: 50,
          signalLength: 30,
        },
      }));

      setTimeout(() => {
        setLauncherSettings((prev) => ({
          ...prev,
          signals: {
            frequency: 100,
            amplitude: 10,
            signalLength: 5,
          },
        }));
      }, 2000);
    } else if (launcherSettings?.data?._2821) {
      setLauncherSettings((prev) => ({
        ...prev,
        signals: {
          frequency: 50,
          amplitude: 25,
          signalLength: 20,
        },
      }));

      setTimeout(() => {
        setLauncherSettings((prev) => ({
          ...prev,
          signals: {
            frequency: 100,
            amplitude: 10,
            signalLength: 5,
          },
        }));
      }, 2000);
    }
  }, [launcherSettings?.data?._2824]);

  const hideTarget = (id, time) => {
    setTimeout(
      () => {
        removeTarget((target) => target.id == id);
      },
      (time * 1000) / 3,
    );
  };

  useEffect(() => {
    if (launcherSettings?.data?._114) {
      setLauncherSettings((prev) => ({
        ...prev,
        msg: 'КОНТР ЛЧ, ТРАССН',
      }));
      const newTargets = [];

      for (let i = 1; i <= 4; i++) {
        setTimeout(() => {
          addTarget(createTarget());
        }, 1000 * i);
      }
    } else {
      reset();
    }
  }, [launcherSettings?.data?._114]);

  useEffect(() => {
    // Get the first unassigned target (target with no launcher)
    const unassignedTarget = targets.find((t) => t.launcher === null);

    // Get the first idle rocket launcher (launcher with no target)
    const idleRocketLauncher = rocketLaunchers.find((rl) => rl.target === null);

    // If no unassigned target or no idle launcher, exit the effect
    if (!unassignedTarget || !idleRocketLauncher) {
      return;
    }

    // Assign launcher to target
    const { newLauncher, newTarget } = assignLauncherToTarget(
      idleRocketLauncher,
      unassignedTarget,
    );

    // Edit the rocket launcher and target
    editRocketLauncher(newLauncher.id, newLauncher);
    editTarget(newTarget.id, newTarget);
  }, [targets, rocketLaunchers]);

  return (
    <div className={style.main}>
      <div className={style.container}>
        <div className={style.units}>
          <div className={style.unit}>
            <Unit_1 />
          </div>
          <div className={style.unit}>
            <NUnit_2 />
          </div>
          <div className={style.unit}>
            <Unit_3 />
          </div>
          <div className={style.unit}></div>
          <div className={style.unit}>
            <Unit_5 />
          </div>
          <div className={style.unit}>
            <TVScreen_1 />
          </div>
          <div className={style.unit}>
            <TVScreen_2 />
          </div>
          <div className={style.unit}>
            <Unit_8 />
          </div>
          <div className={style.unit}>
            <TVScreen_3 />
          </div>
          <div className={style.unit}>
            <Camera />
          </div>
          <div className={style.unit}>
            <Unit_11 />
          </div>
          <div className={style.unit}>
            <Unit_12 />
          </div>
          <div className={style.unit}>
            <Screen2_Keyboard />
          </div>
          <div className={style.unit}>14</div>
          <div className={style.unit}>
            <Unit_15 />
          </div>
          <div className={style.unit}>
            <Unit_16 />
          </div>
          <div className={style.unit}>
            <Unit_17 />
          </div>
          <div className={style.unit}>18</div>
          <div className={style.unit}>19</div>
          <div className={style.unit}>
            <Unit_20 />
          </div>
          <div className={style.unit}>{/* <RationalCounter /> */}</div>
        </div>
      </div>
    </div>
  );
}
