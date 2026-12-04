export const initialState = {
  theme: 'dark',
  activeTab: 'reels',
};

export function appReducer(state, action) {
  if (action.type === 'toggleTheme') {
    return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
  }

  return state;
}
