/**
 * Background decorations drawn from the flooring trade. Every piece is aria-hidden, sits behind
 * its section's content (place it inside a `.deco-host` section) and draws in `currentColor`, so
 * the caller sets colour and strength with Tailwind text and opacity utilities.
 */

const deco = 'deco';

/** A pencilled measure-day floor plan: walls, door swing, window, board direction and dimensions. */
export function FloorPlanSketch({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 440"
      className={`${deco} ${className}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      {/* Outer and inner wall lines, with a doorway gap on the bottom wall */}
      <path d="M150 360H50V50h460v310H230" strokeWidth="3.5" />
      <path d="M150 352H58V58h444v294H230" strokeWidth="1.2" />
      {/* Internal wall between living and hall */}
      <path d="M330 58v150M338 58v150" strokeWidth="1.4" />
      {/* Door leaf and swing */}
      <path d="M150 360V280" strokeWidth="2" />
      <path d="M150 280a80 80 0 0 1 80 80" strokeWidth="1" strokeDasharray="5 5" />
      {/* Window on the north wall */}
      <path d="M120 44h150v12H120zM120 50h150" strokeWidth="1.2" />
      {/* Boards running the length of the living room, staggered joints */}
      <g strokeWidth="0.9" strokeOpacity="0.7">
        {[80, 102, 124, 146, 168, 190, 212, 234, 256, 278, 300, 322].map(y => (
          <path key={y} d={`M64 ${y}H322`} />
        ))}
        {[
          [120, 80], [240, 102], [180, 124], [92, 146], [270, 168], [150, 190],
          [210, 212], [110, 234], [290, 256], [170, 278], [236, 300], [130, 322],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y}v22`} />
        ))}
      </g>
      {/* Moisture test points pencilled on the slab */}
      <g strokeWidth="1.3">
        <path d="M400 270l14 14M414 270l-14 14" />
        <circle cx="407" cy="277" r="14" strokeDasharray="3 4" />
        <path d="M455 150l10 10M465 150l-10 10" />
      </g>
      {/* Dimension lines with architect ticks */}
      <g strokeWidth="1.1">
        <path d="M50 22h460M50 14v16M510 14v16M44 28l12-12M504 28l12-12" />
        <path d="M540 50v310M532 50h16M532 360h16M534 56l12-12M534 366l12-12" />
        <path d="M50 392h280M50 384v16M330 384v16M44 398l12-12M324 398l12-12" />
      </g>
      <g fill="currentColor" stroke="none" fontFamily="var(--font-stencil)" fontWeight="700" letterSpacing="2">
        <text x="280" y="16" fontSize="15" textAnchor="middle">5200</text>
        <text x="566" y="210" fontSize="15" textAnchor="middle" transform="rotate(90 566 210)">3600</text>
        <text x="190" y="420" fontSize="13" textAnchor="middle">2800</text>
        <text x="190" y="215" fontSize="18" textAnchor="middle">LIVING</text>
        <text x="420" y="130" fontSize="15" textAnchor="middle">HALL</text>
        <text x="432" y="310" fontSize="12">12%</text>
      </g>
      {/* North arrow */}
      <g strokeWidth="1.4">
        <circle cx="596" cy="402" r="16" />
        <path d="M596 380v44M590 392l6-12 6 12" />
      </g>
    </svg>
  );
}

/** Crate marks stencilled onto the side of a delivery crate of boards. */
export function CrateMarks({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 320"
      className={`${deco} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor" fontFamily="var(--font-stencil)" fontWeight="700">
        <text x="10" y="150" fontSize="168" letterSpacing="6">J&amp;J</text>
        <text x="16" y="208" fontSize="36" letterSpacing="9">LOT 07 · 14.5 M²</text>
        <text x="16" y="296" fontSize="28" letterSpacing="8">THIS WAY UP</text>
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="square">
        <path d="M330 300v-60M312 258l18-20 18 20" />
        <path d="M380 300v-60M362 258l18-20 18 20" />
        <rect x="4" y="226" width="420" height="90" strokeDasharray="22 10" strokeWidth="4" />
      </g>
    </svg>
  );
}

/** A chalk line snapped across a band, with its end nails. Stretches to the box it is given. */
export function ChalkSnap({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 160"
      preserveAspectRatio="none"
      className={`${deco} ${className}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <path
        d="M0 140L1200 24"
        strokeWidth="3"
        strokeDasharray="70 3 24 2 110 5 40 2 90 4"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M0 143L1200 27"
        strokeWidth="1.5"
        strokeOpacity="0.5"
        strokeDasharray="12 9 30 14 6 10"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M0 136L1200 20"
        strokeWidth="1"
        strokeOpacity="0.35"
        strokeDasharray="4 16 9 21"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Dashed cut lines for the two sample sizes in the satchel, pencilled with their dimensions. */
export function OffcutOutlines({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 340"
      className={`${deco} ${className}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
    >
      <g transform="rotate(-6 120 160)">
        <rect x="20" y="90" width="200" height="150" strokeWidth="2" strokeDasharray="10 7" />
        <path d="M20 262h200M20 254v16M220 254v16" strokeWidth="1.2" />
        <path d="M244 90v150M236 90h16M236 240h16" strokeWidth="1.2" />
        <path d="M40 110h160M40 130h160M40 150h160M40 170h160M40 190h160M40 210h160" strokeWidth="0.8" strokeOpacity="0.5" />
      </g>
      <g transform="rotate(5 420 160)">
        <rect x="300" y="30" width="250" height="250" strokeWidth="2" strokeDasharray="10 7" />
        <path d="M300 302h250M300 294v16M550 294v16" strokeWidth="1.2" />
        {Array.from({ length: 11 }, (_, row) => (
          <path
            key={row}
            d={`M316 ${52 + row * 21}h218`}
            strokeWidth="2.4"
            strokeDasharray="2 5"
            strokeOpacity="0.45"
          />
        ))}
      </g>
      <g fill="currentColor" stroke="none" fontFamily="var(--font-stencil)" fontWeight="700" letterSpacing="2">
        <text x="98" y="300" fontSize="15" transform="rotate(-6 120 160)">200</text>
        <text x="272" y="172" fontSize="15" transform="rotate(84 272 172)">150</text>
        <text x="404" y="336" fontSize="15" transform="rotate(5 420 160)">250 × 250</text>
      </g>
    </svg>
  );
}
