import { Link } from 'react-router-dom'
import { sections } from '../data/curriculum'

const descriptions: Record<string, string> = {
  javascript:
    'Sıfırdan ileri seviyeye JavaScript. Değişkenler, fonksiyonlar, asenkron programlama, OOP ve daha fazlası.',
  typescript:
    'JavaScript bilgini TypeScript ile güçlendir. Tip sistemi, generics, utility types ve ileri konular.',
  playwright:
    'Modern test otomasyonu. Locator stratejileri, POM, API testing, CI/CD entegrasyonu.',
}

export default function HomePage() {
  const totalLessons = sections.reduce((a, s) => a + s.lessons.length, 0)
  const totalExercises = sections.reduce((a, s) => a + s.exercises.length, 0)

  return (
    <div className="home">
      <div className="home-hero">
        <h1>JavaScript, TypeScript & Playwright</h1>
        <p>
          Sıfırdan başlayarak JavaScript ve TypeScript dillerini öğren,
          Playwright ile profesyonel test otomasyonu yaz.
        </p>
        <div className="home-stats">
          <div className="stat-item">
            <div className="stat-number">{totalLessons}</div>
            <div className="stat-label">Ders</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{totalExercises}</div>
            <div className="stat-label">Ödev</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{sections.length}</div>
            <div className="stat-label">Bölüm</div>
          </div>
        </div>
      </div>

      <div className="home-sections">
        {sections.map(section => (
          <Link
            key={section.id}
            to={`/ders/${section.lessons[0].id}`}
            className="section-card"
          >
            <div className="section-card-header">
              <div className="section-card-badge" style={{ background: section.color }}>
                {section.icon}
              </div>
              <h2>{section.title}</h2>
            </div>
            <p>{descriptions[section.id]}</p>
            <div className="section-card-meta">
              <span>{section.lessons.length} ders</span>
              <span>{section.exercises.length} ödev</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
