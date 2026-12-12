// Top-down half court, drawn to scale (1 unit = 1 inch / 1.2).
// The ball drops through the hoop once when the page loads.
export default function Court() {
  return (
    <svg className="court" viewBox="0 0 500 470" role="img" aria-label="Half-court diagram">
      <rect className="court-paint" x="0" y="0" width="500" height="470" />
      <rect className="court-key" x="170" y="0" width="160" height="190" />

      <g className="court-lines">
        {/* Baseline, sidelines, half-court line */}
        <rect x="2" y="2" width="496" height="466" />
        {/* Key */}
        <rect x="170" y="0" width="160" height="190" />
        {/* Free-throw circle: solid top half, dashed bottom half */}
        <path d="M190 190 A60 60 0 0 0 310 190" />
        <path className="dashed" d="M190 190 A60 60 0 0 1 310 190" />
        {/* Three-point line */}
        <path d="M30 0 V142 A237.5 237.5 0 0 0 470 142 V0" />
        {/* Restricted area */}
        <path d="M210 52.5 A40 40 0 0 0 290 52.5" />
        {/* Centre circle */}
        <path d="M190 470 A60 60 0 0 1 310 470" />
      </g>

      {/* Backboard and rim */}
      <line className="backboard" x1="220" y1="40" x2="280" y2="40" />
      <circle className="rim" cx="250" cy="52.5" r="9" />

      {/* Ball */}
      <g className="ball">
        <circle cx="250" cy="52.5" r="13" />
        <path d="M237 52.5 H263 M250 39.5 V65.5 M241 43 Q248 52.5 241 62 M259 43 Q252 52.5 259 62" />
      </g>
    </svg>
  );
}
