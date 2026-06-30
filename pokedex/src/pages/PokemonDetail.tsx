import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function PokemonDetail() {
  const { id } = useParams<{ id: string }>();
  const [pokemon, setPokemon] = useState<any>(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => res.json())
      .then((data) => setPokemon(data));
  }, [id]);

  if (!pokemon) return <div className="container p-5 text-center">Cargando detalles del Pokémon...</div>;

  return (
    <div className="container p-5 text-center">
      <Link to="/" className="btn btn-outline-secondary mb-4">⬅️ Volver a la Pokédex</Link>
      <div className="card mx-auto p-4 shadow" style={{ maxWidth: '400px' }}>
        <h2 className="text-uppercase font-weight-bold">{pokemon.name}</h2>
        <img 
          src={pokemon.sprites?.other['official-artwork']?.front_default || pokemon.sprites?.front_default} 
          alt={pokemon.name} 
          className="img-fluid my-3"
          style={{ maxHeight: '200px', objectFit: 'contain' }}
        />
        <div className="text-start mt-3">
          <p><strong>ID:</strong> #{pokemon.id}</p>
          <p><strong>Altura:</strong> {pokemon.height / 10} m</p>
          <p><strong>Peso:</strong> {pokemon.weight / 10} kg</p>
          <p><strong>Habilidades:</strong> {pokemon.abilities.map((a: any) => a.ability.name).join(', ')}</p>
        </div>
      </div>
    </div>
  );
}