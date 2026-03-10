import { useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { sections, type Section } from '../data/curriculum'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const { lessonId } = useParams()

  const initialOpen: Record<string, boolean> = {}
  for (const s of sections) {
    const isActive = [...s.lessons, ...s.exercises].some(l => l.id === lessonId)
    initialOpen[s.id] = isActive
  }
  if (!lessonId) initialOpen['javascript'] = true

  const [openSections, setOpenSections] = useState<Record<string, boolean>>(initialOpen)

  const toggleSection = (id: string) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      {sections.map(section => (
        <SidebarSection
          key={section.id}
          section={section}
          isOpen={openSections[section.id] ?? false}
          onToggle={() => toggleSection(section.id)}
          onClose={onClose}
        />
      ))}
    </aside>
  )
}

function SidebarSection({
  section,
  isOpen,
  onToggle,
  onClose,
}: {
  section: Section
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
}) {
  return (
    <div className="sidebar-section">
      <button className="sidebar-section-header" onClick={onToggle}>
        <span className="section-badge" style={{ background: section.color }}>
          {section.icon}
        </span>
        {section.title}
        <span className={`section-arrow ${isOpen ? 'open' : ''}`}>▶</span>
      </button>
      {isOpen && (
        <>
          <div className="sidebar-group-title">Dersler</div>
          {section.lessons.map(lesson => (
            <NavLink
              key={lesson.id}
              to={`/ders/${lesson.id}`}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              {lesson.title}
            </NavLink>
          ))}
          <div className="sidebar-group-title">Ödevler</div>
          {section.exercises.map(ex => (
            <NavLink
              key={ex.id}
              to={`/ders/${ex.id}`}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              {ex.title}
            </NavLink>
          ))}
        </>
      )}
    </div>
  )
}
