import { Link } from 'react-router-dom';
import { useFavorites } from '../pages/FavoritesContext';

function Navbar() {
    const { favorites } = useFavorites();
    const lastFavorite = favorites[favorites.length - 1]; // Obtiene el último elemento agregado

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    🎮 PokéDex
                </Link>

                <button 
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#menu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="menu">
                    {/* Información del Pokémon Favorito en el NavBar */}
                    {lastFavorite && (
                        <span className="navbar-text ms-3 text-warning font-weight-bold" style={{ fontSize: '0.95rem' }}>
                            ⭐ Último favorito: <span className="text-uppercase text-white">{lastFavorite.name}</span>
                        </span>
                    )}

                    <ul className="navbar-nav ms-auto align-items-center">
                        <li className="nav-item">
                            <Link className="nav-link active" to="/">
                                Inicio
                            </Link>
                        </li>

                        <li className="nav-item">
                            <div className="nav-link position-relative style={{ cursor: 'default' }}">
                                ❤️ Favoritos 
                                <span className="badge bg-danger ms-2 rounded-pill">
                                    {favorites.length}
                                </span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;