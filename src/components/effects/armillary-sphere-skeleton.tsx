interface ArmillarySphereSkeletonProps {
  className?: string
}

/**
 * 极简同心圆细线骨架占位（无圆角卡片底衬）
 */
export function ArmillarySphereSkeleton({ className = '' }: ArmillarySphereSkeletonProps) {
  return (
    <div
      className={`relative w-full h-full min-h-[380px] flex items-center justify-center bg-transparent ${className}`}
      aria-label="格物乾坤仪加载中"
    >
      <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-[var(--line)] animate-[spin_24s_linear_infinite]" />
        <div
          className="absolute w-[82%] h-[82%] rounded-full border border-dashed border-[var(--ink-faint)] animate-[spin_16s_linear_infinite_reverse]"
          style={{ transform: 'rotateX(55deg) rotateY(20deg)' }}
        />
        <div
          className="absolute w-[62%] h-[62%] rounded-full border border-[var(--line)] animate-[spin_12s_linear_infinite]"
          style={{ transform: 'rotateX(30deg) rotateZ(45deg)' }}
        />
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-seal)] animate-pulse" />
      </div>

      <span className="absolute bottom-3 inset-x-0 text-center font-mono text-[10px] tracking-[0.2em] text-[var(--ink-muted)] uppercase">
        CALIBRATING ARMILLARY ...
      </span>
    </div>
  )
}
