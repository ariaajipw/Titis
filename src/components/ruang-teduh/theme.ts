export const themeStorageKey = "ruang-teduh-theme";
export const themeAttribute = "data-rt-theme";

// Runs before the shell is parsed; CSS follows the system when no override is set.
export const themeBootstrap = `
(() => {
  const shell = document.currentScript.parentElement;
  try {
    const saved = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (saved === "light" || saved === "dark") {
      shell.setAttribute(${JSON.stringify(themeAttribute)}, saved);
    }
  } catch {
    // Storage may be blocked; leave the system theme in effect.
  }
})();
`;
