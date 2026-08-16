import { useEffect, useState } from 'react'
import { Comparison } from './pages/Comparison'
import { Essentiel } from './pages/Essentiel'
import { Home } from './pages/Home'
import { Premium } from './pages/Premium'

export type Route = '/' | '/essentiel' | '/premium' | '/comparison'

const currentRoute = (): Route => {
  const path = window.location.hash.slice(1) || '/'
  return ['/', '/essentiel', '/premium', '/comparison'].includes(path) ? path as Route : '/'
}

export function App() {
  const [route, setRoute] = useState<Route>(currentRoute)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const onPop = () => { setRoute(currentRoute()); window.scrollTo(0, 0) }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (next: Route) => {
    if (next === route) return
    setVisible(false)
    window.setTimeout(() => {
      window.history.pushState({}, '', `#${next}`)
      setRoute(next)
      window.scrollTo(0, 0)
      setVisible(true)
    }, 220)
  }

  return <main className={`page-shell ${visible ? 'is-visible' : ''}`}>
    {route === '/' && <Home navigate={navigate} />}
    {route === '/essentiel' && <Essentiel navigate={navigate} />}
    {route === '/premium' && <Premium navigate={navigate} />}
    {route === '/comparison' && <Comparison navigate={navigate} />}
  </main>
}
