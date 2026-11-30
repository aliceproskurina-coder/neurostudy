import { useEffect, useState } from 'react'

function Progress() {
  const [lessons, setLessons] = useState(0)
  const [correct, setCorrect] = useState(0)

  useEffect(() => {
    setLessons(Number(localStorage.getItem('lessonsCompleted') || 0))
    setCorrect(Number(localStorage.getItem('correctAnswers') || 0))
  }, [])

  return (
    <main className="progress-page">
      <h1>Мой прогресс</h1>
      <p>Твои результаты обучения в NEUROSTUDY</p>

      <section>
        <h2>{lessons}</h2>
        <p>Пройдено уроков</p>
      </section>

      <section>
        <h2>{correct}</h2>
        <p>Правильных ответов</p>
      </section>

      <section>
        <h2>{lessons > 0 ? 'В пути!' : 'Начни обучение!'}</h2>
        <p>Твой учебный путь</p>
      </section>
    </main>
  )
}

export default Progress