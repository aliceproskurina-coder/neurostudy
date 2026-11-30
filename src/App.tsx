  
  import { useState } from 'react' 
import Learn from './Learn'
  function App() {
    const [page, setPage] = useState('home')
if (page === 'learn') {
  return <Learn />
}
    return (
   <main className="app">
  <section className="learn-page">
    <h1>Обучение</h1>
    <p>Добро пожаловать в NEUROSTUDY!</p>
    <button onClick={() => setPage('home')}>
      Назад
    </button>
  </section>
      <header className="header">
        <div className="logo">
          <span className="logo-icon">N</span>
          <span>NEUROSTUDY</span>
        </div>

        <div className="profile">
          <span>⚡ 0 XP</span>
          <span className="avatar">A</span>
        </div>
      </header>

      <section className="welcome">
        <p className="eyebrow">YOUR ENGLISH JOURNEY</p>
        <h1>
          Learn smarter.
          <br />
          <span>Think in English.</span>
        </h1>
        <p className="description">
          Твой персональный путь к свободному английскому.
        </p>

        <button className="start-button" onClick={() => setPage('learn')}>
          Начать обучение <span>→</span>
        </button>
      </section>

      <section className="level-card">
        <div>
          <p className="card-label">ТВОЙ УРОВЕНЬ</p>
          <h2>A2 — Elementary</h2>
          <p className="muted">Начни с небольшого шага сегодня.</p>
        </div>
        <div className="level-icon">EN</div>
      </section>

      <section className="daily">
        <div className="section-heading">
          <h2>Today's mission</h2>
          <span>01 / 05</span>
        </div>

        <div className="mission-card">
          <div className="mission-icon">📚</div>
          <div>
            <h3>5 новых слов</h3>
            <p>Расширь свой словарный запас</p>
          </div>
          <span className="arrow">→</span>
        </div>
      </section>

      <nav className="bottom-nav">
        <span className="active">⌂ Главная</span>
        <span>▤ Обучение</span>
        <span>◉ Прогресс</span>
      </nav>
    </main>
  )
}

export default App