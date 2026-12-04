import React, { useEffect, useRef, useState } from 'react';

const threshold = 0.75;

function playVideo(video) {
  return video.play().catch(() => {
    // Autoplay can be blocked by browser policy or unavailable media.
  });
}

export function observeReel(card, video, root) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
      void playVideo(video);
    } else {
      video.pause();
    }
  }, { root, threshold });

  observer.observe(card);
  return () => {
    observer.disconnect();
    video.pause();
  };
}

export function ReelCard({ reel, scrollRoot }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const { id, title, src } = reel;

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    const root = scrollRoot.current;
    if (!card || !video || !root || typeof IntersectionObserver === 'undefined') return;

    return observeReel(card, video, root);
  }, [scrollRoot, src]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void playVideo(video);
    else video.pause();
  }

  return (
    <article className="reel" ref={cardRef} aria-labelledby={id}>
      {src ? (
        <video
          className="reel-video"
          ref={videoRef}
          src={src}
          aria-label={title}
          muted
          playsInline
          preload="metadata"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
      ) : (
        <p className="reel-placeholder">No video source available</p>
      )}
      <footer className="reel-caption">
        <h2 id={id} className="marquee">
          <span>{title}</span>
        </h2>
        <button type="button" onClick={togglePlayback} disabled={!src}>
          {playing ? 'Pause' : 'Play'}
        </button>
      </footer>
    </article>
  );
}
