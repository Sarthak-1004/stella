import { useState } from 'react';
import { Armchair } from 'lucide-react';
import type { SilhouetteType } from '../types/sella';

interface ChairVisualProps {
  src?: string;
  alt: string;
  silhouette: SilhouetteType;
  accentColor?: string;
  subtitle?: string;
  dimensions?: string;
  mode?: 'photo' | 'blueprint';
  className?: string;
}

function ChairSilhouetteSvg({
  silhouette,
  accentColor = '#B66A45',
}: {
  silhouette: SilhouetteType;
  accentColor?: string;
}) {
  switch (silhouette) {
    case 'ergonomic':
      return (
        <svg viewBox="0 0 220 260" className="w-40 h-48 text-charcoal-black" fill="none" aria-hidden="true">
          <rect x="64" y="34" width="92" height="98" rx="20" fill={accentColor} fillOpacity="0.16" stroke="currentColor" strokeWidth="3.5" />
          <path d="M84 56H136M80 78H140M84 100H136" stroke="currentColor" strokeWidth="2" strokeOpacity="0.35" strokeLinecap="round" />
          <rect x="60" y="140" width="100" height="20" rx="8" fill={accentColor} fillOpacity="0.35" stroke="currentColor" strokeWidth="3.5" />
          <path d="M46 112V138C46 144 51 148 57 148H66M174 112V138C174 144 169 148 163 148H154" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M110 160V212M110 212L64 232M110 212L156 232M110 212V234" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="64" cy="236" r="5" fill="currentColor" />
          <circle cx="110" cy="238" r="5" fill="currentColor" />
          <circle cx="156" cy="236" r="5" fill="currentColor" />
        </svg>
      );
    case 'barstool':
      return (
        <svg viewBox="0 0 220 260" className="w-40 h-48 text-charcoal-black" fill="none" aria-hidden="true">
          <path d="M74 44C74 36 82 32 110 32C138 32 146 36 146 44V66C146 72 138 76 110 76C82 76 74 72 74 66V44Z" fill={accentColor} fillOpacity="0.24" stroke="currentColor" strokeWidth="3.5" />
          <rect x="68" y="102" width="84" height="18" rx="7" fill={accentColor} fillOpacity="0.38" stroke="currentColor" strokeWidth="3.5" />
          <path d="M84 76V102M136 76V102" stroke="currentColor" strokeWidth="3.5" />
          <path d="M78 120L66 234M142 120L154 234M92 120L86 226M128 120L134 226" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M72 184H148" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'recliner':
    case 'executive':
      return (
        <svg viewBox="0 0 220 260" className="w-40 h-48 text-charcoal-black" fill="none" aria-hidden="true">
          <path d="M68 42C68 32 82 26 110 26C138 26 152 32 152 42L144 134H76L68 42Z" fill={accentColor} fillOpacity="0.22" stroke="currentColor" strokeWidth="3.5" />
          <path d="M54 114C54 106 62 102 72 102H148C158 102 166 106 166 114V156C166 164 158 168 148 168H72C62 168 54 164 54 156V114Z" fill={accentColor} fillOpacity="0.3" stroke="currentColor" strokeWidth="3.5" />
          <path d="M110 168V214M74 226C74 218 90 214 110 214C130 214 146 218 146 226" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'folding':
      return (
        <svg viewBox="0 0 220 260" className="w-40 h-48 text-charcoal-black" fill="none" aria-hidden="true">
          <rect x="68" y="42" width="84" height="32" rx="4" fill={accentColor} fillOpacity="0.25" stroke="currentColor" strokeWidth="3.5" />
          <path d="M62 132H158L150 148H70L62 132Z" fill={accentColor} fillOpacity="0.35" stroke="currentColor" strokeWidth="3.5" />
          <path d="M72 42L152 228M148 42L68 228" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'outdoor':
    case 'lounge':
      return (
        <svg viewBox="0 0 220 260" className="w-40 h-48 text-charcoal-black" fill="none" aria-hidden="true">
          <path d="M52 72C52 54 74 44 110 44C146 44 168 54 168 72L158 144C156 156 144 164 110 164C76 164 64 156 62 144L52 72Z" fill={accentColor} fillOpacity="0.24" stroke="currentColor" strokeWidth="3.5" />
          <rect x="60" y="138" width="100" height="28" rx="12" fill={accentColor} fillOpacity="0.38" stroke="currentColor" strokeWidth="3.5" />
          <path d="M76 166L64 224M144 166L156 224M92 166L88 214M128 166L132 214" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'dining':
    default:
      return (
        <svg viewBox="0 0 220 260" className="w-40 h-48 text-charcoal-black" fill="none" aria-hidden="true">
          <path d="M68 48C68 40 82 36 110 36C138 36 152 40 152 48V74C152 80 138 84 110 84C82 84 68 80 68 74V48Z" fill={accentColor} fillOpacity="0.2" stroke="currentColor" strokeWidth="3.5" />
          <path d="M72 48V134M148 48V134" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="62" y="134" width="96" height="18" rx="6" fill={accentColor} fillOpacity="0.35" stroke="currentColor" strokeWidth="3.5" />
          <path d="M72 152L64 226M148 152L156 226M84 152V218M136 152V218" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ChairVisual({
  src,
  alt,
  silhouette,
  accentColor = '#B66A45',
  subtitle,
  dimensions,
  mode = 'photo',
  className = '',
}: ChairVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (mode === 'blueprint') {
    return (
      <div
        className={`w-full h-full bg-surface-container-low flex flex-col items-center justify-between p-5 text-charcoal-black select-none ${className}`}
      >
        <div className="w-full flex items-center justify-between text-xs font-mono text-on-surface-variant">
          <span>Architectural Profile</span>
          <span className="tabular-nums">{dimensions ?? 'Studio Scale'}</span>
        </div>
        <div className="relative flex-1 flex items-center justify-center w-full">
          <div className="absolute inset-4 border border-dashed border-outline-variant rounded-md pointer-events-none" />
          <ChairSilhouetteSvg silhouette={silhouette} accentColor={accentColor} />
        </div>
        <div className="w-full flex items-center justify-between text-xs font-mono text-on-surface-variant border-t border-outline-variant pt-2">
          <span>Sella Studio Spec</span>
          <span>1:10 Elevation</span>
        </div>
      </div>
    );
  }

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-b from-surface-container-low to-surface-container flex flex-col items-center justify-between p-5 ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="w-full flex items-center justify-between">
        <span className="font-mono text-xs text-on-surface-variant">Studio Edition</span>
        <Armchair className="w-4 h-4 text-accent" aria-hidden="true" />
      </div>

      <div className="flex-1 flex items-center justify-center">
        <ChairSilhouetteSvg silhouette={silhouette} accentColor={accentColor} />
      </div>

      <div className="w-full flex items-center justify-between gap-2 pt-2 border-t border-outline-variant/60">
        <span className="font-body text-xs text-on-surface-variant truncate">
          {subtitle ?? alt}
        </span>
        <span
          className="w-3 h-3 rounded-full border border-outline-variant shrink-0"
          style={{ backgroundColor: accentColor }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
