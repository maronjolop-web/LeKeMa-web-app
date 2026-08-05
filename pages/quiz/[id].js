import { useRouter } from 'next/router'
import { useEffect, useState, useContext } from 'react'
import { I18nContext } from '../_app'

const quizzes = {
  1: {
    title: 'Basics Quiz',
    questions: [
      { q: 'What is the symbol for Hydrogen?', choices: ['H','He','O'], a: 0 },
      { q: 'What makes up atoms?', choices: ['Protons','Sand','Lights'], a: 0 }
    ]
  }
}

export default function Quiz(){
  const { t } = useContext(I18nContext)
  const router = useRouter()
  const { id } = router.query
  const quiz = quizzes[id] || { title: 'No quiz', questions: [] }
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)

  function answer(i){
    if(i===quiz.questions[index].a) setScore(s=>s+1)
    if(index+1<quiz.questions.length) setIndex(index+1)
    else finish()
  }

  function finish(){
    const user = JSON.parse(localStorage.getItem('le_kema_user') || '{}')
    const entry = { name: user.name || 'Guest', score }
    const lb = JSON.parse(localStorage.getItem('le_kema_leaderboard') || '[]')
    lb.push(entry)
    localStorage.setItem('le_kema_leaderboard', JSON.stringify(lb))
    router.push('/leaderboard')
  }

  if(!quiz.questions.length) return <main className="page"><p>{t('quiz.noQuiz')}</p></main>

  const q = quiz.questions[index]
  return (
    <main className="page">
      <h2 className="neon">{quiz.title}</h2>
      <div className="quiz">
        <p className="q">{q.q}</p>
        <div className="choices">
          {q.choices.map((c,i)=> <button key={i} className="btn" onClick={()=>answer(i)}>{c}</button>)}
        </div>
        <p>Progress: {index+1}/{quiz.questions.length}</p>
      </div>
    </main>
  )
}
