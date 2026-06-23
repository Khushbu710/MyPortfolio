import styles from './About.module.css'

const INTERESTS = [
  'AI Agents & Autonomous Systems',
  'Privacy and Selective Disclosure',
  'Zero-Knowledge Proofs',
  'Open Source',
  // 'Developer Communities',
]

const COMMUNITIES = [
  'Dev3Pack Fellow',
  'SheFi Scholar (Season 16)',
  'Blockchain Domain, GDG IIT Mandi',
]

export default function About() {
  return (
    <div className={styles.page}>

      {/* ── Header: title + two-column intro/jp-note ───────────────── */}
      <header className={styles.header}>
        <h1 className={styles.title}>About</h1>
        <div className={styles.headerGrid}>
          <p className={styles.intro}>
            Lately, I've been spending a lot of time around 
            
            AI, Web3, and privacy..
            Currently exploring new ideas, chasing curiosity, 
            and whatever interesting rabbit hole I've fallen into this week.

          </p>
          <p className={styles.jpNote} lang="ja" aria-label="Personal note in Japanese">
            こんにちは。<br />
            私は クシュブ です。<br />
            ２年ぐらい 日本語を<br />
            勉強しています。<br />
            まだまだ ですが、楽しいです。
          </p>
        </div>
      </header>

      {/* ── Currently ──────────────────────────────────────────────── */}
      <section className={styles.section} aria-labelledby="currently-heading">
        <h2 className={styles.sectionLabel} id="currently-heading">Currently</h2>
        <div className={styles.currently}>
          <span className={styles.currentlyInstitution}>B.Tech @ IIT Mandi</span>
          <span className={styles.currentlyDegree}>Mechanical Engineering</span>
          <div className={styles.currentlyMuted}>
            <span>2024–2028</span>
            <span className={styles.dot} aria-hidden="true">·</span>
            <span>CGPA: 8.34</span>
          </div>
        </div>
      </section>

      {/* ── Two-column: Interests + Communities ────────────────────── */}
      <section className={styles.section} aria-label="Background">
        <div className={styles.twoCol}>

          <div className={styles.col}>
            <h2 className={styles.sectionLabel}>Areas of Interest</h2>
            <ul className={styles.plainList}>
              {INTERESTS.map((item) => (
                <li key={item} className={styles.plainItem}>{item}</li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h2 className={styles.sectionLabel}>Communities &amp; Fellowships</h2>
            <ul className={styles.plainList}>
              {COMMUNITIES.map((item) => (
                <li key={item} className={styles.plainItem}>{item}</li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* ── Recognition ────────────────────────────────────────────── */}
      <section className={styles.section} aria-labelledby="recognition-heading">
        <h2 className={styles.sectionLabel} id="recognition-heading">Recognition</h2>
        <ul className={styles.recognitionList}>
          <li className={styles.recognitionItem}>
            <span className={styles.recognitionName}>Hacktoberfest Supercontributor</span>
            <span className={styles.recognitionDetail}>Top 10k Global Contributor</span>
          </li>
        </ul>
      </section>

    </div>
  )
}