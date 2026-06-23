import styles from './SiteFooter.module.css'

const STATUS_ROWS = [
  { label: 'Coffee Consumed',   value: '∞' },
  { label: 'Browser Tabs Open', value: 'Too Many' },
  { label: 'Sleep Schedule',    value: 'Under Investigation' },
] as const

const BUG_ROWS = [
  { label: 'Bugs Found',   value: 'Some' },
  { label: 'Bugs Created', value: 'More Than Some' },
] as const

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.rule} />
      <div className={styles.block}>
        <p className={styles.heading}>Current System Status</p>

        <div className={styles.group}>
          {STATUS_ROWS.map(({ label, value }) => (
            <div key={label} className={styles.row}>
              <span className={styles.label}>{label}</span>
              <span className={styles.value}>{value}</span>
            </div>
          ))}
        </div>

        <div className={styles.group}>
          {BUG_ROWS.map(({ label, value }) => (
            <div key={label} className={styles.row}>
              <span className={styles.label}>{label}</span>
              <span className={styles.value}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}