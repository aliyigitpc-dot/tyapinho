import './PulseLine.css';

export default function PulseLine({ variant = 'divider' }) {
  return (
    <div className={`pulse-line pulse-line--${variant}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="pulse-line__svg"
      >
        <path
          d="M0,30 L280,30 L310,30 L330,8 L352,52 L374,4 L396,30 L430,30 L900,30 L925,30 L945,10 L965,50 L985,4 L1005,30 L1040,30 L1200,30"
          fill="none"
        />
      </svg>
    </div>
  );
}
