import { useEffect, useState, useContext } from 'react'
import { I18nContext } from './_app'

export default function Leaderboard(){
  const { t } = useContext(I18nContext)
  const [list, setList] = useState([])

  useEffect(()=>{
    const lb = JSON.parse(localStorage.getItem('le_kema_leaderboard') || '[]')
    lb.sort((a,b)=>b.score - a.score)
    setList(lb)
  },[])

  return (
    <main className="page">
      <h2 className="neon">{t('leaderboard.title')}</h2>
      <ol className="leaderboard">
        {list.map((p,i)=> <li key={i}>{p.name} — {p.score}</li>)}
      </ol>
    </main>
  )
}
