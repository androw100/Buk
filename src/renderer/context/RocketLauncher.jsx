import React, { createContext, useContext, useEffect } from 'react';
import { useTargets } from './TargetsContext';
import { useRockets } from './RocketsContext';
import { LauncherContext } from './LauncherContext';
import { RocketLauncher } from '../utils/RocketLauncher';
import { useQueue } from '../services/useQueue';
import { Rocket } from '../utils/Rocket';
import { Target } from '../utils/Target';

const RocketLauncherContext = createContext();

export const RocketLauncherProvider = ({ children }) => {
  const rocketLauncherQueue = useQueue(RocketLauncher);

  const {
    queue: targets,
    edit: editTarget,
    remove: removeTarget,
  } = useTargets();
  const {
    queue: rockets,
    enqueue: createRocketConnection,
    remove: removeRocket,
    edit: editRocket,
  } = useRockets();

  const initialize = () => {
    rocketLauncherQueue.enqueue(new RocketLauncher({ id: 1 }));
    rocketLauncherQueue.enqueue(new RocketLauncher({ id: 2 }));
    rocketLauncherQueue.enqueue(new RocketLauncher({ id: 3 }));
    rocketLauncherQueue.enqueue(new RocketLauncher({ id: 4 }));
  };

  useEffect(() => {
    const readyRocketLaunchers = rocketLauncherQueue.queue.filter(
      (rl) => rl.rocket === null && rl.target,
    );

    readyRocketLaunchers.map((rl) => {
      // Create a new rocket
      // launc a rocket if the target is scanned
      if (!targets.find((target) => target.id === rl.target).scanned) {
        return;
      }

      const rocket = new Rocket({
        id: crypto.randomUUID(),
        speed: 700,
        target: rl.target,
        launcher: rl.id,
        time: Date.now(),
      });

      createRocketConnection(rocket);

      // Get the target object using `find` instead of `filter`
      const target = targets.find((t) => t.id === rl.target);

      // Update the rocketLauncherQueue with the new rocket
      rocketLauncherQueue.edit(rl.id, { ...rl, rocket: rocket.id });

      // Edit the target by associating it with the rocket
      if (target) {
        editTarget(target.id, { ...target, rocket: rocket.id });
      } else {
        console.warn(`Target with id ${rl.target} not found.`);
      }
    });
  }, [rocketLauncherQueue.queue, targets]); // Added targets as a dependency

  const disconnectLauncher = (launcherId) => {
    const launcherData = rocketLauncherQueue.queue.find(
      (rl) => rl.id === launcherId,
    );

    if (!launcherData) return;

    const launcher = new RocketLauncher(launcherData);

    const target = new Target(targets.find((t) => t.id === launcher.target));
    const rocket = new Rocket(rockets.find((r) => r.id === launcher.rocket));

    launcher.rocket = null;
    launcher.target = null;
    rocketLauncherQueue.edit(launcherId, launcher);

    console.log(rocket.disconnect());

    editTarget(target.id, { ...target.disconnect() });
    // editRocket(rocket.id, { ...rocket.disconnect() });
  };

  const destroyTarget = (launcherId) => {
    const launcherData = rocketLauncherQueue.queue.find(
      (rl) => rl.id === launcherId,
    );

    if (!launcherData) return;

    const launcher = new RocketLauncher(launcherData);

    const targetId = launcher.target;
    const rocketId = launcher.rocket;

    launcher.rocket = null;
    launcher.target = null;
    rocketLauncherQueue.edit(launcherId, launcher);

    removeTarget((target) => target.id === targetId);
    removeRocket((rocket) => rocket.id === rocketId);
  };

  return (
    <RocketLauncherContext.Provider
      value={{
        ...rocketLauncherQueue,
        initialize,
        destroyTarget,
        disconnectLauncher,
      }}
    >
      {children}
    </RocketLauncherContext.Provider>
  );
};

export const useRocketLaunchers = () => useContext(RocketLauncherContext);
