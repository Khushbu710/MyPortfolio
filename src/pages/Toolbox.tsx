import { useState } from 'react'
import styles from './Toolbox.module.css'

interface Drawer {
  id: string
  title: string
  items: string[]
  note: string
}

const DRAWERS: Drawer[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['Solidity', 'Compact', 'C++', 'Python', 'JavaScript', 'TypeScript'],
    note: 'The languages I spend most of my time with.',
  },
  {
    id: 'web3',
    title: 'Web3',
    items: [
      'Smart Contracts',
      'Ethereum',
      'Base',
      'Arbitrum',
      'Midnight',
      'Hardhat',
      'Foundry',
      'Ethers.js',
    ],
    note: 'The ecosystem where most of my recent projects have lived.',
  },
  {
    id: 'ai',
    title: 'AI & ML',
    items: [
      'AI Agents',
      'LangChain',
      'Hugging Face',
      'Computer Vision',
    ],
    note: 'Usually where curiosity turns into experiments.',
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    items: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'Flask',
      'Django',
      'MongoDB',
    ],
    note: 'The pieces that keep everything running.',
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      'AWS',
      'Docker',
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
    ],
    note: 'The tools that quietly make everything easier.',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      'React',
      'Next.js',
      'Vite',
      'HTML/CSS',
      'Tailwind CSS',
    ],
    note: 'Where ideas become something people can actually use.',
  },
]

export default function Toolbox() {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Toolbox</h1>
        <p className={styles.subtitle}>Things I reach for often.</p>
      </header>

      <ul className={styles.list} role="list">
        {DRAWERS.map((drawer) => {
          const isOpen = openId === drawer.id

          return (
            <li key={drawer.id} className={styles.item}>
              <button
                className={styles.trigger}
                onClick={() => toggle(drawer.id)}
                aria-expanded={isOpen}
                aria-controls={`drawer-${drawer.id}`}
              >
                <span className={styles.drawerTitle}>
                  {drawer.title}
                </span>

                <span className={styles.drawerDescription}>
                  {drawer.note}
                </span>

                <span
                  className={styles.indicator}
                  aria-hidden="true"
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              <div
                id={`drawer-${drawer.id}`}
                role="region"
                aria-label={drawer.title}
                className={`${styles.panel} ${
                  isOpen ? styles.panelOpen : ''
                }`}
              >
                <div className={styles.panelInner}>
                  <p className={styles.items}>
                    {drawer.items.join(' • ')}
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      <p className={styles.footerNote}>
        Always learning a few more.
      </p>
    </div>
  )
}