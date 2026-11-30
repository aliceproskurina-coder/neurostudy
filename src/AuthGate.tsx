import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { supabase } from './lib/supabaseClient'
import Auth from './Auth'

export default function AuthGate({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setLoading(false)
    })

    return () => data.subscription.unsubscribe()
  }, [])

  if (loading) return <div>Загрузка NEUROSTUDY...</div>

  if (!session) return <Auth />

  return <>{children}</>
}