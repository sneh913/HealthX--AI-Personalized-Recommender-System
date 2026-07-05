export const saveHealthContext = (context) => {
  try {
    localStorage.setItem('medibot_context', JSON.stringify(context));
  } catch (error) {
    console.error('Failed to save health context to localStorage', error);
  }
};

export const loadHealthContext = () => {
  try {
    const data = localStorage.getItem('medibot_context');
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Failed to load health context from localStorage', error);
    return {};
  }
};