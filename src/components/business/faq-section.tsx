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
      className="relative py-10 sm:py-14 bg-[var(--bg)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="§ 06"
          sealText={t.faq.sealText}
          sealSubtext={t.faq.sealSubtext}
          subtitle={t.faq.subtitle}
          title={t.faq.title}
          description={t.faq.desc}
        />

        <div className="border-t border-[var(--line-strong)] divide-y divide-[var(--line)] border-b border-b-[var(--line)]">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={idx} className="group">
                <button
                  onClick={() => toggle(idx)}
                  className="w-full py-3 sm:py-3.5 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
                >
                  <div className="flex items-baseline gap-3 sm:gap-5">
                    <span
                      className={`font-mono text-[10px] tracking-[0.14em] shrink-0 transition-colors ${
                        isOpen ? 'text-[var(--accent-seal)]' : 'text-[var(--ink-faint)]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-serif font-semibold text-[var(--ink)] text-sm sm:text-[15px] tracking-tight group-hover:text-[var(--accent-seal)] transition-colors">
                      {item.question}
                    </span>
                  </div>

                  <span className="shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 text-[var(--accent-seal)]" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-3.5 pl-7 sm:pl-10 pr-4 sm:pr-8 text-xs sm:text-[13px] text-[var(--ink-body)] leading-relaxed font-sans max-w-4xl animate-in fade-in duration-200">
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
