import { Link } from 'react-router-dom'
import { FileText, ShieldCheck } from 'lucide-react'
import { Kicker } from '@/components/ui/Kicker'
import { StickerStrip } from '@/components/ui/StickerStrip'
import { useI18n } from '@/i18n/I18nProvider'
import { routes } from '@/config/routes'
import { site } from '@/config/site'
import { fmt } from '@/lib/format'

/** Terms of Use and Privacy Policy, same layout, copy from legal.*.ts. */
export default function LegalPage({ doc }: { doc: 'terms' | 'privacy' }) {
  const { t } = useI18n()
  const l = t.legal
  const page = l[doc]
  const other = doc === 'terms' ? { to: routes.privacy, label: l.privacy.title, Icon: ShieldCheck } : { to: routes.terms, label: l.terms.title, Icon: FileText }

  return (
    <article className="mx-auto max-w-[820px] px-4 pb-16 pt-28 sm:px-6" data-legal={doc}>
      <header>
        <StickerStrip width="w-16" />
        <Kicker className="mt-5">{l.kicker}</Kicker>
        <h1 className="mt-3 font-display text-[clamp(2rem,4.5vw,3rem)] font-semibold tracking-tight">{page.title}</h1>
        <p className="mt-2 font-mono text-xs text-ink-3">{l.updated}</p>
        <p className="mt-6 text-lg leading-relaxed text-ink-2">{page.intro}</p>
      </header>

      <div className="glass mt-10 grid gap-8 rounded-3xl p-6 sm:p-9">
        {page.sections.map((s) => (
          <section key={s.h}>
            <h2 className="font-display text-xl font-semibold text-ink">{s.h}</h2>
            <div className="mt-3 grid gap-3">
              {s.p.map((para) => (
                <p key={para} className="leading-relaxed text-ink-2">
                  {para}
                </p>
              ))}
            </div>
          </section>
        ))}
        {site.legalContactEmail && (
          <p className="border-t border-line pt-6 text-ink-2" data-legal-contact="">
            {fmt(l.contact, { email: site.legalContactEmail })}
          </p>
        )}
      </div>

      <p className="mt-8 text-sm text-ink-3">
        {l.seeAlso}:{' '}
        <Link to={other.to} className="inline-flex min-h-9 items-center gap-1.5 font-semibold text-[#8fb8ff] hover:text-ink">
          <other.Icon size={16} aria-hidden="true" />
          {other.label}
        </Link>
      </p>
    </article>
  )
}
