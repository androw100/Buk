export const clearLauncherTarget = (target, editRocketLauncher) => {
  const rocketLauncher = target.launcher;

  if (rocketLauncher) {
    editRocketLauncher(rocketLauncher, {
      id: rocketLauncher,
      target: null,
    });
  }
};

export const clearLauncherRockets = (rocket, editRocketLauncher) => {
  const rocketLauncher = rocket.launcher;
  if (rocketLauncher) {
    editRocketLauncher(rocketLauncher, {
      id: rocketLauncher,
      rocket: null,
    });
  }
};

/**
 * Clears all targets from their launchers.
 */
export const unassignTargetsFromLaunchers = (targets, editRocketLauncher) => {
  targets.forEach((target) => {
    clearLauncherTarget(target, editRocketLauncher);
  });
};

export const unassignRocketsFromLaunchers = (rockets, editRocketLauncher) => {
  rockets.forEach((rocket) => {
    clearLauncherRockets(rocket, editRocketLauncher);
  });
};
