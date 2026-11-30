import { useState } from 'react'

const words = [
  { en: 'Achieve', ru: 'Достигать', example: 'I want to achieve my goals.' },
  { en: 'Improve', ru: 'Улучшать', example: 'I want to improve my English.' },
  { en: 'Opportunity', ru: 'Возможность', example: 'This is a great opportunity.' },
  { en: 'Although', ru: 'Хотя', example: 'Although it was difficult, I tried.' },
  { en: 'Environment', ru: 'Окружающая среда', example: 'We must protect the environment.' }
]

function Vocabulary() {
  const [current, setCurrent] = useState(0)
  const [showTranslation, setShowTranslation] = useState(false)
  const [learned, setLearned] = useState(0)

  function nextWord(known: boolean) {
    if (known) {
      setLearned(learned + 1)
    }

    setShowTranslation(false)
    setCurrent((current + 1) % words.length)
  }

  const word = words[current]

  return (
    <main>
      <h1>Словарь</h1>
      <p>Карточка {current + 1} из {words.length}</p>

      <section>
        <h2>{word.en}</h2>

        {showTranslation && (
          <>
            <h3>{word.ru}</h3>
            <p>{word.example}</p>
          </>
        )}

        <button onClick={() => setShowTranslation(true)}>
          Показать перевод
        </button>
      </section>

      <p>Выучено слов: {learned}</p>

      <button onClick={() => nextWord(true)}>
        Знаю
      </button>

      <button onClick={() => nextWord(false)}>
        Повторить
      </button>
    </main>
  )
}

export default Vocabulary