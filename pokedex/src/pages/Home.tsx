import { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";
import { getPokemons } from "../services/pokemonService";

function Home() {
    const [pokemons, setPokemons] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPokemon();
    }, []);

    const loadPokemon = async () => {
        const data = await getPokemons();
        setPokemons(data);
        setLoading(false);
    }

    if (loading) {
        return <h2 className="text-center mt-5">Cargando pokemons...</h2>
    }

    return (
        <div className="container mt-4">
            <h1>🎮 Pokédex</h1>

            <div className="row">
                {
                    pokemons.map(pokemon => (
                        <div className="col-md-3 mb-4" key={pokemon.id}>
                            <PokemonCard
                                id={pokemon.id}
                                name={pokemon.name}
                                image={pokemon.image}
                                type={pokemon.type}
                                pokemon={pokemon} // Le pasamos el objeto completo para guardarlo en favoritos
                            />
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Home;