import React, { useContext, useState } from 'react';
import { EvidenceGrid } from './components/EvidenceGrid.jsx';
import { AppDispatchContext, AppStateContext } from './context/AppProvider.jsx';

export const mockClips = Array.from({ length: 13 }, (_, index) => ({
  _id: `mock-clip-${index + 1}`,
  title: `Clip mẫu ${index + 1}`,
}));

export function App() {
  const { theme, activeTab } = useContext(AppStateContext);
  const dispatch = useContext(AppDispatchContext);
  const [clips, setClips] = useState([]);
  const [page, setPage] = useState(1);

  function loadMockClips() {
    setClips(mockClips);
    setPage(1);
  }

  return (
    <main className="app">
      <h1>Lab 5 · Exercise 0</h1>
      <p>Giao diện hiện tại: <strong>{theme}</strong></p>
      <p>Tab hiện tại: <strong>{activeTab}</strong></p>
      <button type="button" onClick={() => dispatch({ type: 'toggleTheme' })}>
        {theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
      </button>
      <section aria-labelledby="clips-heading">
        <h2 id="clips-heading">Danh sách clip mẫu</h2>
        {clips.length === 0 && (
          <button type="button" onClick={loadMockClips}>Nạp 13 clip mẫu</button>
        )}
        <EvidenceGrid clips={clips} page={page} onPageChange={setPage} />
      </section>
    </main>
  );
}
