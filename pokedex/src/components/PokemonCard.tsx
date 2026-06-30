import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../pages/FavoritesContext';

interface PokemonCardProps {
  id: number;
  name: string;
  image: string;
  type: string;
  pokemon: any;
}

function PokemonCard({ id, name, image, type, pokemon }: PokemonCardProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  
  // Requerimiento 1: Botón de favorito con useState
  const [isFav, setIsFav] = useState(isFavorite(id));

  const handleFavoriteClick = () => {
    setIsFav(!isFav);
    toggleFavorite(pokemon);
  };

  return (
    <div className="card text-center shadow-sm h-100">
      <img 
        src={image} 
        className="card-img-top mx-auto p-3" 
        alt={name} 
        style={{ width: '120px', height: '120px', objectFit: 'contain' }}
      />
      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <h5 className="card-title text-capitalize mb-1">{name}</h5>
          <p className="badge bg-secondary text-uppercase mb-3">{type}</p>
        </div>

        <div className="d-flex justify-content-around align-items-center mt-2">
          {/* Botón de favorito */}
          <button 
            className="btn p-0" 
            onClick={handleFavoriteClick}
            style={{ fontSize: '1.6rem', border: 'none', background: 'none' }}
          >
            {isFav ? '❤️' : '🤍'}
          </button>

          {/* Enlace al detalle */}
          <Link to={`/pokemon/${id}`} className="btn btn-sm btn-primary">
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PokemonCard;