import { useEffect, useRef, useState } from 'react';
import { tournament, youtubeVideos } from '../data/tournament.js';
import { PageHeader, Footer } from './Layout.jsx';

// Every photo and video in the "Hearts4hoops Photos" folder (next to
// package.json) is picked up automatically when the site builds.
// Photos straight off a phone are fine: while building, each one is turned the
// right way up, shrunk to at most 1600 px, and has its location data removed.
// They show in file-name order.
const imageFiles = import.meta.glob(
  '../../Hearts4hoops Photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  {
    eager: true,
    query: { w: '1600', h: '1600', fit: 'inside', withoutEnlargement: '', format: 'jpg', quality: '80' },
    import: 'default',
  }
);
const videoFiles = import.meta.glob('../../Hearts4hoops Photos/*.{mp4,webm,mov,m4v,MP4,WEBM,MOV,M4V}', {
  eager: true,
  query: '?url',
  import: 'default',
});

// Pulls the video id out of any normal YouTube link.
function youtubeId(url) {
  const match = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return match ? match[1] : null;
}

const byName = (a, b) => a.localeCompare(b, undefined, { numeric: true });

const items = [
  ...Object.keys({ ...imageFiles, ...videoFiles })
    .sort(byName)
    .map((path) =>
      path in videoFiles
        ? { type: 'video', src: videoFiles[path] }
        : { type: 'image', src: imageFiles[path] }
    ),
  ...youtubeVideos
    .map(youtubeId)
    .filter(Boolean)
    .map((id) => ({ type: 'youtube', id, src: `https://img.youtube.com/vi/${id}/hqdefault.jpg` })),
];

const isVideo = (item) => item.type !== 'image';
const describe = (item, i) => `${isVideo(item) ? 'Video' : 'Photo'} ${i + 1} of ${items.length}`;

function PlayBadge() {
  return (
    <span className="play-badge" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
    </span>
  );
}

function Thumb({ item }) {
  if (item.type === 'video') {
    // "#t=0.1" makes browsers show the first frame instead of a blank box.
    return <video src={`${item.src}#t=0.1`} muted playsInline preload="metadata" />;
  }
  return (
    <img
      className={item.type === 'youtube' ? 'youtube-thumb' : undefined}
      src={item.src}
      alt=""
      loading="lazy"
    />
  );
}

function Viewer({ item, label }) {
  if (item.type === 'video') {
    return <video src={item.src} controls autoPlay playsInline aria-label={label} />;
  }
  if (item.type === 'youtube') {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0`}
        title={label}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }
  return <img src={item.src} alt={label} />;
}

function Lightbox({ index, onClose, onMove }) {
  const ref = useRef(null);
  const item = items[index];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    const onKey = (e) => {
      if (e.target.tagName === 'VIDEO') return; // arrows seek inside a video
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    dialog.addEventListener('keydown', onKey);
    return () => dialog.removeEventListener('keydown', onKey);
  }, [onMove]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-label="Gallery viewer"
    >
      <div className={`lightbox-media lightbox-${item.type}`}>
        {/* key makes a video stop when you move to the next item */}
        <Viewer key={index} item={item} label={describe(item, index)} />
      </div>
      <div className="lightbox-bar">
        <span className="lightbox-count">{index + 1} of {items.length}</span>
        {items.length > 1 && (
          <>
            <button type="button" onClick={() => onMove(-1)}>Previous</button>
            <button type="button" onClick={() => onMove(1)}>Next</button>
          </>
        )}
        <button type="button" onClick={() => ref.current.close()}>Close</button>
      </div>
    </dialog>
  );
}

export default function GalleryPage() {
  const [open, setOpen] = useState(null);
  const move = (step) => setOpen((i) => (i + step + items.length) % items.length);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <PageHeader current="gallery" title="Gallery">
        <p className="page-header-intro">
          Photos and videos from {tournament.name}, {tournament.shortDates}.
        </p>
      </PageHeader>

      <main id="main" className="section">
        <div className="wrap">
          {items.length === 0 ? (
            <div className="gallery-empty">
              <h2>No photos or videos yet</h2>
              <p>
                Put photos and videos in the <code>Hearts4hoops Photos</code> folder of the project, or add
                YouTube links to <code>youtubeVideos</code> in <code>src/data/tournament.js</code>,
                then push to GitHub. They&rsquo;ll show up here automatically.
              </p>
            </div>
          ) : (
            <ul className="gallery">
              {items.map((item, i) => (
                <li key={item.src}>
                  <button type="button" onClick={() => setOpen(i)} aria-label={`Open ${describe(item, i).toLowerCase()}`}>
                    <Thumb item={item} />
                    {isVideo(item) && <PlayBadge />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      {open !== null && <Lightbox index={open} onClose={() => setOpen(null)} onMove={move} />}
      <Footer />
    </>
  );
}
