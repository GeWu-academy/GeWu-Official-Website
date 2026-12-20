import { useState, useEffect, useRef } from 'react'
import { X, Copy, Check, ArrowUpRight, Download } from 'lucide-react'
import { COMMUNITY_INFO } from '@/data/community-data'
import { ScholarSeal } from '@/components/ui/scholar-seal'
import { useI18n } from '@/i18n'
import { useUIStore } from '@/store/use-ui-store'
import maintainerQrImg from '@/assets/maintainer-qr.webp'
import { gsap } from '@/animation'

interface MaintainerDialogProps {
  isOpen?: boolean
  onClose?: () => void
}

/**
 * 极简瑞士编辑风 · 山长拜帖弹窗（0px 直角 · 1px 细线分割 · 无嵌套卡片）
 */
export function MaintainerDialog({ isOpen: propIsOpen, onClose: propOnClose }: MaintainerDialogProps) {
  const storeIsOpen = useUIStore((s) => s.isMaintainerOpen)
  const storeClose = useUIStore((s) => s.closeMaintainerModal)

  const isOpen = propIsOpen !== undefined ? propIsOpen : storeIsOpen
  const onClose = propOnClose !== undefined ? propOnClose : storeClose

  const modalRef = useRef<HTMLDivElement>(null)
  const [copiedWechat, setCopiedWechat] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const { t } = useI18n()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
      if (modalRef.current) {
        gsap.fromTo(
          modalRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out' }
        )
      }
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const copyWechat = () => {
    navigator.clipboard.writeText(COMMUNITY_INFO.maintainerContact.wechat)
    setCopiedWechat(true)
    setTimeout(() => setCopiedWechat(false), 2000)
  }

  const copyEmail = () => {
    navigator.clipboard.writeText(COMMUNITY_INFO.maintainerContact.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* 极简半透明黑遮罩 */}
      <div
        className="fixed inset-0 bg-black/45 transition-opacity duration-200"
        onClick={onClose}
      />

      {/* 拜帖主体：0px 直角 · 1px 强基准线 · 双栏一屏展示 */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.maintainerModal.title}
        className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[var(--bg)] border border-[var(--line-strong)] rounded-none"
      >
        {/* 顶栏 */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[var(--line)]">
          <div className="flex items-center gap-3">
            <ScholarSeal
              text={t.maintainerModal.sealText}
              subtext={t.maintainerModal.sealSubtext}
              size="sm"
              variant="cinnabar"
            />
            <div>
              <h3 className="font-serif font-bold text-base sm:text-lg text-[var(--ink)] tracking-wide">
                {t.maintainerModal.title}
              </h3>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)] mt-0.5">
                {t.maintainerModal.tagline}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label={t.maintainerModal.closeBtn}
            className="p-2 text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 主体双栏（中线 1px 分割，零嵌套盒子） */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:divide-x md:divide-[var(--line)]">
          {/* 左栏：说明 + 联系方式细线台账 */}
          <div className="md:col-span-7 px-6 sm:px-8 py-7 flex flex-col justify-between gap-8 border-b md:border-b-0 border-[var(--line)]">
            <div className="border-l border-[var(--accent-seal)] pl-4">
              <p className="font-serif text-xs sm:text-sm text-[var(--ink-body)] leading-relaxed">
                {t.maintainerModal.tipPrefix}
              </p>
              <p className="font-sans text-xs sm:text-sm font-semibold text-[var(--ink)] my-1.5">
                {t.maintainerModal.tipHighlight}
              </p>
              <p className="font-serif text-xs text-[var(--ink-muted)]">
                {t.maintainerModal.tipSuffix}
              </p>
            </div>

            <div className="border-y border-[var(--line)] divide-y divide-[var(--line)]">
              {/* 微信 */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] block">
                    {t.maintainerModal.wechatLabel}
                  </span>
                  <span className="font-mono text-sm font-semibold text-[var(--ink)] block mt-0.5 truncate">
                    {COMMUNITY_INFO.maintainerContact.wechat}
                  </span>
                </div>
                <button
                  onClick={copyWechat}
                  className="hairline-link shrink-0 text-xs font-serif text-[var(--ink)] cursor-pointer"
                >
                  {copiedWechat ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--accent-seal)]" />
                      <span className="text-[var(--accent-seal)]">{t.maintainerModal.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 opacity-60" />
                      <span>{t.maintainerModal.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>

              {/* 邮箱 */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] block">
                    {t.maintainerModal.emailLabel}
                  </span>
                  <span className="font-mono text-sm font-semibold text-[var(--ink)] block mt-0.5 truncate">
                    {COMMUNITY_INFO.maintainerContact.email}
                  </span>
                </div>
                <button
                  onClick={copyEmail}
                  className="hairline-link shrink-0 text-xs font-serif text-[var(--ink)] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--accent-seal)]" />
                      <span className="text-[var(--accent-seal)]">{t.maintainerModal.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 opacity-60" />
                      <span>{t.maintainerModal.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[var(--ink-muted)] uppercase">
              <span>{COMMUNITY_INFO.maintainerContact.name}</span>
              <span>{COMMUNITY_INFO.maintainerContact.region}</span>
            </div>
          </div>

          {/* 右栏：极简无框二维码 */}
          <div className="md:col-span-5 px-6 sm:px-7 py-7 flex flex-col items-center justify-center gap-4">
            <div className="border border-[var(--line)] p-2 bg-white">
              <img
                src={maintainerQrImg}
                alt="Maintainer QR Code"
                width={176}
                height={262}
                decoding="async"
                className="w-40 sm:w-44 h-auto object-contain block"
              />
            </div>

            <div className="flex items-center gap-5 text-[11px] font-serif text-[var(--ink-muted)]">
              <a
                href={maintainerQrImg}
                download="Alkaid-WeChat-QRCode.webp"
                className="hairline-link hover:text-[var(--ink)] transition-colors"
              >
                <Download className="w-3 h-3" />
                <span>{t.maintainerModal.saveQrBtn}</span>
              </a>
              <a
                href={maintainerQrImg}
                target="_blank"
                rel="noreferrer"
                className="hairline-link hover:text-[var(--ink)] transition-colors"
              >
                <span>{t.maintainerModal.viewFullBtn}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
