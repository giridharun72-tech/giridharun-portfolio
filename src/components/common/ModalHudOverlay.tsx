const HUD_CORNERS = [
  'top-2 left-2 border-t-[1.5px] border-l-[1.5px] border-[#E3101E]/65',
  'top-2 right-2 border-t-[1.5px] border-r-[1.5px] border-[#E3101E]/65',
  'bottom-2 left-2 border-b-[1.5px] border-l-[1.5px] border-white/30',
  'bottom-2 right-2 border-b-[1.5px] border-r-[1.5px] border-white/30',
] as const;

/**
 * Shared optical surface layers: top-left diagonal gloss,
 * faint micro-noise texture, and cursor-tracking radial sheen.
 */
export function RealGlassLayers() {
  return (
    <>
      <div aria-hidden="true" className="real-glass-gloss z-0" />
      <div aria-hidden="true" className="real-glass-noise z-0" />
      <div aria-hidden="true" className="real-glass-sheen z-0" />
    </>
  );
}

/**
 * Shared glassmorphic hardware HUD chrome: Real Glass optical layers,
 * Racing Red top accent edge, and 4 minimalist PCB corner tick brackets.
 */
export function ModalHudOverlay() {
  return (
    <>
      <RealGlassLayers />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#E3101E] to-transparent opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 z-10 h-14 bg-gradient-to-b from-[#E3101E]/12 to-transparent blur-xl"
      />
      {HUD_CORNERS.map((cornerClasses) => (
        <span
          key={cornerClasses}
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 h-2.5 w-2.5 ${cornerClasses}`}
        />
      ))}
    </>
  );
}

/**
 * Soft, non-interactive radial ambient backlights (amber/gold + cool white)
 * placed behind card grids & modals so frosted glass visibly refracts light.
 */
export function SectionGlassBacklight() {
  return (
    <div aria-hidden="true" className="glass-ambient-stage">
      <div className="glass-ambient-amber -top-12 left-[6%] h-72 w-72 sm:h-96 sm:w-96" />
      <div className="glass-ambient-white top-1/3 right-[8%] h-64 w-64 sm:h-88 sm:w-88" />
      <div className="glass-ambient-amber -bottom-10 left-[42%] h-64 w-64 sm:h-80 sm:w-80 opacity-85" />
    </div>
  );
}

/**
 * GPU-only subtle light sweep + hairline border pulse for preview viewports.
 */
export function PreviewFrameEffects({ reducedMotion }: { reducedMotion: boolean | null }) {
  if (reducedMotion) return null;
  return (
    <>
      <div aria-hidden="true" className="modal-frame-pulse z-20" />
      <div aria-hidden="true" className="modal-light-sweep z-20" />
    </>
  );
}
