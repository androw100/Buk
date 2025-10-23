export const toggleStateRecursive = (settingsObj, categories, field, value) => {
  const updatedSettings = { ...settingsObj };

  if (categories.length === 0) {
    // Directly update the root level if categories is empty
    const currentState = updatedSettings[field];
    const newState =
      value !== null ? value : currentState === true ? false : true;

    return { ...updatedSettings, [field]: newState };
  }

  let currentLevel = updatedSettings;

  // Traverse the path in the categories array, except for the last category
  for (let i = 0; i < categories.length - 1; i++) {
    const category = categories[i];
    currentLevel[category] = { ...currentLevel[category] }; // Create a shallow copy
    currentLevel = currentLevel[category];
  }

  // Update the field in the last category
  const lastCategory = categories[categories.length - 1];
  const currentState = currentLevel[lastCategory][field];
  const newState =
    value !== null ? value : currentState === true ? false : true;

  currentLevel[lastCategory] = {
    ...currentLevel[lastCategory],
    [field]: newState,
  };

  return updatedSettings;
};
