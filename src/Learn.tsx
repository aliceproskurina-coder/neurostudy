import { useState } from 'react'
import Grammar from './Grammar'
import Progress from './Progress'
import Vocabulary from './Vocabulary'

function Learn() {
  const [section, setSection] = useState('home')

  if (section === 'grammar') {
    return (
      <>
        <button onClick={() => setSection('home')}>Назад</button>
        <Grammar />
      </>
    )
  }

  if (section === 'progress') {
    return (
      <>
        <button onClick={() => setSection('home')}>Назад</button>
        <Progress />
      </>
    )
  }

  if (section === 'vocabulary') {
    return (
      <>
        <button onClick={() => setSection('home')}>Назад</button>
        <Vocabulary />
      </>
    )
  }

  return (
    <main className="learn-page">
      <h1>Обучение NEUROSTUDY</h1>

      <button onClick={() => setSection('grammar')}>
        Грамматика
      </button>

      <button onClick={() => setSection('vocabulary')}>
        Словарь
      </button>

      <button>
        Практика
      </button>

      <button>
        Аудирование
      </button>

      <button onClick={() => setSection('progress')}>
        Мой прогресс
      </button>
    </main>
  )
}

export default Learn