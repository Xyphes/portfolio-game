import { useEffect, useRef, useState } from 'react'
import { portfolio } from '../content/portfolio.data'
import type { Locale } from '../content/portfolio.schema'
import { localize } from '../content/selectors'
import { ClassicIcon, type ClassicIconName } from './ClassicIcon'

const icons: Record<(typeof portfolio.links)[number]['kind'], ClassicIconName> = {
  phone: 'phone',
  email: 'email',
  github: 'github',
  linkedin: 'linkedin',
  discord: 'people',
}

type ContactIconLinksProps = {
  locale: Locale
  className?: string
}

export function ContactIconLinks({ locale, className }: ContactIconLinksProps) {
  const [copyFeedback, setCopyFeedback] = useState<'copied' | 'failed' | null>(null)
  const feedbackTimer = useRef<number | null>(null)
  const copyLabel = locale === 'fr' ? 'Copier le lien du portfolio' : 'Copy portfolio link'
  const copiedLabel = locale === 'fr' ? 'Lien copié' : 'Link copied'
  const failedLabel = locale === 'fr' ? 'Impossible de copier le lien' : 'Unable to copy link'

  useEffect(() => () => {
    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current)
  }, [])

  const copyCurrentLink = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable')
      await navigator.clipboard.writeText(window.location.href)
      setCopyFeedback('copied')
    } catch {
      setCopyFeedback('failed')
    }

    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current)
    feedbackTimer.current = window.setTimeout(() => setCopyFeedback(null), 2000)
  }

  return (
    <nav
      className={['contact-icon-links', className].filter(Boolean).join(' ')}
      aria-label={locale === 'fr' ? 'Contacts' : 'Contact links'}
    >
      {portfolio.links.map((link) => (
        <a
          key={link.kind}
          href={link.href}
          aria-label={localize(link.label, locale)}
          title={localize(link.label, locale)}
          target={link.kind === 'github' || link.kind === 'linkedin' ? '_blank' : undefined}
          rel={link.kind === 'github' || link.kind === 'linkedin' ? 'noopener noreferrer' : undefined}
        >
          <ClassicIcon name={icons[link.kind]} />
        </a>
      ))}
      <button type="button" aria-label={copyLabel} title={copyLabel} onClick={copyCurrentLink}>
        <span className="contact-link-emoji" aria-hidden="true">🔗</span>
      </button>
      {copyFeedback && (
        <span className="contact-copy-feedback" role="status" aria-live="polite">
          {copyFeedback === 'copied' ? copiedLabel : failedLabel}
        </span>
      )}
    </nav>
  )
}
