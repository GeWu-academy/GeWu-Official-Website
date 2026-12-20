import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { SectionHeader } from '@/components/ui/section-header'
import { useI18n } from '@/i18n'

/**
 * 纯净无框线条 FAQ 手风琴（零圆角、零背景盒子、仅 1px 水平基准线）
 */
export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { t } = useI18n()

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section
      id="faq"
      className="relative py-24 sm:py-32 bg-[var(--bg)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          indexLabel="§ 06"
          sealText={t.faq.sealText}
          sealSubtext={t.faq.sealSubtext}
          subtitle={t.faq.subtitle}
          title={t.faq.title}
          description={t.faq.desc}
        />

        <div className="max-w-4xl border-t border-[var(--line-strong)] divide-y divide-[var(--line)] border-b border-b-[var(--line)]">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={idx} className="group">
                <button
                  onClick={() => toggle(idx)}
                  className="w-full py-6 sm:py-7 text-left flex items-center justify-between gap-6 cursor-pointer transition-colors"
                >
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span
                      className={`font-mono text-[11px] tracking-[0.18em] shrink-0 transition-colors ${
                        isOpen ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-faint)]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-serif font-semibold text-[var(--ink)] text-base sm:text-lg tracking-tight group-hover:text-[var(--accent-seal)] transition-colors">
                      {item.question}
                    </span>
                  </div>

                  <span className="shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[var(--accent-seal)]" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-7 pl-9 sm:pl-14 pr-6 sm:pr-12 text-sm text-[var(--ink-body)] leading-relaxed font-sans max-w-3xl animate-in fade-in duration-200">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
