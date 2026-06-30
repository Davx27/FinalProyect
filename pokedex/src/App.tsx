import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import PokemonDetail from './pages/PokemonDetail'
import Navbar from './components/Navbar'
import { FavoritesProvider } from './pages/FavoritesContext' // Apunta exacto a tu carpeta pages
import './App.css'

function App() {
  return (
    <FavoritesProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokemon/:id" element={<PokemonDetail />} />
        </Routes>
      </Router>
    </FavoritesProvider>
  )
}

export default App