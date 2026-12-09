import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import NaoEncontrado from './pages/NaoEncontrado'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NaoEncontrado />} />
      </Route>
    </Routes>
  )
}