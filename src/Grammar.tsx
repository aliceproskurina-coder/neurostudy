import { useState } from 'react'

const questions = [
  {
    question: 'She ___ to school every day.',
    options: ['go', 'goes', 'going', 'gone'],
    correct: 1,
    explanation: 'С he, she, it в Present Simple добавляем -s или -es.'
  },
  {
    question: 'I ___ coffee every morning.',
    options: ['drinks', 'drink', 'drinking', 'drank'],
    correct: 1,
    explanation: 'С I используем начальную форму глагола.'
  },
  {
    question: 'He does not ___ football.',
    options: ['plays', 'playing', 'play', 'played'],
    correct: 2,
    explanation: 'После does not используем начальную форму глагола.'
  },
  {
    question: '___ they live in London?',
    options: ['Does', 'Do', 'Are', 'Is'],
    correct: 1,
    explanation: 'В вопросах с they используем Do.'
  }
]

function Grammar() {
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [finished, setFinished] = useState(false)

  const question = questions[current]

  function nextQuestion() {
    if (selected === null) return

    const updated = [...answers, selected]
    setAnswers(updated)
    setSelected(null)

    if (current === questions.length - 1) {
  const score = updated.filter(
    (answer, index) => answer === questions[index].correct
  ).length

  const oldLessons = Number(localStorage.getItem('lessonsCompleted') || 0)
  const oldCorrect = Number(localStorage.getItem('correctAnswers') || 0)

  localStorage.setItem('lessonsCompleted', String(oldLessons + 1))
  localStorage.setItem('correctAnswers', String(oldCorrect + score))

  setFinished(true)
} else {
  setCurrent(current + 1)
}
  }

  function restart() {
    setStarted(false)
    setCurrent(0)
    setSelected(null)
    setAnswers([])
    setFinished(false)
  }

  if (!started) {
    return (
      <section className="grammar-page">
        <h1>Present Simple</h1>
        <p>Настоящее простое время</p>

        <h2>Когда используется?</h2>
        <p>
          Present Simple используется для регулярных действий,
          привычек и общеизвестных фактов.
        </p>

        <h2>Правило</h2>
        <p>I / You / We / They + глагол</p>
        <p>He / She / It + глагол с окончанием -s или -es</p>

        <h2>Примеры</h2>
        <p>I study English. — Я изучаю английский.</p>
        <p>She works every day. — Она работает каждый день.</p>

        <button onClick={() => setStarted(true)}>
          Начать упражнения
        </button>
      </section>
    )
  }

  if (finished) {
    const score = answers.filter(
      (answer, index) => answer === questions[index].correct
    ).length

    return (
      <section className="grammar-page">
        <h1>Урок завершён!</h1>
        <h2>Твой результат: {score} из {questions.length}</h2>
        <p>
          {score === 4
            ? 'Отличная работа! Все ответы правильные.'
            : 'Хорошая попытка! Повтори правила и попробуй ещё раз.'}
        </p>

        <button onClick={restart}>Пройти снова</button>
      </section>
    )
  }

  return (
    <section className="grammar-page">
      <p>Вопрос {current + 1} из {questions.length}</p>
      <h2>{question.question}</h2>

      {question.options.map((option, index) => (
        <button
          key={option}
          onClick={() => setSelected(index)}
          style={{
            display: 'block',
            margin: '10px 0',
            border: selected === index ? '2px solid #7657e8' : '1px solid #ccc'
          }}
        >
          {option}
        </button>
      ))}

      <button onClick={nextQuestion} disabled={selected === null}>
        {current === questions.length - 1 ? 'Завершить урок' : 'Следующий вопрос'}
      </button>
    </section>
  )
}

export default Grammar