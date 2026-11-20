/** "(↩) PREVIOUS" from the prototype. */
export function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="back-btn" onClick={onClick}>
      <span className="back-btn__icon" aria-hidden>↩</span>
      {label}
    </button>
  );
}
