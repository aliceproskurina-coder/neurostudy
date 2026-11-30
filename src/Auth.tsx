import { useState } from 'react'
import { supabase } from './lib/supabaseClient'

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(true)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setMessage('')

    if (isSignUp) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { username }
        }
      })

      if (error) {
        setMessage(error.message)
      } else {
        setMessage('Регистрация успешна! Проверь почту для подтверждения.')
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) setMessage(error.message)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0b0b16',
      color: 'white',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20
    }}>
      <form onSubmit={handleSubmit} style={{
        width: '100%',
        maxWidth: 380,
        background: '#171729',
        padding: 28,
        borderRadius: 20
      }}>
        <h1 style={{ color: '#9b83ff' }}>NEUROSTUDY</h1>
        <h2>{isSignUp ? 'Создать аккаунт' : 'Войти'}</h2>

        {isSignUp && (
          <input
            placeholder="Имя пользователя"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        )}

        <input
          type="email"
          placeholder="Электронная почта"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Пароль (минимум 6 символов)"
          value={password}
          onChange={e => setPassword(e.target.value)}
          minLength={6}
          required
        />

        <button type="submit">
          {isSignUp ? 'Зарегистрироваться' : 'Войти'}
        </button>

        <p>{message}</p>

        <button
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
        >
          {isSignUp ? 'Уже есть аккаунт? Войти' : 'Создать аккаунт'}
        </button>
      </form>
    </div>
  )
}