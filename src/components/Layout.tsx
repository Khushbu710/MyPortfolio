import { NavLink, Outlet } from 'react-router-dom'
import { ROUTES } from '../router/routes'
import styles from './Layout.module.css'

const NAV_LINKS: { label: string; to: string }[] = [
  { label: 'Home',      to: ROUTES.HOME },
  { label: 'About',     to: ROUTES.ABOUT },
  { label: 'Workbench', to: ROUTES.WORKBENCH },
  { label: 'Toolbox',   to: ROUTES.TOOLBOX },
  { label: 'Find Me',   to: ROUTES.FIND_ME },
]

export default function Layout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <span className={styles.wordmark}>Portfolio</span>
        <nav className={styles.nav}>
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === ROUTES.HOME}
              className={({ isActive }) =>
                [styles.link, isActive ? styles.active : ''].join(' ').trim()
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <small>© {new Date().getFullYear()} Portfolio</small>
      </footer>
    </div>
  )
}
