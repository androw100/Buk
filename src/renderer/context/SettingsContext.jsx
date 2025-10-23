import React, { createContext, useState } from 'react';
import { toggleStateRecursive } from '../utils/toggleState';
import { SETTINGS } from './SETTINGS';

export const SettingsContext = createContext();

export default function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(SETTINGS);

  const toggleSettingsState = (categories, field, value) => {

    setSettings((prevSettings) => ({
      ...prevSettings,
      ...toggleStateRecursive(prevSettings, categories, field, value),
    }));
  };

  return (
    <SettingsContext.Provider value={{ settings, toggleSettingsState }}>
      {children}
    </SettingsContext.Provider>
  );
}
