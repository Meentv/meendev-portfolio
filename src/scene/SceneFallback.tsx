/** Shown when WebGL is unavailable. The content above stays fully readable. */
export default function SceneFallback() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(80% 60% at 50% 28%, rgba(119,112,232,0.22), transparent 62%), radial-gradient(55% 45% at 82% 74%, rgba(167,221,225,0.12), transparent 62%), #090A0F',
        }}
      />
      <div className="absolute left-1/2 top-1/2 h-[76vmin] w-[76vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-soft/10" />
      <div className="absolute left-1/2 top-1/2 h-[48vmin] w-[48vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-soft/10" />
      <div className="absolute left-1/2 top-1/2 h-[22vmin] w-[22vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ice/20" />
    </div>
  );
}
