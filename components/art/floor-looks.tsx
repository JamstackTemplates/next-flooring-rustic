import type { FloorLook } from '../../content/floors';

export interface LookSwatchMeta {
  base: string;
  accent: string;
  dark: string;
  light: string;
  label: string;
}

export const LOOK_PALETTE: Record<FloorLook, LookSwatchMeta> = {
  'gum-warm': { base: '#B57B48', accent: '#8E5629', dark: '#542E14', light: '#D19A64', label: 'Warm honey-chestnut grain' },
  'blackbutt-pale': { base: '#DFC59B', accent: '#C4A373', dark: '#8A6D46', light: '#EFE0C2', label: 'Pale straw-blonde grain' },
  'oak-herringbone': { base: '#C7A06E', accent: '#A67D4B', dark: '#6B4C29', light: '#DFBE90', label: 'Mid-warm oak herringbone' },
  'oak-smoked': { base: '#594232', accent: '#3F2D21', dark: '#221710', light: '#7A5E49', label: 'Deep fumed smoked oak' },
  'messmate-reclaimed': { base: '#A98153', accent: '#7E5A34', dark: '#3A2616', light: '#C8A274', label: 'Reclaimed golden-brown messmate' },
  'vinyl-oak-light': { base: '#D4C0A2', accent: '#B69E7E', dark: '#7C684E', light: '#E6D8C2', label: 'Light weathered oak plank' },
  'vinyl-ash-grey': { base: '#ABA79D', accent: '#8B877D', dark: '#59564E', light: '#C5C1B8', label: 'Driftwood-grey ash plank' },
  'vinyl-stone': { base: '#595D61', accent: '#45484C', dark: '#2B2E31', light: '#7A7F85', label: 'Charcoal bluestone tile' },
  'vinyl-herringbone': { base: '#C28D4E', accent: '#9E6C32', dark: '#63401A', light: '#DBA96E', label: 'Warm amber herringbone' },
  'carpet-loop': { base: '#D1C6B2', accent: '#B4A68E', dark: '#84755E', light: '#E4DCCD', label: 'Heathered oatmeal wool loop' },
  'carpet-twist': { base: '#494B4F', accent: '#36383B', dark: '#222427', light: '#66696E', label: 'Charcoal-slate twist pile' },
  'carpet-cut': { base: '#CBB79B', accent: '#B29B7C', dark: '#877256', light: '#DFD1BC', label: 'Warm sandstone cut pile' },
};

/**
 * High-craft SVG <pattern> definitions for all 12 floor looks.
 * Features multi-plank tonal variation, cathedral wood grain, micro-bevel highlights,
 * directional herringbone grain, veined bluestone, and woven/tufted carpet textures.
 */
export function FloorLookDefs({ prefix = 'fl' }: { prefix?: string }) {
  return (
    <defs>
      {/* 1. Spotted Gum — multi-plank Australian hardwood with lively cathedral grain & warm heartwood */}
      <pattern id={`${prefix}-gum-warm`} width="144" height="66" patternUnits="userSpaceOnUse">
        <rect width="144" height="66" fill="#B57B48" />
        {/* Three varied planks */}
        <rect x="0" y="0" width="144" height="22" fill="#BD834E" />
        <rect x="0" y="22" width="144" height="22" fill="#A96E3B" />
        <rect x="0" y="44" width="144" height="22" fill="#B87D49" />
        {/* Staggered board tones */}
        <rect x="52" y="0" width="92" height="22" fill="#C48B56" opacity="0.5" />
        <rect x="0" y="22" width="98" height="22" fill="#9E6332" opacity="0.45" />
        <rect x="28" y="44" width="84" height="22" fill="#C18751" opacity="0.4" />
        {/* Cathedral grain & heartwood ribbons */}
        <path d="M0 6 C24 3 48 11 72 6 S120 3 144 7 M0 13 C30 17 58 9 92 14 S126 16 144 13" fill="none" stroke="#683B1A" strokeWidth="1" opacity="0.52" />
        <path d="M10 18 Q34 11 58 18" fill="none" stroke="#542E14" strokeWidth="0.9" opacity="0.45" />
        <ellipse cx="96" cy="11" rx="14" ry="4" fill="none" stroke="#6E3F1C" strokeWidth="0.85" opacity="0.4" />
        <path d="M0 28 C28 32 54 25 86 30 S122 26 144 31 M0 37 C36 33 66 40 104 35 S130 39 144 36" fill="none" stroke="#542E14" strokeWidth="1" opacity="0.5" />
        <path d="M0 50 C26 47 56 55 88 50 S120 47 144 52 M0 59 C32 62 64 55 98 60 S128 57 144 60" fill="none" stroke="#633717" strokeWidth="1" opacity="0.48" />
        <ellipse cx="42" cy="54" rx="11" ry="3.2" fill="none" stroke="#542E14" strokeWidth="0.85" opacity="0.38" />
        {/* Subtle top bevel highlight + V-groove seams */}
        <line x1="0" y1="0.8" x2="144" y2="0.8" stroke="#E0B180" strokeWidth="0.8" opacity="0.45" />
        <line x1="0" y1="22.8" x2="144" y2="22.8" stroke="#E0B180" strokeWidth="0.8" opacity="0.4" />
        <line x1="0" y1="44.8" x2="144" y2="44.8" stroke="#E0B180" strokeWidth="0.8" opacity="0.4" />
        <line x1="0" y1="22" x2="144" y2="22" stroke="#4D2912" strokeWidth="1.15" opacity="0.72" />
        <line x1="0" y1="44" x2="144" y2="44" stroke="#4D2912" strokeWidth="1.15" opacity="0.72" />
        <line x1="0" y1="66" x2="144" y2="66" stroke="#4D2912" strokeWidth="1.15" opacity="0.72" />
        {/* Staggered butt joints */}
        <line x1="52" y1="0" x2="52" y2="22" stroke="#4D2912" strokeWidth="1" opacity="0.6" />
        <line x1="98" y1="22" x2="98" y2="44" stroke="#4D2912" strokeWidth="1" opacity="0.6" />
        <line x1="28" y1="44" x2="28" y2="66" stroke="#4D2912" strokeWidth="1" opacity="0.6" />
      </pattern>

      {/* 2. Blackbutt — pale straw-blonde clean Australian timber */}
      <pattern id={`${prefix}-blackbutt-pale`} width="144" height="72" patternUnits="userSpaceOnUse">
        <rect width="144" height="72" fill="#DFC59B" />
        <rect x="0" y="0" width="144" height="24" fill="#E4CCA4" />
        <rect x="0" y="24" width="144" height="24" fill="#D8BA8C" />
        <rect x="0" y="48" width="144" height="24" fill="#E0C59A" />
        <rect x="76" y="0" width="68" height="24" fill="#EAD5B0" opacity="0.55" />
        <rect x="0" y="24" width="44" height="24" fill="#CFAF7E" opacity="0.4" />
        <rect x="60" y="48" width="84" height="24" fill="#D5B789" opacity="0.45" />
        {/* Fine straight-running timber grain */}
        <path d="M0 5 C36 7 72 3 108 6 T144 5 M0 12 C40 10 80 14 120 11 T144 13 M0 19 C34 21 76 17 116 20 T144 19" fill="none" stroke="#A6875B" strokeWidth="0.75" opacity="0.5" />
        <path d="M0 30 C32 28 74 33 112 29 T144 31 M0 39 C44 41 82 37 122 40 T144 38" fill="none" stroke="#96774C" strokeWidth="0.8" opacity="0.48" />
        <path d="M0 55 C38 53 78 58 118 54 T144 56 M0 64 C30 66 70 61 110 65 T144 63" fill="none" stroke="#A18256" strokeWidth="0.75" opacity="0.48" />
        {/* Subtle micro-bevel highlights & seams */}
        <line x1="0" y1="0.8" x2="144" y2="0.8" stroke="#F5E9D1" strokeWidth="0.8" opacity="0.55" />
        <line x1="0" y1="24.8" x2="144" y2="24.8" stroke="#F5E9D1" strokeWidth="0.8" opacity="0.5" />
        <line x1="0" y1="48.8" x2="144" y2="48.8" stroke="#F5E9D1" strokeWidth="0.8" opacity="0.5" />
        <line x1="0" y1="24" x2="144" y2="24" stroke="#856842" strokeWidth="1" opacity="0.6" />
        <line x1="0" y1="48" x2="144" y2="48" stroke="#856842" strokeWidth="1" opacity="0.6" />
        <line x1="0" y1="72" x2="144" y2="72" stroke="#856842" strokeWidth="1" opacity="0.6" />
        <line x1="76" y1="0" x2="76" y2="24" stroke="#856842" strokeWidth="0.9" opacity="0.55" />
        <line x1="44" y1="24" x2="44" y2="48" stroke="#856842" strokeWidth="0.9" opacity="0.55" />
        <line x1="112" y1="48" x2="112" y2="72" stroke="#856842" strokeWidth="0.9" opacity="0.55" />
      </pattern>

      {/* 3. European Oak Herringbone — shaded interlocking parquet blocks with directional grain */}
      <pattern id={`${prefix}-oak-herringbone`} width="56" height="56" patternUnits="userSpaceOnUse">
        <rect width="56" height="56" fill="#C7A06E" />
        {/* Left-leaning blocks (lighter sunlit face) */}
        <polygon points="0,0 28,28 28,42 0,14" fill="#D2AC7B" stroke="#6B4C29" strokeWidth="0.95" />
        <polygon points="0,28 28,56 28,70 0,42" fill="#C9A270" stroke="#6B4C29" strokeWidth="0.95" />
        <polygon points="0,-28 28,0 28,14 0,-14" fill="#C9A270" stroke="#6B4C29" strokeWidth="0.95" />
        {/* Right-leaning blocks (slightly deeper shaded face for 3D rhythm) */}
        <polygon points="28,28 56,0 56,14 28,42" fill="#B9905D" stroke="#6B4C29" strokeWidth="0.95" />
        <polygon points="28,56 56,28 56,42 28,70" fill="#B18855" stroke="#6B4C29" strokeWidth="0.95" />
        <polygon points="28,0 56,-28 56,-14 28,14" fill="#B18855" stroke="#6B4C29" strokeWidth="0.95" />
        {/* Directional fine oak grain inside each block */}
        <path d="M4 8 L24 28 M3 12 L22 31 M32 28 L52 8 M34 32 L53 13" stroke="#7A5731" strokeWidth="0.65" opacity="0.45" />
        <path d="M4 36 L24 56 M32 56 L52 36" stroke="#7A5731" strokeWidth="0.65" opacity="0.45" />
        {/* Crisp highlight edge on sunlit blocks */}
        <line x1="1" y1="2" x2="27" y2="28" stroke="#E8C99E" strokeWidth="0.7" opacity="0.45" />
        <line x1="1" y1="30" x2="27" y2="56" stroke="#E8C99E" strokeWidth="0.7" opacity="0.45" />
      </pattern>

      {/* 4. Smoked Oak Wide Board — deep fumed umber wide planks with satin sheen */}
      <pattern id={`${prefix}-oak-smoked`} width="160" height="68" patternUnits="userSpaceOnUse">
        <rect width="160" height="68" fill="#594232" />
        <rect x="0" y="0" width="160" height="34" fill="#604837" />
        <rect x="0" y="34" width="160" height="34" fill="#503B2C" />
        <rect x="64" y="0" width="96" height="34" fill="#684F3D" opacity="0.45" />
        <rect x="0" y="34" width="110" height="34" fill="#463326" opacity="0.45" />
        {/* Deep fumed grain ribbons */}
        <path d="M0 8 C40 5 80 13 120 7 T160 10 M0 19 C45 23 90 15 130 21 T160 18 M0 28 C38 26 84 31 128 27 T160 29" fill="none" stroke="#281C14" strokeWidth="1.05" opacity="0.6" />
        <path d="M0 42 C36 46 78 39 118 44 T160 41 M0 54 C42 51 86 58 132 53 T160 55 M0 63 C40 65 88 60 130 64 T160 62" fill="none" stroke="#221710" strokeWidth="1.05" opacity="0.62" />
        <ellipse cx="44" cy="17" rx="16" ry="4.5" fill="none" stroke="#281C14" strokeWidth="0.9" opacity="0.45" />
        {/* Warm satin bevel & deep seams */}
        <line x1="0" y1="1" x2="160" y2="1" stroke="#8A6C56" strokeWidth="0.8" opacity="0.4" />
        <line x1="0" y1="35" x2="160" y2="35" stroke="#8A6C56" strokeWidth="0.8" opacity="0.35" />
        <line x1="0" y1="34" x2="160" y2="34" stroke="#1D130D" strokeWidth="1.3" opacity="0.82" />
        <line x1="0" y1="68" x2="160" y2="68" stroke="#1D130D" strokeWidth="1.3" opacity="0.82" />
        <line x1="64" y1="0" x2="64" y2="34" stroke="#1D130D" strokeWidth="1.1" opacity="0.7" />
        <line x1="112" y1="34" x2="112" y2="68" stroke="#1D130D" strokeWidth="1.1" opacity="0.7" />
      </pattern>

      {/* 5. Recycled Messmate — mixed-width salvaged boards with square nail holes & gum veins */}
      <pattern id={`${prefix}-messmate-reclaimed`} width="140" height="64" patternUnits="userSpaceOnUse">
        <rect width="140" height="64" fill="#A98153" />
        <rect x="0" y="0" width="140" height="17" fill="#B89060" />
        <rect x="0" y="17" width="140" height="26" fill="#9B7246" />
        <rect x="0" y="43" width="140" height="21" fill="#AE8657" />
        <rect x="40" y="0" width="60" height="17" fill="#A57C4E" opacity="0.55" />
        <rect x="86" y="17" width="54" height="26" fill="#B28959" opacity="0.45" />
        <rect x="0" y="43" width="66" height="21" fill="#936B40" opacity="0.45" />
        {/* Weathered grain & dark gum veins */}
        <path d="M0 7 C35 5 70 11 105 6 T140 9 M0 27 C40 32 82 23 118 29 T140 26 M0 52 C34 49 74 56 112 51 T140 54" fill="none" stroke="#4D331B" strokeWidth="1" opacity="0.55" />
        <path d="M54 24 Q68 22 79 25" stroke="#2D1D0F" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        <path d="M104 54 Q116 52 126 55" stroke="#2D1D0F" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        {/* Authentic reclaimed nail holes with faint iron-stain halo */}
        <circle cx="34" cy="7" r="2.8" fill="#54381E" opacity="0.28" />
        <rect x="33" y="6" width="2.2" height="2.2" fill="#23160B" opacity="0.82" />
        <rect x="33" y="11" width="2" height="2" fill="#23160B" opacity="0.78" />
        <circle cx="82" cy="30" r="3" fill="#54381E" opacity="0.28" />
        <rect x="81" y="29" width="2.4" height="2.4" fill="#23160B" opacity="0.82" />
        <rect x="62" y="51" width="2.1" height="2.1" fill="#23160B" opacity="0.8" />
        {/* Seams */}
        <line x1="0" y1="17" x2="140" y2="17" stroke="#3A2616" strokeWidth="1.2" opacity="0.75" />
        <line x1="0" y1="43" x2="140" y2="43" stroke="#3A2616" strokeWidth="1.2" opacity="0.75" />
        <line x1="0" y1="64" x2="140" y2="64" stroke="#3A2616" strokeWidth="1.2" opacity="0.75" />
        <line x1="40" y1="0" x2="40" y2="17" stroke="#3A2616" strokeWidth="1" opacity="0.65" />
        <line x1="86" y1="17" x2="86" y2="43" stroke="#3A2616" strokeWidth="1" opacity="0.65" />
        <line x1="66" y1="43" x2="66" y2="64" stroke="#3A2616" strokeWidth="1" opacity="0.65" />
      </pattern>

      {/* 6. Coastal Oak Hybrid — light weathered oak rigid core plank */}
      <pattern id={`${prefix}-vinyl-oak-light`} width="144" height="56" patternUnits="userSpaceOnUse">
        <rect width="144" height="56" fill="#D4C0A2" />
        <rect x="0" y="0" width="144" height="28" fill="#DAC7AA" />
        <rect x="0" y="28" width="144" height="28" fill="#CCB696" />
        <rect x="48" y="0" width="96" height="28" fill="#E0CEB3" opacity="0.45" />
        <rect x="0" y="28" width="92" height="28" fill="#C4AD8C" opacity="0.4" />
        <path d="M0 8 C36 6 72 10 108 7 T144 9 M0 19 C42 21 82 17 122 20 T144 18" fill="none" stroke="#968166" strokeWidth="0.8" opacity="0.48" />
        <path d="M0 36 C38 34 78 39 116 35 T144 37 M0 47 C34 49 74 45 114 48 T144 46" fill="none" stroke="#8C775C" strokeWidth="0.8" opacity="0.48" />
        <line x1="0" y1="0.8" x2="144" y2="0.8" stroke="#EFE4D2" strokeWidth="0.8" opacity="0.55" />
        <line x1="0" y1="28.8" x2="144" y2="28.8" stroke="#EFE4D2" strokeWidth="0.8" opacity="0.5" />
        <line x1="0" y1="28" x2="144" y2="28" stroke="#7C684E" strokeWidth="1" opacity="0.62" />
        <line x1="0" y1="56" x2="144" y2="56" stroke="#7C684E" strokeWidth="1" opacity="0.62" />
        <line x1="48" y1="0" x2="48" y2="28" stroke="#7C684E" strokeWidth="0.9" opacity="0.52" />
        <line x1="104" y1="28" x2="104" y2="56" stroke="#7C684E" strokeWidth="0.9" opacity="0.52" />
      </pattern>

      {/* 7. Grey Ash Plank — driftwood-grey glue-down LVP */}
      <pattern id={`${prefix}-vinyl-ash-grey`} width="136" height="50" patternUnits="userSpaceOnUse">
        <rect width="136" height="50" fill="#ABA79D" />
        <rect x="0" y="0" width="136" height="25" fill="#B3AFA5" />
        <rect x="0" y="25" width="136" height="25" fill="#A09C92" />
        <rect x="74" y="0" width="62" height="25" fill="#BCB8AE" opacity="0.45" />
        <rect x="0" y="25" width="52" height="25" fill="#959187" opacity="0.45" />
        <path d="M0 7 C34 5 68 9 102 6 T136 8 M0 17 C38 19 76 15 112 18 T136 16" fill="none" stroke="#6E6B62" strokeWidth="0.8" opacity="0.5" />
        <path d="M0 32 C32 34 68 30 104 33 T136 31 M0 42 C36 40 74 44 110 41 T136 43" fill="none" stroke="#615E56" strokeWidth="0.8" opacity="0.5" />
        <line x1="0" y1="0.8" x2="136" y2="0.8" stroke="#D2CFC7" strokeWidth="0.7" opacity="0.45" />
        <line x1="0" y1="25.8" x2="136" y2="25.8" stroke="#D2CFC7" strokeWidth="0.7" opacity="0.4" />
        <line x1="0" y1="25" x2="136" y2="25" stroke="#59564E" strokeWidth="1" opacity="0.6" />
        <line x1="0" y1="50" x2="136" y2="50" stroke="#59564E" strokeWidth="1" opacity="0.6" />
        <line x1="74" y1="0" x2="74" y2="25" stroke="#59564E" strokeWidth="0.9" opacity="0.55" />
        <line x1="30" y1="25" x2="30" y2="50" stroke="#59564E" strokeWidth="0.9" opacity="0.55" />
      </pattern>

      {/* 8. Bluestone Tile — honed charcoal-slate offset stone tiles with veining & mineral speckle */}
      <pattern id={`${prefix}-vinyl-stone`} width="96" height="60" patternUnits="userSpaceOnUse">
        <rect width="96" height="60" fill="#595D61" />
        {/* Half-bond offset tiles with subtle tone variation */}
        <rect x="0" y="0" width="48" height="30" fill="#60656A" stroke="#323539" strokeWidth="1.2" />
        <rect x="48" y="0" width="48" height="30" fill="#55595E" stroke="#323539" strokeWidth="1.2" />
        <rect x="-24" y="30" width="48" height="30" fill="#53575C" stroke="#323539" strokeWidth="1.2" />
        <rect x="24" y="30" width="48" height="30" fill="#63686D" stroke="#323539" strokeWidth="1.2" />
        <rect x="72" y="30" width="48" height="30" fill="#53575C" stroke="#323539" strokeWidth="1.2" />
        {/* Subtle stone veining */}
        <path d="M4 22 Q18 14 36 17 M54 8 Q70 15 88 12 M30 48 Q48 40 66 44" fill="none" stroke="#7E848B" strokeWidth="0.7" opacity="0.35" />
        {/* Mineral speckle */}
        <circle cx="14" cy="10" r="1.1" fill="#8C9299" opacity="0.45" />
        <circle cx="34" cy="21" r="0.9" fill="#2B2E31" opacity="0.52" />
        <circle cx="64" cy="14" r="1.1" fill="#8C9299" opacity="0.42" />
        <circle cx="82" cy="23" r="0.9" fill="#2B2E31" opacity="0.48" />
        <circle cx="38" cy="39" r="1.1" fill="#8C9299" opacity="0.45" />
        <circle cx="56" cy="51" r="1" fill="#2B2E31" opacity="0.48" />
        <circle cx="12" cy="46" r="0.9" fill="#8C9299" opacity="0.4" />
        {/* Top bevel highlight */}
        <line x1="1" y1="1.2" x2="95" y2="1.2" stroke="#858B92" strokeWidth="0.6" opacity="0.35" />
        <line x1="1" y1="31.2" x2="95" y2="31.2" stroke="#858B92" strokeWidth="0.6" opacity="0.35" />
      </pattern>

      {/* 9. Honey Herringbone — warm amber click vinyl herringbone */}
      <pattern id={`${prefix}-vinyl-herringbone`} width="52" height="52" patternUnits="userSpaceOnUse">
        <rect width="52" height="52" fill="#C28D4E" />
        <polygon points="0,0 26,26 26,39 0,13" fill="#CE9958" stroke="#6E471C" strokeWidth="0.95" />
        <polygon points="26,26 52,0 52,13 26,39" fill="#B57E3F" stroke="#6E471C" strokeWidth="0.95" />
        <polygon points="0,26 26,52 26,65 0,39" fill="#C38E4E" stroke="#6E471C" strokeWidth="0.95" />
        <polygon points="26,52 52,26 52,39 26,65" fill="#AC7638" stroke="#6E471C" strokeWidth="0.95" />
        <polygon points="0,-26 26,0 26,13 0,-13" fill="#C38E4E" stroke="#6E471C" strokeWidth="0.95" />
        <polygon points="26,0 52,-26 52,-13 26,13" fill="#AC7638" stroke="#6E471C" strokeWidth="0.95" />
        <path d="M4 7 L22 25 M30 25 L48 7 M4 33 L22 51 M30 51 L48 33" stroke="#7A5022" strokeWidth="0.65" opacity="0.45" />
        <line x1="1" y1="2" x2="25" y2="26" stroke="#E5B77B" strokeWidth="0.7" opacity="0.42" />
      </pattern>

      {/* 10. Oatmeal Wool Loop — tactile woven wool loop-pile rows */}
      <pattern id={`${prefix}-carpet-loop`} width="24" height="18" patternUnits="userSpaceOnUse">
        <rect width="24" height="18" fill="#D1C6B2" />
        {/* Woven row shading */}
        <rect x="0" y="0" width="24" height="9" fill="#D7CDB9" opacity="0.6" />
        <rect x="0" y="9" width="24" height="9" fill="#C9BDA7" opacity="0.55" />
        {/* Wool loop arcs */}
        <path d="M2 7 C2 2 8 2 8 7 M14 7 C14 2 20 2 20 7" fill="none" stroke="#998A71" strokeWidth="1.25" strokeLinecap="round" />
        <path d="M3 6.5 C3 3 7 3 7 6.5 M15 6.5 C15 3 19 3 19 6.5" fill="none" stroke="#EAE3D5" strokeWidth="0.7" strokeLinecap="round" opacity="0.8" />
        <path d="M8 16 C8 11 14 11 14 16 M20 16 C20 11 26 11 26 16 M-4 16 C-4 11 2 11 2 16" fill="none" stroke="#91826A" strokeWidth="1.25" strokeLinecap="round" />
        <path d="M9 15.5 C9 12 13 12 13 15.5" fill="none" stroke="#EAE3D5" strokeWidth="0.7" strokeLinecap="round" opacity="0.75" />
      </pattern>

      {/* 11. Charcoal Twist — dense flecked solution-dyed nylon twist */}
      <pattern id={`${prefix}-carpet-twist`} width="22" height="22" patternUnits="userSpaceOnUse">
        <rect width="22" height="22" fill="#494B4F" />
        <circle cx="4" cy="4" r="1.4" fill="#2E3033" />
        <circle cx="12" cy="3" r="1.2" fill="#676A70" opacity="0.75" />
        <circle cx="19" cy="7" r="1.3" fill="#2A2C2F" />
        <circle cx="7" cy="11" r="1.2" fill="#606369" opacity="0.75" />
        <circle cx="15" cy="12" r="1.4" fill="#323438" />
        <circle cx="3" cy="17" r="1.1" fill="#6D7076" opacity="0.7" />
        <circle cx="11" cy="18" r="1.4" fill="#2B2D30" />
        <circle cx="19" cy="19" r="1.2" fill="#5D6066" opacity="0.7" />
        <path d="M2 9 L5 7 M13 15 L16 13 M8 4 L10 6" stroke="#787B82" strokeWidth="0.65" opacity="0.4" strokeLinecap="round" />
      </pattern>

      {/* 12. Sandstone Velour — soft brushed wool-blend cut pile */}
      <pattern id={`${prefix}-carpet-cut`} width="20" height="20" patternUnits="userSpaceOnUse">
        <rect width="20" height="20" fill="#CBB79B" />
        <path d="M0 5 Q10 3 20 5 M0 15 Q10 17 20 15" fill="none" stroke="#D8C7AE" strokeWidth="2.5" opacity="0.45" />
        <circle cx="3" cy="4" r="1" fill="#A58D6E" opacity="0.6" />
        <circle cx="12" cy="6" r="0.95" fill="#E3D6C3" opacity="0.8" />
        <circle cx="8" cy="11" r="1.1" fill="#9D8566" opacity="0.52" />
        <circle cx="17" cy="13" r="0.95" fill="#E3D6C3" opacity="0.75" />
        <circle cx="4" cy="16" r="1" fill="#A58D6E" opacity="0.58" />
        <circle cx="14" cy="18" r="0.9" fill="#9D8566" opacity="0.5" />
      </pattern>
    </defs>
  );
}

/** Compact inline swatch showing a floor's look pattern. */
export function FloorSwatch({
  look,
  idPrefix = 'sw',
  className = 'h-10 w-12 shrink-0',
}: {
  look: FloorLook;
  idPrefix?: string;
  className?: string;
}) {
  const safePrefix = `${idPrefix}-${look}`;
  return (
    <svg
      viewBox="0 0 48 40"
      aria-hidden="true"
      className={`${className} rounded-[3px] border border-ink/50 shadow-xs`}
    >
      <FloorLookDefs prefix={safePrefix} />
      <rect width="48" height="40" fill={`url(#${safePrefix}-${look})`} />
      <rect x="0.5" y="0.5" width="47" height="39" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" />
    </svg>
  );
}
