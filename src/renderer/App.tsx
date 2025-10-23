import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import icon from '../../assets/icon.svg';
import './App.css';
import { AppRoutes } from './routes/AppRoutes';
import { LauncherProvider } from './context/LauncherContext';
import SettingsProvider from './context/SettingsContext';
import { TargetsProvider } from './context/TargetsContext';
import { RocketsProvider } from './context/RocketsContext';
import { RocketLauncherProvider } from './context/RocketLauncher';
import CameraHandProvider from './context/CameraHandContext';

export default function App() {
  return (
    <LauncherProvider>
      <SettingsProvider>
        <TargetsProvider>
          <RocketsProvider>
            <RocketLauncherProvider>
              <CameraHandProvider>
                <AppRoutes />
              </CameraHandProvider>
            </RocketLauncherProvider>
          </RocketsProvider>
        </TargetsProvider>
      </SettingsProvider>
    </LauncherProvider>
  );
}
