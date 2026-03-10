import { Link } from 'react-router-dom'

interface HeaderProps {
  onToggleSidebar: () => void
}

export default function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={onToggleSidebar} aria-label="Menu">
          ☰
        </button>
        <Link to="/" className="header-logo">
          <span>📚</span> JS / TS / Playwright Eğitim
        </Link>
      </div>
    </header>
  )
}
