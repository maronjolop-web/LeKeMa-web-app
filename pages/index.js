import Link from 'next/link'
import { useContext } from 'react'
import { I18nContext } from './_app'

const lessons = [
  { id: 'atoms', titleKey: 'lessons.atoms.title' },
  { id: 'periodic', titleKey: 'lessons.periodic.title' },
]

export default function Home() {
  const { t } = useContext(I18nContext)
  return (
    <main className="page">
      <header className="hero">
        <h1 className="neon">LeKeMa — Learn Kemia</h1>
        <p className="lead">{t('home.tagline')}</p>
        <div className="actions">
          <Link href="/lessons/atoms"><a className="btn">{t('home.startLearning')}</a></Link>
          <Link href="/quiz/1"><a className="btn ghost">{t('home.takeQuiz')}</a></Link>
        </div>
      </header>

      <section className="cards">
        {lessons.map(l => (
          <article key={l.id} className="card">
            <h3>{t(l.titleKey)}</h3>
            <p>{t('lessons.commonDesc')}</p>
            <Link href={`/lessons/${l.id}`}><a className="btn small">{t('home.open')}</a></Link>
          </article>
        ))}
      </section>

      <footer className="footer">
        <Link href="/leaderboard"><a>{t('home.leaderboard')}</a></Link>
      </footer>
    </main>
  )
}
