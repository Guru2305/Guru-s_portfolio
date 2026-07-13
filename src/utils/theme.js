// Theme helper to initialize, toggle and persist theme settings
export const getInitialTheme = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const storedPrefs = window.localStorage.getItem('color-theme');
    if (typeof storedPrefs === 'string') {
      return storedPrefs;
    }

    const userMedia = window.matchMedia('(prefers-color-scheme: dark)');
    if (userMedia.matches) {
      return 'dark';
    }
  }
  return 'light'; // default
};

export const applyTheme = (theme) => {
  const root = window.document.documentElement;
  root.setAttribute('data-theme', theme);
  localStorage.setItem('color-theme', theme);
};
