import Cadastro from './pages/Cadastro'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Detalhes from './pages/Detalhes'
import Carrinho from './pages/Carrinho'
import NaoEncontrado from './pages/NaoEncontrado'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/produto/:id" element={<Detalhes />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="*" element={<NaoEncontrado />} />
      </Route>
    </Routes>
  )
}