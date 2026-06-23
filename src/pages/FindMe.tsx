import styles from './FindMe.module.css'

interface Platform {
  name: string
  description: string
  href: string
}

const PLATFORMS: Platform[] = [
  {
    name: 'GitHub',
    description: 'Where the code lives.',
    href: 'https://github.com/Khushbu710',
  },
  {
    name: 'LinkedIn',
    description: 'The professional side.',
    href: 'https://www.linkedin.com/in/khushbu-sharma-152440351/',
  },
  {
    name: 'Twitter',
    description: 'Thoughts, discoveries, and things I found interesting.',
    href: 'https://x.com/Khushbu_710',
  },
  {
    name: 'Telegram',
    description: 'For conversations that don\'t belong in email.',
    href: 'https://t.me/KhushbuSharmaaa',
  },
  {
    name: 'Email',
    description: 'For opportunities, collaborations, or just saying hello.',
    href: 'mailto:khushbu.sharma7105@gmail.com',
  },
  {
    name: 'Resume',
    description: 'The formal version of this website.',
    href: 'Resume.pdf',
  }
]

export default function FindMe() {
  return (
    <div className={styles.page}>

      {/* ── Header ── */}
      <header className={styles.header}>
        <h1 className={styles.title}>Find Me</h1>
        <p className={styles.subtitle}>A few places I spend time online.</p>
      </header>

      {/* ── Platform list ── */}
      <ul className={styles.list} role="list">
        {PLATFORMS.map((platform) => (
          <li key={platform.name} className={styles.item}>
            <a
              href={platform.href}
              className={styles.row}
              target={platform.href.startsWith('mailto') ? undefined : '_blank'}
              rel={platform.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              aria-label={`${platform.name} — ${platform.description}`}
            >
              <div className={styles.meta}>
                <span className={styles.name}>{platform.name}</span>
                <span className={styles.desc}>{platform.description}</span>
              </div>
              <span className={styles.arrow} aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>

      {/* ── Footer note ── */}
      <p className={styles.footerNote}>
        Thanks for stopping by.<br />
        Now let's build something cool.
      </p>

    </div>
  )
}