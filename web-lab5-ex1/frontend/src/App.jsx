import React, { useRef } from 'react';
import { ReelCard } from './components/ReelCard.jsx';

const reels = [
  { id: 'sample-1', title: 'Sample reel 1' },
  { id: 'sample-2', title: 'Sample reel 2' },
  { id: 'sample-3', title: 'Sample reel 3' },
];

export function App() {
  const scrollRoot = useRef(null);

  return (
    <main className="reel-feed" ref={scrollRoot} aria-label="Vertical reels">
      {reels.map((reel) => (
        <ReelCard key={reel.id} reel={reel} scrollRoot={scrollRoot} />
      ))}
    </main>
  );
}
