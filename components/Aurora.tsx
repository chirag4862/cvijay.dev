// Animated aurora / gradient-mesh background. Pure CSS (no deps, near-zero weight),
// fixed behind everything, frozen under prefers-reduced-motion via globals.css.
export function Aurora() {
  return (
    <div className="aurora" aria-hidden>
      <div className="aurora-blob aurora-1" />
      <div className="aurora-blob aurora-2" />
      <div className="aurora-blob aurora-3" />
    </div>
  );
}
