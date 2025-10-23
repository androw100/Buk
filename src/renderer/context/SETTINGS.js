import { SafeClickState } from '../components/safe-click/SafeClick';
import { StickSwitchState } from '../components/StickSwitch/StickSwitch';

export const SETTINGS = {
  launcherComponent: null,
  north: 0,

  mainPower: false,
  powerTime: 1,

  cameraPower: StickSwitchState.DOWN,
  showCameraElements: false,
  cameraCover: true,
  cameraPowerTime: 0,

  computerPower: StickSwitchState.UP,

  msg: '',

  ЗОНА: 1,
  timeSpeed: 3,
  radiation: StickSwitchState.DOWN,
  automatic_catch: false,
  selected_launcher: 0,
  scanAreaDistance: 100,

  mark_coordinates: {
    distance: 10,
    direction: 0,
  },

  givingPower: {
    switch1: {
      safe: SafeClickState.NOT_SAFE,
      value: StickSwitchState.DOWN,
    },
    switch2: {
      safe: SafeClickState.NOT_SAFE,
      value: StickSwitchState.DOWN,
    },
    switch3: {
      safe: SafeClickState.NOT_SAFE,
      value: StickSwitchState.DOWN,
    },
    switch4: StickSwitchState.DOWN,
    switch5: StickSwitchState.DOWN,
    switch6: StickSwitchState.DOWN,

    ЗАПР: StickSwitchState.DOWN,

    cameraPower: StickSwitchState.DOWN,
  },

  launchersLed: {
    launcher_1: StickSwitchState.DOWN,
    launcher_2: StickSwitchState.DOWN,
    launcher_3: StickSwitchState.DOWN,
    launcher_4: StickSwitchState.DOWN,
  },
  sickle: StickSwitchState.MIDDLE,
  data: {
    _111: false,
    _114: false,

    _216: false,
    _217: true,
    _2821: false,
    _2822: false,
    _2824: 0,
    _2825: 0,
  },

  screen_1: {
    БАРАБАН: 1,
  },

  signals: {
    frequency: 200,
    amplitude: 10,
    signalLength: 5,
    lowRegionWidth: 20,

    launcher_1: {
      frequency: 200,
      amplitude: 10,
      signalLength: 5,
      lowRegionWidth: 20,
    },
    launcher_2: {
      frequency: 100,
      amplitude: 10,
      signalLength: 5,
      lowRegionWidth: 20,
    },
  },

  targets: [],
};
