import { createContext, useContext, useEffect, useRef } from 'react';
import { useQueue } from '../services/useQueue';
import { Rocket } from '../utils/Rocket';
import { useTargets } from './TargetsContext';
import { Target } from '../utils/Target';

const RocketsContext = createContext();

export const RocketsProvider = ({ children }) => {
  const rocketsQueue = useQueue(Rocket);
  const { queue: targets, edit: editTarget } = useTargets();

  const moveRef = useRef();
  useEffect(() => {
    rocketsQueue.queue.map((r) => {
      let target = new Target(targets.find((t) => t.id === r.target));

      let priority = target.timeToDistance(45, r);
      editTarget(target.id, { ...target, priority: priority });
    });

    // moveRef.current = setInterval(() => {
    //   rocketsQueue.queue.forEach((t) => {
    //     let rocket = new Rocket(t).move();
    //     rocketsQueue.edit(rocket.id, rocket);
    //   });
    // }, 1000);

    return () => clearInterval(moveRef.current);
  }, [rocketsQueue.queue]);

  return (
    <RocketsContext.Provider value={{ ...rocketsQueue }}>
      {children}
    </RocketsContext.Provider>
  );
};

export const useRockets = () => useContext(RocketsContext);
