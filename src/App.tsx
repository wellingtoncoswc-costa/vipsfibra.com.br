import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import NotFound from './pages/NotFound'
import { routes } from './routes'
import { useLegacyHashRedirect } from './hooks/useLegacyHashRedirect'

const NOT_FOUND_TITLE = "Página não encontrada — Vip's Fibra"

function useRouteTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    const route = routes.find((r) => r.path === normalized)
    document.title = route ? route.title : NOT_FOUND_TITLE
  }, [pathname])
}

export default function App() {
  useLegacyHashRedirect()
  useRouteTitle()

  return (
    <>
      <Header />
      <main>
        <Routes>
          {routes.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
