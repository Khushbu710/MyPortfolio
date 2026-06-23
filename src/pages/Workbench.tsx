import { useState, useCallback } from 'react'
import { PROJECTS, ALL_TAGS, type Tag, type Project } from './workbench.data'
import styles from './Workbench.module.css'

/* ── Format tags as "AI • Web3 • Privacy" ─────────────────────────── */
function formatTags(tags: readonly Tag[]): string {
  return tags.join(' • ')
}

/* ─── Expanded panel ─────────────────────────────────────────────────── */
interface PanelProps {
  project: Project
  index: number
  filteredProjects: Project[]
  onNavigate: (id: string) => void
}

function ExpandedPanel({ project, index, filteredProjects, onNavigate }: PanelProps) {
  const total = filteredProjects.length
  const prev  = index > 0           ? filteredProjects[index - 1] : null
  const next  = index < total - 1   ? filteredProjects[index + 1] : null

  return (
    <div className={styles.panel}>
      <div className={styles.panelInner}>

        {/* ── Three-column detail grid ── */}
        <div className={styles.panelGrid}>

          <div className={styles.panelSection}>
            <h3 className={styles.panelLabel}>Overview</h3>
            <p className={styles.panelText}>{project.overview}</p>
          </div>

          <div className={styles.panelSection}>
            <h3 className={styles.panelLabel}>Tech Stack</h3>
            <ul className={styles.stackList}>
              {project.techStack.map((tech) => (
                <li key={tech} className={styles.stackItem}>{tech}</li>
              ))}
            </ul>
          </div>

          <div className={styles.panelSection}>
            <h3 className={styles.panelLabel}>Links</h3>
            <div className={styles.linkList}>
              {project.links.demo && (
                <a href={project.links.demo} className={styles.panelLink}
                   target="_blank" rel="noopener noreferrer">
                  Live Demo
                </a>
              )}
              {project.links.github && (
                <a href={project.links.github} className={styles.panelLink}
                   target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
              {!project.links.demo && !project.links.github && (
                <span className={styles.panelMuted}>Coming soon</span>
              )}
            </div>
          </div>

        </div>

        {/* ── Prev / Next — always rendered, disabled when at boundary ── */}
        <div className={styles.panelNav}>
          <button
            className={styles.panelNavBtn}
            onClick={() => prev && onNavigate(prev.id)}
            disabled={!prev}
            aria-disabled={!prev}
          >
            ← {prev ? prev.name : 'Previous'}
          </button>

          <button
            className={`${styles.panelNavBtn} ${styles.panelNavBtnRight}`}
            onClick={() => next && onNavigate(next.id)}
            disabled={!next}
            aria-disabled={!next}
          >
            {next ? next.name : 'Next'} →
          </button>
        </div>

      </div>
    </div>
  )
}

/* ─── Project row ────────────────────────────────────────────────────── */
interface RowProps {
  project: Project
  index: number
  isOpen: boolean
  filteredProjects: Project[]
  onToggle: (id: string) => void
  onNavigate: (id: string) => void
}

function ProjectRow({ project, index, isOpen, filteredProjects, onToggle, onNavigate }: RowProps) {
  return (
    <li className={styles.row}>
      <button
        className={`${styles.rowHeader} ${isOpen ? styles.rowHeaderOpen : ''}`}
        onClick={() => onToggle(project.id)}
        aria-expanded={isOpen}
        aria-controls={`panel-${project.id}`}
      >
        <div className={styles.rowMeta}>
          <span className={styles.rowName}>{project.name}</span>
          <span className={styles.rowTagline}>{project.tagline}</span>
          <span className={styles.rowTags}>{formatTags(project.tags)}</span>
        </div>
        <span
          className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}
          aria-hidden="true"
        >↑</span>
      </button>

      {isOpen && (
        <div id={`panel-${project.id}`} role="region" aria-label={`${project.name} details`}>
          <ExpandedPanel
            project={project}
            index={index}
            filteredProjects={filteredProjects}
            onNavigate={onNavigate}
          />
        </div>
      )}
    </li>
  )
}

/* ─── Browse the Chaos dropdown ──────────────────────────────────────── */
interface FilterProps {
  selected: Tag[]
  onChange: (tags: Tag[]) => void
  projectCount: number
}

function FilterDropdown({
  selected,
  onChange,
  projectCount,
}: FilterProps) {
  const [open, setOpen] = useState(false)

  const toggle = useCallback((tag: Tag) => {
    onChange(
      selected.includes(tag)
        ? selected.filter((t) => t !== tag)
        : [...selected, tag]
    )
  }, [selected, onChange])

  const label = `Browse the Chaos · ${projectCount} ${
    projectCount === 1 ? 'Project' : 'Projects'
  }`

  return (
    <div className={styles.filterWrap}>
      <button
        className={styles.filterTrigger}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span>{label}</span>
        <span
          className={`${styles.filterArrow} ${open ? styles.filterArrowOpen : ''}`}
          aria-hidden="true"
        >↓</span>
      </button>

      {open && (
        <ul className={styles.filterMenu} role="listbox" aria-multiselectable="true">
          {ALL_TAGS.map((tag) => {
            const active = selected.includes(tag)
            return (
              <li
                key={tag}
                role="option"
                aria-selected={active}
                className={`${styles.filterOption} ${active ? styles.filterOptionActive : ''}`}
                onClick={() => toggle(tag)}
              >
                <span className={styles.filterCheck} aria-hidden="true">
                  {active ? '×' : ''}
                </span>
                {tag}
              </li>
            )
          })}
          {selected.length > 0 && (
            <li
              role="option"
              aria-selected={false}
              className={`${styles.filterOption} ${styles.filterClear}`}
              onClick={() => { onChange([]); setOpen(false) }}
            >
              Clear all
            </li>
          )}
        </ul>
      )}
    </div>
  )
}

/* ─── Page ───────────────────────────────────────────────────────────── */
export default function Workbench() {
  const [activeTags, setActiveTags] = useState<Tag[]>([])
  const [openId, setOpenId]         = useState<string | null>(null)

  const filtered = activeTags.length === 0
    ? PROJECTS
    : PROJECTS.filter((p) => activeTags.every((t) => p.tags.includes(t)))

  const handleToggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }, [])

  const handleNavigate = useCallback((id: string) => {
    setOpenId(id)
    requestAnimationFrame(() => {
      document.getElementById(`row-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [])

  return (
    <div className={styles.page}>

      <header className={styles.header}>
        <h1 className={styles.title}>Workbench</h1>
        <p className={styles.subtitle}>
          A collection of things I've built, broken, rebuilt, and shipped.
        </p>
        <p className={styles.count}>{PROJECTS.length} projects and counting…</p>
      </header>

      <div className={styles.filterBar}>
        <FilterDropdown
          selected={activeTags}
          onChange={setActiveTags}
          projectCount={filtered.length}
        />
      </div>

      {filtered.length > 0 ? (
        <ul className={styles.list} role="list">
          {filtered.map((project, i) => (
            <li key={project.id} id={`row-${project.id}`} className={styles.listItem}>
              <ProjectRow
                project={project}
                index={i}
                isOpen={openId === project.id}
                filteredProjects={filtered}
                onToggle={handleToggle}
                onNavigate={handleNavigate}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>No projects match the selected filters.</p>
      )}

      <p className={styles.footerNote}>The list keeps growing.</p>

    </div>
  )
}