import { Navigate, Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Sobre from './pages/Sobre.jsx'
import Projetos from './pages/Projetos.jsx'
import Experiencias from './pages/Experiencias.jsx'
import Contato from './pages/Contato.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="main">
        <Routes>
          <Route path="/" element={<Navigate to="/sobre" replace />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/experiencias" element={<Experiencias />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<Navigate to="/sobre" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
