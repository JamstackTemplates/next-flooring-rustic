import type { FloorLook, Material, RoomType } from '../../content/floors';
import type { LayPattern } from '../../content/rooms';
import { FloorLookDefs, LOOK_PALETTE } from './floor-looks';
import { RoomDrawingArt } from './room-drawing';

/** Abstract timber board-end growth-ring mark (no letters). Used in wordmark & print. */
export function BoardEndMark({ className = 'h-9 w-9 shrink-0' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={`print-board-mark ${className}`}>
      {/* Board shadow */}
      <rect x="6" y="13" width="38" height="26" rx="3" fill="var(--text)" opacity="0.16" />
      {/* Board end-grain face */}
      <rect
        x="4"
        y="10"
        width="40"
        height="28"
        rx="3"
        fill="var(--kraft)"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      {/* Top chamfer sheen */}
      <line x1="7" y1="12.5" x2="41" y2="12.5" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
      {/* Growth-ring arcs */}
      <path d="M5 19 C16 14 28 13.5 43 18.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.82" />
      <path d="M5 24.5 C17 19.5 30 19.5 43 24.5" fill="none" stroke="var(--ochre)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7 30.5 C18 25.5 30 25.5 41 30.5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" opacity="0.78" />
      <path d="M13 38 C18 31 30 31 35 38" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="24" cy="34.5" r="2.1" fill="var(--ochre)" />
    </svg>
  );
}

/**
 * Editorial architectural interior for the signature peg-rail floor swap.
 * One-point perspective living room with limewashed plaster walls, picture-rail moulding,
 * tall timber-sash casement window with draped linen curtain & eucalyptus foliage outside,
 * terracotta potted olive tree, slatted timber bench with linen cushion, ceramic vase & books,
 * framed botanical print, warm ceramic wall sconce, cast furniture shadows, and sunlight beams
 * falling across the active floor pattern.
 */
export function HeroRoomSvg({
  look,
  material,
  waveKey,
  prefix = 'hero-room',
}: {
  look: FloorLook;
  material: Material;
  waveKey: number;
  prefix?: string;
}) {
  const palette = LOOK_PALETTE[look];
  const isCarpet = material === 'carpet';
  const isHerringbone = look.includes('herringbone');
  const isTile = look === 'vinyl-stone';

  return (
    <svg
      viewBox="0 0 760 440"
      role="img"
      aria-label={`Architectural showroom room with ${palette.label} laid across the floor`}
      className="block h-auto w-full select-none"
    >
      <FloorLookDefs prefix={prefix} />
      <defs>
        <clipPath id={`${prefix}-floor-clip`}>
          <polygon points="0,440 760,440 652,256 108,256" />
        </clipPath>
        <linearGradient id={`${prefix}-back-wall`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--surface)" />
          <stop offset="65%" stopColor="var(--bg)" />
          <stop offset="100%" stopColor="var(--bg)" />
        </linearGradient>
        <linearGradient id={`${prefix}-side-left`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--bg)" />
          <stop offset="100%" stopColor="var(--line)" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id={`${prefix}-side-right`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="var(--bg)" />
          <stop offset="100%" stopColor="var(--line)" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id={`${prefix}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
          <stop offset="65%" stopColor="var(--surface)" stopOpacity="0.85" />
          <stop offset="100%" stopColor="var(--kraft)" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${prefix}-sunbeam`} x1="0.2" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#FFF7E6" stopOpacity="0.26" />
          <stop offset="70%" stopColor="#FFF7E6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FFF7E6" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${prefix}-sconce-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--ochre)" stopOpacity="0.36" />
          <stop offset="60%" stopColor="var(--ochre)" stopOpacity="0.1" />
          <stop offset="100%" stopColor="var(--ochre)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${prefix}-floor-depth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#140E0A" stopOpacity="0.24" />
          <stop offset="28%" stopColor="#140E0A" stopOpacity="0.04" />
          <stop offset="78%" stopColor="#140E0A" stopOpacity="0" />
          <stop offset="100%" stopColor="#140E0A" stopOpacity="0.12" />
        </linearGradient>
      </defs>

      {/* Ceiling with soft architectural shadow */}
      <polygon points="0,0 760,0 652,58 108,58" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.8" />
      <polygon points="0,0 760,0 652,58 108,58" fill="var(--text)" opacity="0.03" />

      {/* Left & right perspective walls */}
      <polygon points="0,0 108,58 108,256 0,440" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.8" />
      <polygon points="0,0 108,58 108,256 0,440" fill={`url(#${prefix}-side-left)`} />
      <polygon points="760,0 652,58 652,256 760,440" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.8" />
      <polygon points="760,0 652,58 652,256 760,440" fill={`url(#${prefix}-side-right)`} />

      {/* Back limewashed plaster wall */}
      <rect x="108" y="58" width="544" height="198" fill={`url(#${prefix}-back-wall)`} stroke="var(--text)" strokeWidth="1.8" />

      {/* Architectural cornice & picture rail moulding */}
      <line x1="108" y1="70" x2="652" y2="70" stroke="var(--line)" strokeWidth="1.2" opacity="0.8" />
      <line x1="0" y1="22" x2="108" y2="70" stroke="var(--line)" strokeWidth="1.1" opacity="0.7" />
      <line x1="760" y1="22" x2="652" y2="70" stroke="var(--line)" strokeWidth="1.1" opacity="0.7" />
      {/* Subtle dado / plaster wall division */}
      <line x1="108" y1="196" x2="652" y2="196" stroke="var(--line)" strokeWidth="1" opacity="0.55" />

      {/* Tall timber-mullioned casement window (left-centre of back wall) */}
      <g transform="translate(158, 82)">
        {/* Soft recessed shadow around window frame */}
        <rect x="-4" y="-3" width="160" height="136" fill="var(--text)" opacity="0.08" />
        {/* Outer timber architrave */}
        <rect x="0" y="0" width="152" height="128" fill="var(--kraft)" stroke="var(--text)" strokeWidth="2" />
        {/* Inner sash opening */}
        <rect x="9" y="9" width="134" height="110" fill={`url(#${prefix}-sky)`} stroke="var(--text)" strokeWidth="1.5" />
        {/* Layered hills & eucalyptus garden silhouette outside */}
        <path d="M9 88 Q48 76 86 85 T143 81 L143 119 L9 119 Z" fill="var(--accent)" opacity="0.18" />
        <path d="M9 98 Q56 91 102 97 T143 94 L143 119 L9 119 Z" fill="var(--accent)" opacity="0.28" />
        <path d="M116 119 C114 96 119 72 126 52 M122 84 C112 76 108 69 106 62 M123 72 C131 66 135 60 138 54" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
        {/* Six-pane French mullions */}
        <line x1="76" y1="9" x2="76" y2="119" stroke="var(--text)" strokeWidth="2.2" />
        <line x1="9" y1="48" x2="143" y2="48" stroke="var(--text)" strokeWidth="1.8" />
        <line x1="9" y1="84" x2="143" y2="84" stroke="var(--text)" strokeWidth="1.8" />
        {/* Draped natural linen curtain on left side of window */}
        <path d="M2 2 L40 2 C34 44 26 88 30 132 L2 132 Z" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.5" />
        <path d="M12 4 C9 46 8 86 11 130 M23 4 C20 46 18 86 21 130" fill="none" stroke="var(--line)" strokeWidth="1.1" />
        {/* Curtain rod & brass finials */}
        <line x1="-10" y1="-4" x2="162" y2="-4" stroke="var(--text)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="-11" cy="-4" r="3" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.2" />
        <circle cx="163" cy="-4" r="3" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.2" />
        {/* Deep moulded timber sill */}
        <rect x="-7" y="128" width="166" height="9" rx="1.5" fill="var(--kraft)" stroke="var(--text)" strokeWidth="1.9" />
        <line x1="-5" y1="130.5" x2="157" y2="130.5" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
      </g>

      {/* Framed architectural & botanical gallery print on back wall */}
      <g transform="translate(362, 86)">
        <rect x="3" y="4" width="84" height="92" fill="var(--text)" opacity="0.1" />
        <rect x="0" y="0" width="84" height="92" fill="var(--kraft)" stroke="var(--text)" strokeWidth="1.9" />
        <rect x="7" y="7" width="70" height="78" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.1" />
        <rect x="14" y="14" width="56" height="64" fill="var(--bg)" stroke="var(--line)" strokeWidth="0.9" />
        {/* Minimalist arched botanical ink study */}
        <path d="M26 70 C30 48 40 34 54 24" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M40 44 C48 42 54 38 59 33 M33 54 C27 49 24 43 23 36 M45 36 C43 29 45 24 48 20" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="56" cy="24" r="2.2" fill="var(--ochre)" />
      </g>

      {/* Warm ceramic wall sconce (right of frame — adds cosy lamp glow in dark mode) */}
      <g transform="translate(502, 118)">
        <circle cx="0" cy="0" r="46" fill={`url(#${prefix}-sconce-glow)`} />
        <rect x="-4" y="8" width="8" height="14" rx="2" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.4" />
        <path d="M-12 8 L12 8 L8 -10 L-8 -10 Z" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.6" />
        <line x1="-10" y1="6" x2="10" y2="6" stroke="var(--ochre)" strokeWidth="1.5" opacity="0.8" />
      </g>

      {/* Tall woven mirror / arch panel on right back wall */}
      <g transform="translate(546, 92)">
        <path d="M0 156 L0 36 A36 36 0 0 1 72 36 L72 156 Z" fill="var(--kraft)" stroke="var(--text)" strokeWidth="1.9" />
        <path d="M6 156 L6 38 A30 30 0 0 1 66 38 L66 156 Z" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.2" />
        {/* Soft diagonal glass reflection */}
        <path d="M12 68 L56 26 M12 96 L64 46" stroke="var(--accent)" strokeWidth="6" strokeOpacity="0.1" />
      </g>

      {/* Moulded skirting board along back & side walls */}
      <rect x="108" y="242" width="544" height="14" fill="var(--skirting)" stroke="var(--text)" strokeWidth="1.7" />
      <line x1="108" y1="246" x2="652" y2="246" stroke="var(--text)" strokeWidth="0.8" opacity="0.35" />
      <polygon points="0,414 108,242 108,256 0,440" fill="var(--skirting)" stroke="var(--text)" strokeWidth="1.7" />
      <polygon points="760,414 652,242 652,256 760,440" fill="var(--skirting)" stroke="var(--text)" strokeWidth="1.7" />

      {/* Floor trapezoid filled with active floor look */}
      <g key={waveKey} className="floor-wave" clipPath={`url(#${prefix}-floor-clip)`}>
        <polygon points="0,440 760,440 652,256 108,256" fill={`url(#${prefix}-${look})`} />

        {/* One-point perspective lay lines so planks/tiles converge into real room depth */}
        {!isCarpet && !isHerringbone && !isTile ? (
          <g stroke={palette.dark} strokeWidth="1.15" opacity="0.52">
            {[-260, -165, -75, 15, 105, 195, 285, 375, 465, 555, 645, 735, 825, 920].map(x => (
              <line key={x} x1={x} y1={440} x2={380 + (x - 380) * 0.42} y2={256} />
            ))}
            <line x1="80" y1="294" x2="680" y2="294" strokeDasharray="36 74 28 62" />
            <line x1="48" y1="344" x2="712" y2="344" strokeDasharray="58 92 40 80" />
            <line x1="18" y1="398" x2="742" y2="398" strokeDasharray="44 106 64 78" />
          </g>
        ) : null}

        {isTile ? (
          <g stroke={palette.dark} strokeWidth="1.25" opacity="0.58">
            {[-180, -40, 100, 240, 380, 520, 660, 800, 940].map(x => (
              <line key={x} x1={x} y1={440} x2={380 + (x - 380) * 0.44} y2={256} />
            ))}
            <line x1="82" y1="286" x2="678" y2="286" />
            <line x1="58" y1="324" x2="702" y2="324" />
            <line x1="30" y1="374" x2="730" y2="374" />
          </g>
        ) : null}

        {isHerringbone ? (
          <g stroke={palette.dark} strokeWidth="0.95" opacity="0.38">
            <line x1="380" y1="256" x2="380" y2="440" strokeDasharray="6 6" />
            <line x1="224" y1="256" x2="124" y2="440" />
            <line x1="536" y1="256" x2="636" y2="440" />
          </g>
        ) : null}

        {/* Angled warm daylight pool cast from the casement window across the floor */}
        <polygon points="168,256 306,256 238,390 58,390" fill={`url(#${prefix}-sunbeam)`} />
        {/* Faint window mullion shadow across sunlight pool */}
        <line x1="236" y1="256" x2="152" y2="390" stroke="#140E0A" strokeWidth="2.5" opacity="0.06" />
        <line x1="126" y1="312" x2="278" y2="312" stroke="#140E0A" strokeWidth="2" opacity="0.05" />

        {/* Room depth & perimeter shadow */}
        <polygon points="0,440 760,440 652,256 108,256" fill={`url(#${prefix}-floor-depth)`} />

        {/* Soft cast floor shadows under bench & planter */}
        <ellipse cx="424" cy="274" rx="112" ry="11" fill="#140E0A" opacity="0.26" />
        <ellipse cx="132" cy="282" rx="34" ry="8" fill="#140E0A" opacity="0.24" />

        {/* Subtle carpenter's ochre chalk snap-line across foreground */}
        <line
          x1="40"
          y1="418"
          x2="720"
          y2="418"
          stroke="var(--ochre)"
          strokeWidth="1.4"
          strokeDasharray="12 6"
          opacity="0.65"
        />
      </g>

      {/* Handcrafted slatted timber bench resting on the floor (drawn above floor so legs sit cleanly!) */}
      <g transform="translate(318, 200)">
        {/* Splayed tapered legs */}
        <polygon points="16,14 27,14 20,72 11,72" fill="var(--kraft-deep)" stroke="var(--text)" strokeWidth="1.8" />
        <polygon points="196,14 185,14 192,72 201,72" fill="var(--kraft-deep)" stroke="var(--text)" strokeWidth="1.8" />
        {/* Lower timber stretcher shelf */}
        <rect x="20" y="44" width="172" height="7" rx="1" fill="var(--kraft-deep)" stroke="var(--text)" strokeWidth="1.5" />
        {/* Bench seat apron */}
        <rect x="0" y="0" width="212" height="15" rx="2" fill="var(--kraft)" stroke="var(--text)" strokeWidth="2" />
        <line x1="5" y1="4" x2="207" y2="4" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="8" y1="10" x2="204" y2="10" stroke="var(--text)" strokeWidth="0.9" opacity="0.32" />
        {/* Soft juniper linen cushion */}
        <path d="M18 -2 Q18 -22 32 -22 L70 -22 Q82 -22 82 -2 Z" fill="var(--accent)" stroke="var(--text)" strokeWidth="1.7" />
        <path d="M26 -14 Q50 -17 74 -14" fill="none" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.2" />
        {/* Stacked architecture books */}
        <rect x="94" y="-8" width="44" height="8" rx="1" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.4" />
        <rect x="98" y="-15" width="38" height="7" rx="1" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.4" />
        {/* Stoneware vase with eucalyptus sprigs */}
        <path d="M150 -1 C146 -10 147 -22 153 -26 L161 -26 C167 -22 168 -10 164 -1 Z" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.6" />
        <path d="M157 -26 C155 -38 150 -46 144 -52 M157 -26 C160 -40 166 -48 172 -53" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="146" cy="-46" r="3" fill="var(--accent)" opacity="0.85" />
        <circle cx="168" cy="-46" r="3.2" fill="var(--accent)" opacity="0.85" />
        <circle cx="158" cy="-42" r="2.8" fill="var(--accent)" opacity="0.75" />
        {/* Draped wool throw with fringe over right end */}
        <path d="M174 -3 L198 -3 L200 32 L182 32 Z" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.5" />
        <path d="M184 32 L184 37 M189 32 L189 37 M194 32 L194 37 M198 32 L198 37" stroke="var(--text)" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Potted olive / eucalyptus tree in terracotta planter (left foreground corner) */}
      <g transform="translate(106, 152)">
        {/* Slender woody trunk & branches */}
        <path d="M24 88 C24 62 21 44 26 18 M24 58 C14 48 9 38 6 26 M25 46 C34 36 42 30 48 20" fill="none" stroke="var(--text)" strokeWidth="2.1" strokeLinecap="round" />
        {/* Layered organic foliage clusters */}
        <ellipse cx="10" cy="30" rx="13" ry="7" transform="rotate(-24 10 30)" fill="var(--accent)" stroke="var(--text)" strokeWidth="1.4" />
        <ellipse cx="42" cy="24" rx="14" ry="7" transform="rotate(20 42 24)" fill="var(--accent)" stroke="var(--text)" strokeWidth="1.4" />
        <ellipse cx="26" cy="14" rx="15" ry="8" fill="var(--accent)" stroke="var(--text)" strokeWidth="1.4" />
        <ellipse cx="16" cy="46" rx="11" ry="6" transform="rotate(-14 16 46)" fill="var(--accent)" opacity="0.9" stroke="var(--text)" strokeWidth="1.3" />
        <ellipse cx="38" cy="40" rx="11" ry="6" transform="rotate(14 38 40)" fill="var(--accent)" opacity="0.9" stroke="var(--text)" strokeWidth="1.3" />
        {/* Terracotta pot */}
        <path d="M7 88 L41 88 L36 128 Q35 132 30 132 L18 132 Q13 132 12 128 Z" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.8" />
        <rect x="4" y="82" width="40" height="8" rx="2" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.8" />
        <path d="M12 96 L15 124" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Crisp outer room floor frame */}
      <polygon points="0,440 760,440 652,256 108,256" fill="none" stroke="var(--text)" strokeWidth="2" />
    </svg>
  );
}

/**
 * Bevelled hanging sample board or overlocked carpet square on braided twine & turned wooden peg.
 * Shows realistic engineered core laminations on timber/vinyl boards and cast wall shadow.
 */
export function SampleBoardArt({
  look,
  material,
  idPrefix = 'sb',
  compact = false,
}: {
  look: FloorLook;
  material: Material;
  idPrefix?: string;
  compact?: boolean;
}) {
  const isCarpet = material === 'carpet';
  const w = compact ? 64 : 136;
  const h = compact ? 88 : 172;
  const prefix = `${idPrefix}-${look}`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true" className="block h-auto w-full overflow-visible">
      <FloorLookDefs prefix={prefix} />

      {/* Turned timber peg with drop shadow */}
      <circle cx={w / 2 + 1.5} cy={compact ? 9.5 : 13} r={compact ? 4.5 : 6.8} fill="var(--text)" opacity="0.22" />
      <circle cx={w / 2} cy={compact ? 8 : 11} r={compact ? 4.5 : 6.8} fill="var(--peg-rail)" stroke="var(--text)" strokeWidth="1.9" />
      <circle cx={w / 2 - 1.2} cy={compact ? 6.8 : 9.2} r={compact ? 1.2 : 1.8} fill="#FFFFFF" opacity="0.32" />

      {/* Natural twine loop */}
      <path
        d={`M${w / 2 - 2} ${compact ? 11 : 16} C${w / 2 - 4} ${compact ? 18 : 29} ${w / 2 - (compact ? 6 : 12)} ${compact ? 22 : 34} ${w / 2 - (compact ? 4 : 8)} ${compact ? 29 : 46} M${w / 2 + 2} ${compact ? 11 : 16} C${w / 2 + 4} ${compact ? 18 : 29} ${w / 2 + (compact ? 6 : 12)} ${compact ? 22 : 34} ${w / 2 + (compact ? 4 : 8)} ${compact ? 29 : 46}`}
        fill="none"
        stroke="var(--text)"
        strokeWidth={compact ? 1.5 : 1.8}
        strokeLinecap="round"
      />

      {/* Soft cast wall shadow behind board */}
      <rect
        x={compact ? 10 : 17}
        y={compact ? 26 : 42}
        width={w - (compact ? 14 : 24)}
        height={h - (compact ? 30 : 48)}
        rx="3"
        fill="var(--text)"
        opacity="0.16"
      />

      {isCarpet ? (
        <g>
          {/* Plush carpet square */}
          <rect
            x={compact ? 6 : 11}
            y={compact ? 23 : 37}
            width={w - (compact ? 12 : 22)}
            height={h - (compact ? 29 : 47)}
            rx="4"
            fill={`url(#${prefix}-${look})`}
            stroke="var(--text)"
            strokeWidth="2"
          />
          {/* Overlocked yarn-stitched border */}
          <rect
            x={compact ? 9 : 16}
            y={compact ? 26 : 42}
            width={w - (compact ? 18 : 32)}
            height={h - (compact ? 35 : 57)}
            rx="2.5"
            fill="none"
            stroke="var(--text)"
            strokeWidth="1.2"
            strokeDasharray="3.5 2.5"
            opacity="0.58"
          />
        </g>
      ) : (
        <g>
          {/* Side/bottom 3D board edge showing multi-ply / rigid core thickness */}
          <rect
            x={compact ? 9 : 16}
            y={compact ? 25 : 41}
            width={w - (compact ? 14 : 24)}
            height={h - (compact ? 30 : 48)}
            rx="2.5"
            fill="var(--kraft-deep)"
            stroke="var(--text)"
            strokeWidth="1.7"
          />
          {/* Main sample board face */}
          <rect
            x={compact ? 6 : 11}
            y={compact ? 22 : 36}
            width={w - (compact ? 14 : 24)}
            height={h - (compact ? 30 : 48)}
            rx="2.5"
            fill={`url(#${prefix}-${look})`}
            stroke="var(--text)"
            strokeWidth="2"
          />
          {/* Subtle top-left bevel sheen */}
          <line
            x1={compact ? 8 : 14}
            y1={compact ? 24 : 39}
            x2={w - (compact ? 10 : 16)}
            y2={compact ? 24 : 39}
            stroke="#FFFFFF"
            strokeOpacity="0.32"
            strokeWidth="1.2"
          />
        </g>
      )}

      {/* Brass-grommet reinforced drilled eyelet */}
      <circle
        cx={w / 2}
        cy={compact ? 31 : 49}
        r={compact ? 4 : 6}
        fill="var(--ochre)"
        stroke="var(--text)"
        strokeWidth="1.3"
      />
      <circle
        cx={w / 2}
        cy={compact ? 31 : 49}
        r={compact ? 2.2 : 3.4}
        fill="var(--bg)"
        stroke="var(--text)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * Dimensional isometric architectural cutaway block showing the four layers underfoot
 * for timber, vinyl, and carpet (labels remain in live HTML beside the art).
 */
export function UnderfootCutawayArt({ material }: { material: Material }) {
  const prefix = `cut-${material}`;
  const topLook: FloorLook =
    material === 'timber'
      ? 'gum-warm'
      : material === 'vinyl'
        ? 'vinyl-oak-light'
        : 'carpet-loop';

  return (
    <svg
      viewBox="0 0 280 186"
      role="img"
      aria-label={`Dimensional cutaway showing the installation layers under ${material} flooring`}
      className="block h-auto w-full"
    >
      <FloorLookDefs prefix={prefix} />

      {/* Soft ground shadow */}
      <polygon points="18,176 236,176 266,154 48,154" fill="var(--text)" opacity="0.1" />

      {/* Layer 4 (Bottom): Subfloor (timber joists or concrete slab) */}
      <g>
        {/* Front face */}
        <rect
          x="14"
          y="124"
          width="216"
          height="42"
          fill={material === 'timber' ? '#C7A97C' : '#9B9890'}
          stroke="var(--text)"
          strokeWidth="1.9"
        />
        {/* Right isometric depth face */}
        <polygon
          points="230,124 260,104 260,146 230,166"
          fill={material === 'timber' ? '#A8895C' : '#7E7B74'}
          stroke="var(--text)"
          strokeWidth="1.9"
        />
        {material === 'timber' ? (
          <>
            {/* Dimensional joists inside subfloor */}
            <rect x="34" y="132" width="26" height="34" fill="#9A7245" stroke="var(--text)" strokeWidth="1.6" />
            <rect x="108" y="132" width="26" height="34" fill="#9A7245" stroke="var(--text)" strokeWidth="1.6" />
            <rect x="182" y="132" width="26" height="34" fill="#9A7245" stroke="var(--text)" strokeWidth="1.6" />
            <path d="M38 142 L56 142 M112 146 L130 146 M186 140 L204 140" stroke="#5C3C1E" strokeWidth="1" opacity="0.6" />
          </>
        ) : (
          <g fill="var(--text)" opacity="0.35">
            <circle cx="38" cy="138" r="2.1" />
            <circle cx="68" cy="152" r="1.5" />
            <circle cx="104" cy="136" r="2.2" />
            <circle cx="144" cy="154" r="1.7" />
            <circle cx="182" cy="140" r="2" />
            <circle cx="212" cy="150" r="1.6" />
          </g>
        )}
      </g>

      {/* Layer 3: Damp-proof membrane / moisture barrier */}
      <g>
        <rect x="14" y="110" width="216" height="14" fill="var(--accent)" stroke="var(--text)" strokeWidth="1.8" />
        <polygon points="230,110 260,90 260,104 230,124" fill="var(--accent-hover)" stroke="var(--text)" strokeWidth="1.8" />
        <line x1="22" y1="117" x2="222" y2="117" stroke="#FFFFFF" strokeWidth="1.1" strokeDasharray="8 6" opacity="0.6" />
      </g>

      {/* Layer 2: Acoustic underlay / high-density foam / adhesive bed */}
      <g>
        <rect
          x="14"
          y="84"
          width="216"
          height="26"
          fill={material === 'carpet' ? '#D99A5A' : '#E5D5B8'}
          stroke="var(--text)"
          strokeWidth="1.8"
        />
        <polygon
          points="230,84 260,64 260,90 230,110"
          fill={material === 'carpet' ? '#B87C40' : '#C9B594'}
          stroke="var(--text)"
          strokeWidth="1.8"
        />
        {/* Waffle / foam texture */}
        <path
          d="M22 97 Q34 89 46 97 T70 97 T94 97 T118 97 T142 97 T166 97 T190 97 T222 97"
          fill="none"
          stroke="var(--text)"
          strokeWidth="1.2"
          opacity="0.45"
        />
      </g>

      {/* Layer 1 (Top): Finished floor surface with isometric top plane */}
      <g>
        {/* Top surface plane */}
        <polygon
          points="14,56 44,36 260,36 230,56"
          fill={`url(#${prefix}-${topLook})`}
          stroke="var(--text)"
          strokeWidth="1.9"
        />
        {/* Front profile edge */}
        <rect
          x="14"
          y="56"
          width="216"
          height="28"
          fill={`url(#${prefix}-${topLook})`}
          stroke="var(--text)"
          strokeWidth="1.9"
        />
        {/* Right side thickness edge */}
        <polygon
          points="230,56 260,36 260,64 230,84"
          fill="var(--kraft-deep)"
          stroke="var(--text)"
          strokeWidth="1.9"
        />
        {/* Subtle top highlight */}
        <line x1="17" y1="57.5" x2="227" y2="57.5" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.1" />
      </g>

      {/* Architectural callout bracket on right */}
      <line x1="270" y1="36" x2="270" y2="146" stroke="var(--ochre)" strokeWidth="1.5" />
      <line x1="265" y1="36" x2="274" y2="36" stroke="var(--ochre)" strokeWidth="1.5" />
      <line x1="265" y1="146" x2="274" y2="146" stroke="var(--ochre)" strokeWidth="1.5" />
    </svg>
  );
}

export { RoomDrawingArt };

/** Snapped ochre chalk line divider with organic chalk-dust puffs. */
export function ChalkLineDivider({ className = 'my-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 18" aria-hidden="true" className={`block h-4 w-full ${className}`} preserveAspectRatio="none">
      <line x1="0" y1="9" x2="600" y2="9" stroke="var(--ochre)" strokeWidth="2.1" strokeDasharray="18 4 8 3 4 3" />
      <line x1="12" y1="10.5" x2="588" y2="10.5" stroke="var(--ochre)" strokeWidth="0.9" strokeDasharray="32 14" opacity="0.4" />
      <circle cx="84" cy="9" r="3" fill="var(--ochre)" opacity="0.45" />
      <circle cx="91" cy="6" r="1.4" fill="var(--ochre)" opacity="0.35" />
      <circle cx="78" cy="12" r="1.6" fill="var(--ochre)" opacity="0.3" />
      <circle cx="520" cy="9" r="2.5" fill="var(--ochre)" opacity="0.4" />
      <circle cx="527" cy="6.5" r="1.3" fill="var(--ochre)" opacity="0.3" />
    </svg>
  );
}

/** Brass-and-kraft steel tape-measure strip with centimetre ticks and generic numerals. */
export function TapeMeasureStrip({
  orientation = 'horizontal',
  className = '',
}: {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}) {
  if (orientation === 'vertical') {
    return (
      <svg
        viewBox="0 0 44 360"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`block w-11 shrink-0 ${className}`}
      >
        <rect x="2" y="2" width="40" height="356" rx="3" fill="var(--kraft)" stroke="var(--text)" strokeWidth="2" />
        <rect x="4" y="4" width="6" height="352" fill="#FFFFFF" opacity="0.18" />
        <line x1="10" y1="2" x2="10" y2="358" stroke="var(--ochre)" strokeWidth="1.5" opacity="0.72" />
        {Array.from({ length: 35 }).map((_, i) => {
          const y = 12 + i * 10;
          const major = i % 5 === 0;
          return (
            <line
              key={i}
              x1="42"
              y1={y}
              x2={major ? 20 : 31}
              y2={y}
              stroke="var(--text)"
              strokeWidth={major ? 1.8 : 1.1}
            />
          );
        })}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 800 38" aria-hidden="true" className={`block h-9 w-full ${className}`} preserveAspectRatio="none">
      <rect x="1" y="2" width="798" height="34" rx="2" fill="var(--kraft)" stroke="var(--text)" strokeWidth="2" />
      <rect x="3" y="4" width="794" height="5" fill="#FFFFFF" opacity="0.2" />
      <line x1="1" y1="30" x2="799" y2="30" stroke="var(--ochre)" strokeWidth="1.6" opacity="0.75" />
      {Array.from({ length: 64 }).map((_, i) => {
        const x = 14 + i * 12.2;
        const major = i % 5 === 0;
        return (
          <line
            key={i}
            x1={x}
            y1="2"
            x2={x}
            y2={major ? 19 : 11}
            stroke="var(--text)"
            strokeWidth={major ? 1.8 : 1.1}
          />
        );
      })}
    </svg>
  );
}

/**
 * Gusseted kraft sample satchel with folded side pleats, twisted paper handles,
 * brass-grommet tie, three bevelled offcuts + overlocked carpet square, and printed care card.
 */
export function SampleSatchelArt({ className = 'w-full max-w-md' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 380 318"
      role="img"
      aria-label="Open kraft sample satchel holding three flooring offcuts, a carpet square and a care card"
      className={`block h-auto ${className}`}
    >
      <FloorLookDefs prefix="satchel" />
      {/* Soft ground shadow */}
      <ellipse cx="190" cy="300" rx="142" ry="11" fill="var(--text)" opacity="0.14" />

      {/* Back inner wall of open kraft satchel */}
      <polygon points="52,118 328,118 314,72 66,72" fill="var(--kraft-deep)" stroke="var(--text)" strokeWidth="2" />

      {/* Three bevelled offcuts & plush carpet square poking out */}
      <g transform="rotate(-9 124 126)">
        <rect x="82" y="36" width="74" height="118" rx="3" fill="var(--kraft-deep)" stroke="var(--text)" strokeWidth="1.8" />
        <rect x="76" y="32" width="74" height="118" rx="3" fill="url(#satchel-gum-warm)" stroke="var(--text)" strokeWidth="2.1" />
        <circle cx="113" cy="46" r="5" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.4" />
        <circle cx="113" cy="46" r="2.6" fill="var(--bg)" />
      </g>
      <g transform="rotate(-1.5 184 120)">
        <rect x="152" y="22" width="74" height="128" rx="3" fill="var(--kraft-deep)" stroke="var(--text)" strokeWidth="1.8" />
        <rect x="146" y="18" width="74" height="128" rx="3" fill="url(#satchel-vinyl-oak-light)" stroke="var(--text)" strokeWidth="2.1" />
        <circle cx="183" cy="33" r="5" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.4" />
        <circle cx="183" cy="33" r="2.6" fill="var(--bg)" />
      </g>
      <g transform="rotate(7 254 128)">
        <rect x="218" y="38" width="84" height="106" rx="4" fill="url(#satchel-carpet-loop)" stroke="var(--text)" strokeWidth="2.1" />
        <rect x="224" y="44" width="72" height="94" rx="2.5" fill="none" stroke="var(--text)" strokeWidth="1.2" strokeDasharray="3.5 2.5" opacity="0.58" />
      </g>

      {/* Blank care card tucked at right */}
      <g transform="rotate(14 298 134)">
        <rect x="272" y="64" width="56" height="84" rx="2" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.9" />
        <line x1="282" y1="82" x2="318" y2="82" stroke="var(--ochre)" strokeWidth="2.2" />
        <line x1="282" y1="94" x2="314" y2="94" stroke="var(--line)" strokeWidth="1.6" />
        <line x1="282" y1="104" x2="310" y2="104" stroke="var(--line)" strokeWidth="1.6" />
        <line x1="282" y1="114" x2="306" y2="114" stroke="var(--line)" strokeWidth="1.6" />
      </g>

      {/* Front gusseted body of kraft satchel */}
      <path
        d="M44 118 L336 118 L322 288 Q320 298 310 298 L70 298 Q60 298 58 288 Z"
        fill="var(--kraft)"
        stroke="var(--text)"
        strokeWidth="2.3"
      />
      {/* Side gusset fold shading */}
      <path d="M44 118 L62 118 L72 296 L58 288 Z" fill="var(--kraft-deep)" opacity="0.42" />
      <path d="M336 118 L318 118 L308 296 L322 288 Z" fill="var(--kraft-deep)" opacity="0.42" />
      {/* Folded top lip */}
      <line x1="48" y1="126" x2="332" y2="126" stroke="var(--text)" strokeWidth="1.1" opacity="0.32" />

      {/* Twisted rope carry handles & riveted anchor patches */}
      <path d="M134 118 C134 78 246 78 246 118" fill="none" stroke="var(--text)" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M134 118 C134 78 246 78 246 118" fill="none" stroke="var(--kraft)" strokeWidth="1.1" strokeDasharray="4 4" strokeLinecap="round" />
      <rect x="122" y="114" width="24" height="14" rx="2" fill="var(--kraft-deep)" stroke="var(--text)" strokeWidth="1.6" />
      <rect x="234" y="114" width="24" height="14" rx="2" fill="var(--kraft-deep)" stroke="var(--text)" strokeWidth="1.6" />

      {/* Stencilled generic crate stamp on satchel */}
      <rect x="114" y="182" width="152" height="58" rx="2" fill="none" stroke="var(--text)" strokeWidth="1.8" strokeDasharray="7 3" opacity="0.72" />
      <text
        x="190"
        y="218"
        textAnchor="middle"
        fill="var(--text)"
        fontFamily="var(--font-stencil)"
        fontSize="22"
        letterSpacing="3.5"
        opacity="0.8"
      >
        SAMPLE
      </text>

      {/* Reinforced brass eyelet & twine tie */}
      <circle cx="190" cy="148" r="7.5" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.8" />
      <circle cx="190" cy="148" r="3.4" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.2" />
    </svg>
  );
}

/** 404 art: perspective timber floor with one bevelled plank lifted against the panelled wall, revealing joists & a lost sample board. */
export function LiftedPlankArt({ className = 'w-full max-w-lg' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 284"
      role="img"
      aria-label="Illustration of a timber floor with one plank lifted against the wall revealing joists and a lost sample board"
      className={`block h-auto ${className}`}
    >
      <FloorLookDefs prefix="notfound" />
      {/* Limewashed wall with subtle panelling & moulded skirting */}
      <rect x="0" y="0" width="460" height="142" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.8" />
      <line x1="0" y1="88" x2="460" y2="88" stroke="var(--line)" strokeWidth="1.1" opacity="0.7" />
      <rect x="0" y="128" width="460" height="14" fill="var(--skirting)" stroke="var(--text)" strokeWidth="1.9" />
      <line x1="0" y1="133" x2="460" y2="133" stroke="var(--text)" strokeWidth="0.8" opacity="0.3" />

      {/* Floor base */}
      <rect x="0" y="142" width="460" height="140" fill="url(#notfound-gum-warm)" stroke="var(--text)" strokeWidth="2" />

      {/* Open subfloor cavity with deep interior shadow */}
      <polygon points="104,168 356,168 340,226 88,226" fill="#231912" stroke="var(--text)" strokeWidth="2.1" />
      {/* Subfloor joists & cross-bearer */}
      <rect x="142" y="170" width="20" height="54" fill="#8C6743" stroke="var(--text)" strokeWidth="1.6" />
      <rect x="224" y="170" width="20" height="54" fill="#8C6743" stroke="var(--text)" strokeWidth="1.6" />
      <rect x="302" y="170" width="20" height="54" fill="#8C6743" stroke="var(--text)" strokeWidth="1.6" />
      <rect x="142" y="170" width="5" height="54" fill="#B28A60" opacity="0.4" />
      <rect x="224" y="170" width="5" height="54" fill="#B28A60" opacity="0.4" />

      {/* Lost sample board tucked between joists */}
      <g transform="rotate(-9 194 200)">
        <rect x="172" y="179" width="46" height="38" rx="2.5" fill="url(#notfound-blackbutt-pale)" stroke="var(--text)" strokeWidth="1.8" />
        <circle cx="195" cy="188" r="3" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.1" />
      </g>

      {/* Cast shadow of lifted plank on wall & floor */}
      <polygon points="348,214 388,214 366,142 332,142" fill="#140E0A" opacity="0.22" />

      {/* Lifted tongue-and-groove plank leaning against wall */}
      <g transform="rotate(-16 336 100)">
        <rect x="354" y="24" width="7" height="192" fill="var(--kraft-deep)" stroke="var(--text)" strokeWidth="1.6" />
        <rect x="308" y="20" width="46" height="196" rx="2" fill="url(#notfound-gum-warm)" stroke="var(--text)" strokeWidth="2.2" />
        <line x1="312" y1="24" x2="312" y2="212" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

/** Cropped bespoke decorative art piece for the right side of inner PageHeads. */
export function PageHeadArt({ variant }: { variant: 'floors' | 'rooms' | 'samples' | 'measure' | 'contact' }) {
  if (variant === 'floors') {
    return (
      <svg viewBox="0 0 228 136" aria-hidden="true" className="block h-auto w-full max-w-[228px]">
        <FloorLookDefs prefix="ph-fl" />
        <g transform="rotate(-15 114 122)">
          <rect x="52" y="18" width="54" height="106" rx="3" fill="var(--kraft-deep)" stroke="var(--text)" strokeWidth="1.6" />
          <rect x="48" y="15" width="54" height="106" rx="3" fill="url(#ph-fl-gum-warm)" stroke="var(--text)" strokeWidth="2" />
          <circle cx="75" cy="27" r="4" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.2" />
        </g>
        <g transform="rotate(0 114 122)">
          <rect x="88" y="12" width="54" height="112" rx="3" fill="var(--kraft-deep)" stroke="var(--text)" strokeWidth="1.6" />
          <rect x="84" y="9" width="54" height="112" rx="3" fill="url(#ph-fl-oak-herringbone)" stroke="var(--text)" strokeWidth="2" />
          <circle cx="111" cy="22" r="4" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.2" />
        </g>
        <g transform="rotate(15 114 122)">
          <rect x="120" y="18" width="56" height="106" rx="4" fill="url(#ph-fl-carpet-loop)" stroke="var(--text)" strokeWidth="2" />
          <rect x="125" y="23" width="46" height="96" rx="2.5" fill="none" stroke="var(--text)" strokeWidth="1.1" strokeDasharray="3 2.5" opacity="0.55" />
          <circle cx="148" cy="31" r="4" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.2" />
        </g>
      </svg>
    );
  }
  if (variant === 'rooms') {
    return (
      <div className="max-w-[220px] rotate-1 rounded-[3px] border-2 border-ink bg-surface p-1.5 shadow-md">
        <RoomDrawingArt
          roomType="living"
          look="oak-herringbone"
          layPattern="herringbone"
          idPrefix="ph-rm"
          title="Showroom room"
          boardWidthMm={90}
          boardLengthMm={600}
        />
      </div>
    );
  }
  if (variant === 'samples') {
    return <SampleSatchelArt className="w-full max-w-[184px]" />;
  }
  if (variant === 'measure') {
    return (
      <svg viewBox="0 0 228 124" aria-hidden="true" className="block h-auto w-full max-w-[220px]">
        {/* Shadow */}
        <ellipse cx="114" cy="108" rx="94" ry="8" fill="var(--text)" opacity="0.12" />
        {/* Extended steel tape blade */}
        <rect x="86" y="58" width="126" height="28" fill="var(--kraft)" stroke="var(--text)" strokeWidth="2" />
        <line x1="88" y1="81" x2="210" y2="81" stroke="var(--ochre)" strokeWidth="1.6" opacity="0.8" />
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={i} x1={96 + i * 9} y1="58" x2={96 + i * 9} y2={i % 2 === 0 ? 73 : 66} stroke="var(--text)" strokeWidth="1.4" />
        ))}
        {/* Brass hook tip */}
        <path d="M212 56 L218 56 L218 90 L212 90" fill="none" stroke="var(--text)" strokeWidth="2.5" strokeLinecap="round" />
        {/* Juniper & brass tape-measure housing */}
        <rect x="16" y="30" width="76" height="72" rx="16" fill="var(--accent)" stroke="var(--text)" strokeWidth="2.2" />
        <rect x="24" y="38" width="60" height="56" rx="11" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" />
        <circle cx="54" cy="66" r="16" fill="var(--kraft)" stroke="var(--text)" strokeWidth="2" />
        <circle cx="54" cy="66" r="5" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.4" />
      </svg>
    );
  }
  // contact: dimensional kraft swing tag on twine
  return (
    <svg viewBox="0 0 210 128" aria-hidden="true" className="block h-auto w-full max-w-[196px]">
      <path d="M162 56 C186 38 196 18 178 4" fill="none" stroke="var(--text)" strokeWidth="2.1" strokeLinecap="round" />
      <g transform="rotate(4 105 70)">
        <polygon points="32,40 156,40 180,70 156,100 32,100" fill="var(--text)" opacity="0.14" />
        <polygon points="28,36 152,36 176,66 152,96 28,96" fill="var(--kraft)" stroke="var(--text)" strokeWidth="2.2" />
        <circle cx="152" cy="66" r="7.5" fill="var(--ochre)" stroke="var(--text)" strokeWidth="1.6" />
        <circle cx="152" cy="66" r="3.4" fill="var(--bg)" />
        <line x1="44" y1="54" x2="122" y2="54" stroke="var(--text)" strokeWidth="2" opacity="0.65" />
        <line x1="44" y1="68" x2="112" y2="68" stroke="var(--ochre)" strokeWidth="2.2" />
        <line x1="44" y1="81" x2="96" y2="81" stroke="var(--text)" strokeWidth="1.5" opacity="0.45" />
      </g>
    </svg>
  );
}

export type IconName =
  | 'timber'
  | 'vinyl'
  | 'carpet'
  | 'satchel'
  | 'tape'
  | 'knee-pads'
  | 'moisture-meter'
  | 'trowel'
  | 'clock'
  | 'pin'
  | 'phone'
  | 'mail'
  | 'living'
  | 'kitchen'
  | 'bedroom'
  | 'wet'
  | 'hall-stairs';

/** 24px shared hand-drawn line icons. */
export function ShowroomIcon({ name, className = 'h-5 w-5 shrink-0' }: { name: IconName; className?: string }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    className,
  };

  switch (name) {
    case 'timber':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="1.5" />
          <path d="M3 10c4-1.5 8-1.5 18 0M3 15c5 1.5 11 1.5 18 0" />
        </svg>
      );
    case 'vinyl':
      return (
        <svg {...common}>
          <path d="M3 8h18v4H3zM3 12h12v4H3zM15 12h6v4h-6z" />
        </svg>
      );
    case 'carpet':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" strokeWidth="2.4" />
        </svg>
      );
    case 'satchel':
      return (
        <svg {...common}>
          <path d="M5 9h14l-1 11H6L5 9z" />
          <path d="M9 9V6a3 3 0 0 1 6 0v3" />
        </svg>
      );
    case 'tape':
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="10" rx="1.5" />
          <path d="M7 7v4M11 7v6M15 7v4M19 7v5" />
        </svg>
      );
    case 'knee-pads':
      return (
        <svg {...common}>
          <rect x="4" y="5" width="7" height="14" rx="3" />
          <rect x="13" y="5" width="7" height="14" rx="3" />
        </svg>
      );
    case 'moisture-meter':
      return (
        <svg {...common}>
          <rect x="6" y="6" width="12" height="15" rx="2" />
          <path d="M9 6V3M15 6V3M9 11h6" />
        </svg>
      );
    case 'trowel':
      return (
        <svg {...common}>
          <path d="M4 17h16v3H4zM8 17v-5h8v5M12 12V7" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'pin':
      return (
        <svg {...common}>
          <path d="M12 21s6-5.5 6-11a6 6 0 1 0-12 0c0 5.5 6 11 6 11z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...common}>
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    case 'living':
      return (
        <svg {...common}>
          <path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" />
          <path d="M3 11h18v6H3zM5 17v2M19 17v2" />
        </svg>
      );
    case 'kitchen':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="1.5" />
          <path d="M3 10h18M9 10v9M15 10v9" />
        </svg>
      );
    case 'bedroom':
      return (
        <svg {...common}>
          <path d="M3 18v-7h18v7M3 14h18M6 11V8h5v3" />
        </svg>
      );
    case 'wet':
      return (
        <svg {...common}>
          <path d="M12 4s5 5.6 5 9a5 5 0 1 1-10 0c0-3.4 5-9 5-9z" />
        </svg>
      );
    case 'hall-stairs':
      return (
        <svg {...common}>
          <path d="M4 19h5v-4h5v-4h6V7" />
        </svg>
      );
  }
}
