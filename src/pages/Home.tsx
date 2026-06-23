import { Link } from 'react-router-dom'
import { ROUTES } from '../router/routes'
import styles from './Home.module.css'
import profile from '../assets/profile.jpeg'

const STATUS_ITEMS = [
  {
    label: 'Building',
    content: <span className={styles.statusValue}>AI Agents &amp; Web3 Systems</span>,
  },
  {
    label: 'Exploring',
    content: <span className={styles.statusValue}>Privacy &amp; Zero-Knowledge Proofs</span>,
  },
  {
    label: 'Listening',
    content: (
      <a href="https://open.spotify.com/track/5YVmHTAsdWnoanWXB7AwZX?si=c8757ed1e4db402b" className={styles.statusLink} aria-label="Open current playlist" target="_blank" rel="noopener noreferrer">
        Enter My Headphones
      </a>
    ),
  },
] as const

const NAV_ITEMS = [
  {
    label: 'About',
    to: ROUTES.ABOUT,
    description: 'Background, thinking, and what drives the work.',
  },
  {
    label: 'Workbench',
    to: ROUTES.WORKBENCH,
    description: 'Projects built — shipped products, experiments, and prototypes.',
  },
  {
    label: 'Toolbox',
    to: ROUTES.TOOLBOX,
    description: 'Languages, frameworks, and infrastructure I reach for.',
  },
  {
    label: 'Find Me',
    to: ROUTES.FIND_ME,
    description: 'Links, handles, and ways to get in touch.',
  },
] as const

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.grid}>

        {/* ── LEFT ── */}
        <aside className={styles.left}>

          <img
            src={profile}
            alt="Khushbu Sharma"
            className={styles.avatar}
          />

          <h1 className={styles.name}>
            Khushbu<br />Sharma
          </h1>

          <p className={styles.subtitle}>
            Still figuring things out.
          </p>

          <p className={styles.intro}>
            A little bit of curiosity, a little bit of chaos,
            and an ongoing collection of things I accidentally became interested in.
          </p>

          <p className={styles.introSecondary}>
            Powered by hackathon deadlines and an unhealthy number of open browser tabs.
          </p>

          <ul className={styles.statusList} aria-label="Current activity">
            {STATUS_ITEMS.map(({ label, content }) => (
              <li key={label} className={styles.statusItem}>
                <span className={styles.statusBullet} aria-hidden="true">•</span>
                <div className={styles.statusBody}>
                  <span className={styles.statusLabel}>{label}:</span>
                  {content}
                </div>
              </li>
            ))}
          </ul>

        </aside>

        {/* ── RIGHT ── */}
        <nav className={styles.right} aria-label="Portfolio sections">
          <ul className={styles.navList} role="list">
            {NAV_ITEMS.map(({ label, to, description }) => (
              <li key={to} className={styles.navRow}>
                <Link to={to} className={styles.navItem}>
                  <span className={styles.navTitle}>{label}</span>
                  <span className={styles.navDesc}>{description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </div>
  )
}