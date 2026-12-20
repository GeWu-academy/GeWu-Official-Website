/**
 * 瑞士建筑制图级纵向基准线（替代所有模糊光晕与背景噪点）
 */
export function AuroraBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto h-full border-x border-[var(--line-subtle)]" />
    </div>
  )
}
