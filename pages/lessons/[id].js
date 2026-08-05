import { useRouter } from 'next/router'
import { useContext, useState } from 'react'
import { I18nContext } from '../_app'

const content = {
  atoms: {
    title: 'Atoms & Molecules',
    blocks: [
      { type: 'text', text: 'Atoms are the building blocks of matter.' },
      { type: 'interactive', text: 'Try clicking elements to see details.' }
    ]
  },
  periodic: {
    title: 'Periodic Table Basics',
    blocks: [ { type: 'text', text: 'The periodic table organizes elements.' } ]
  }
}

export default function Lesson(){
  const { t } = useContext(I18nContext)
  const router = useRouter()
  const { id } = router.query
  const lesson = content[id] || { title: 'Not found', blocks: [] }
  const [selected, setSelected] = useState(null)

  return (
    <main className="page">
      <h1 className="neon">{lesson.title}</h1>
      {lesson.blocks.map((b,i)=> (
        <section key={i} className="lesson-block">
          {b.type==='text' && <p>{b.text}</p>}
          {b.type==='interactive' && (
            <div>
              <p>{b.text}</p>
              <div className="elements">
                {['H','O','C','N'].map(sym=> (
                  <button key={sym} className="elem" onClick={()=>setSelected(sym)}>{sym}</button>
                ))}
              </div>
              {selected && <div className="panel">{selected} — {t('elements.'+selected)}</div>}
            </div>
          )}
        </section>
      ))}
    </main>
  )
}
