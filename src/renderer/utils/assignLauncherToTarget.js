export const assignLauncherToTarget = (launcher, target) => {
  launcher.target = target.id;
  target.launcher = launcher.id;

  return { newLauncher: launcher, newTarget: target };
};
