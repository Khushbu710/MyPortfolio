
import { Link, Outlet } from 'react-router-dom'
import { ROUTES } from '../router/routes'
import SiteFooter from './SiteFooter'
import styles from './InnerLayout.module.css'

export default function InnerLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to={ROUTES.HOME} className={styles.back} data-cursor="internal">
          ← Home
        </Link>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}