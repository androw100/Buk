// src/context/AuthContext.js
import React, { createContext, useState, useContext } from 'react';
import { SETTINGS } from './SETTINGS';

export const LauncherContext = createContext();

export function LauncherProvider({ children }) {
  const [launcherSettings, setLauncherSettings] = useState(SETTINGS);
  const [spinner1, setSpinner1] = useState({
    value: 0,
    dir: 'left',
    time: 0,
  });
  const [spinner2, setSpinner2] = useState({
    value: 0,
    dir: 'left',
    time: 0,
  });
  const [keyboard, setKeyboard] = useState();
  const [keyboard2, setKeyboard2] = useState();

  return (
    <LauncherContext.Provider
      value={{
        launcherSettings,
        setLauncherSettings,
        spinner1,
        setSpinner1,
        spinner2,
        setSpinner2,
        keyboard,
        setKeyboard,
        keyboard2,
        setKeyboard2,
      }}
    >
      {children}
    </LauncherContext.Provider>
  );
}

export const useLauncher = () => useContext(LauncherContext);
