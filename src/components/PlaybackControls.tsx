export default function PlaybackControls({ label }: { label: string }) {
  return (
    <div className="ctrl">
      <button className="play" aria-label="Play recording">▶</button>
      <input type="range" min="0" max="1000" defaultValue="0" aria-label={label} className="seek" />
      <output>0:00</output>
      <button className="expand" aria-label="Enlarge figure">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6" />
        </svg>
      </button>
    </div>
  );
}
