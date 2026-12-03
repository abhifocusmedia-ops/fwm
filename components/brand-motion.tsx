// Decorative, CSS-driven motion: no loading dependency or client-side timer.
export function BrandEntrance() {
  return (
    <div className="fwm-entrance" aria-hidden="true">
      <div className="fwm-entrance-mark">
        <svg viewBox="0 0 360 220" fill="none" className="fwm-entrance-outline">
          <path
            pathLength="1"
            d="M20 76V20H106 M254 20H340V76 M340 144V200H254 M106 200H20V144"
          />
        </svg>
        
        <img
          src="/images/fwm-logo.png"
          alt=""
          fetchPriority="high"
          width={333}
          height={131}
        />
        <span className="fwm-entrance-line" />
      </div>
    </div>
  );
}
