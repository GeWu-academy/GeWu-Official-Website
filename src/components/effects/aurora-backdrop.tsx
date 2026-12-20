export function AuroraBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* 极细建筑坐标网格（仅中部微显） */}
      <div className="arch-grid arch-grid-masked absolute inset-0 opacity-70" />

      {/* 流动氛围光晕：朱砂 / 琥珀 / 靛青玉 */}
      <div
        className="animate-aurora-a absolute -top-[18%] -left-[10%] h-[56vw] w-[56vw] max-h-[680px] max-w-[680px] rounded-full blur-[110px]"
        style={{
          background: 'radial-gradient(circle, var(--aurora-1) 0%, transparent 70%)',
        }}
      />
      <div
        className="animate-aurora-b absolute top-[18%] -right-[12%] h-[52vw] w-[52vw] max-h-[640px] max-w-[640px] rounded-full blur-[120px]"
        style={{
          background: 'radial-gradient(circle, var(--aurora-2) 0%, transparent 70%)',
        }}
      />
      <div
        className="animate-aurora-c absolute -bottom-[20%] left-[24%] h-[54vw] w-[54vw] max-h-[660px] max-w-[660px] rounded-full blur-[120px]"
        style={{
          background: 'radial-gradient(circle, var(--aurora-3) 0%, transparent 70%)',
        }}
      />
    </div>
  )
}
