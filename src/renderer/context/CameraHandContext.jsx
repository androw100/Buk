import React, { createContext, useContext } from 'react';
import useHand from '../services/useHand';

const CameraContext = createContext();

export default function CameraHandProvider({ children }) {
  const camera = useHand();
  return (
    <CameraContext.Provider value={{ ...camera }}>
      {children}
    </CameraContext.Provider>
  );
}

export const useCameraHand = () => useContext(CameraContext);
