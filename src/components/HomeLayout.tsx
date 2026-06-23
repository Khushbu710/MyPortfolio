import { Outlet } from 'react-router-dom'
import SiteFooter from './SiteFooter'
import styles from './HomeLayout.module.css'

export default function HomeLayout() {
  return (
    <div className={styles.shell}>
      <main className={styles.main}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
