import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { sections } from '../data/curriculum'
import MarkdownRenderer from '../components/MarkdownRenderer'

function findLessonFile(id: string): string | undefined {
  for (const s of sections) {
    for (const l of s.lessons) if (l.id === id) return l.file
    for (const e of s.exercises) if (e.id === id) return e.file
  }
  return undefined
}

function getOrderedList() {
  const ordered: { id: string; title: string }[] = []
  for (const s of sections) {
    for (let i = 0; i < s.lessons.length; i++) {
      ordered.push(s.lessons[i])
      if (s.exercises[i]) ordered.push(s.exercises[i])
    }
  }
  return ordered
}

export default function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>()
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!lessonId) return
    const file = findLessonFile(lessonId)
    if (!file) {
      setContent('# Ders bulunamadı\n\nAradığınız ders mevcut değil.')
      setLoading(false)
      return
    }

    setLoading(true)
    const basePath = import.meta.env.BASE_URL || './'
    fetch(`${basePath}content/${file}`)
      .then(r => {
        if (!r.ok) throw new Error('Dosya bulunamadı')
        return r.text()
      })
      .then(text => {
        setContent(text)
        setLoading(false)
        window.scrollTo(0, 0)
      })
      .catch(() => {
        setContent('# Yükleme hatası\n\nDers içeriği yüklenemedi.')
        setLoading(false)
      })
  }, [lessonId])

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner" />
        Yükleniyor...
      </div>
    )
  }

  const ordered = getOrderedList()
  const currentIndex = ordered.findIndex(l => l.id === lessonId)
  const prev = currentIndex > 0 ? ordered[currentIndex - 1] : null
  const next = currentIndex < ordered.length - 1 ? ordered[currentIndex + 1] : null

  return (
    <>
      <MarkdownRenderer content={content} />
      <div className="markdown-wrapper">
        <div className="lesson-nav">
          {prev ? (
            <Link to={`/ders/${prev.id}`}>
              <span className="lesson-nav-label">← Önceki</span>
              <span className="lesson-nav-title">{prev.title}</span>
            </Link>
          ) : <span />}
          {next ? (
            <Link to={`/ders/${next.id}`}>
              <span className="lesson-nav-label">Sonraki →</span>
              <span className="lesson-nav-title">{next.title}</span>
            </Link>
          ) : <span />}
        </div>
      </div>
    </>
  )
}
