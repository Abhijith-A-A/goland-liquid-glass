/**
 * Fixed luminous daylight mesh gradient + tactile analog film grain layer.
 * Palette derived from venue photography: dew mint (#6EB596), glacier sky (#8AC4E0),
 * sunlit amber/apricot (#F0AE62), and soft peach (#F4C9A4). Zero dark mode, zero purple neon.
 */
export function MeshGrainBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#EDF3F1]">
      <div
        className="orb-a absolute -left-[10%] -top-[12%] h-[62vw] max-h-[820px] w-[62vw] max-w-[820px] rounded-full blur-[78px]"
        style={{
          background: 'radial-gradient(circle, rgba(93,173,138,0.68) 0%, rgba(93,173,138,0.16) 64%, transparent 100%)',
        }}
      />
      <div
        className="orb-b absolute -right-[8%] top-[4%] h-[56vw] max-h-[760px] w-[56vw] max-w-[760px] rounded-full blur-[82px]"
        style={{
          background: 'radial-gradient(circle, rgba(240,174,98,0.64) 0%, rgba(244,201,164,0.22) 60%, transparent 100%)',
        }}
      />
      <div
        className="orb-c absolute bottom-[-14%] left-[18%] h-[60vw] max-h-[780px] w-[60vw] max-w-[780px] rounded-full blur-[86px]"
        style={{
          background: 'radial-gradient(circle, rgba(122,190,224,0.66) 0%, rgba(110,181,150,0.18) 65%, transparent 100%)',
        }}
      />
      <div
        className="orb-a absolute bottom-[8%] right-[8%] h-[40vw] max-h-[540px] w-[40vw] max-w-[540px] rounded-full blur-[80px]"
        style={{
          background: 'radial-gradient(circle, rgba(244,196,142,0.56) 0%, transparent 70%)',
        }}
      />
      {/* Analog film grain layer to kill banding and give tactile editorial texture */}
      <div className="film-grain absolute inset-0" />
    </div>
  )
}
