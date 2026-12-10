import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import NotFound from './pages/NotFound'
import { routes } from './routes'
import { useLegacyHashRedirect } from './hooks/useLegacyHashRedirect'

export default function App() {
  useLegacyHashRedirect()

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
