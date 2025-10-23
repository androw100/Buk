import { createContext, useContext, useEffect, useRef } from 'react';
import { useQueue } from '../services/useQueue';
import { Target } from '../utils/Target';
import { useRocketLaunchers } from './RocketLauncher';

const TargetsContext = createContext();

export const TargetsProvider = ({ children }) => {
  const targetsQueue = useQueue(Target);

  const moveRef = useRef();
  useEffect(() => {
    moveRef.current = setInterval(() => {
      targetsQueue.queue.forEach((t) => {
        let target = new Target(t).move();
        targetsQueue.edit(target.id, target);
      });
    }, 1000);

    return () => clearInterval(moveRef.current);
  }, [targetsQueue.queue]);

  return (
    <TargetsContext.Provider value={{ ...targetsQueue }}>
      {children}
    </TargetsContext.Provider>
  );
};

export const useTargets = () => useContext(TargetsContext);
