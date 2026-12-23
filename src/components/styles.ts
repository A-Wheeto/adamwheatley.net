// Class strings shared by the redesigned pages.

// Buttons lift slightly on hover (not with reduced motion) and change colour.
export const buttonHover =
  'transition-[background-color,border-color,color,translate] duration-150 motion-safe:hover:-translate-y-0.5'

// Small uppercase label above a tile's content.
export const eyebrow = 'text-xs font-bold uppercase tracking-[0.08em]'

// Large button on the forest contact tile. The focus ring is white so it shows on green.
export const contactButton = `rounded-full px-[18px] py-3 text-[15px] font-extrabold focus-visible:outline-white ${buttonHover}`
export const contactButtonSolid = `${contactButton} bg-white text-ink hover:bg-sage hover:text-sage-ink`
export const contactButtonOutline = `${contactButton} border-2 border-mint-line text-white hover:border-white hover:bg-white/15`
