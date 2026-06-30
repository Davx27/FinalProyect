import { createContext, useState, useContext, ReactNode } from 'react';

// Definimos la estructura que tiene un Pokémon en tu app
interface Pokemon {
  id: number;
  name: string;
  [key: string]: any;
}

interface FavoritesContextType {
  favorites: Pokemon[];
  toggleFavorite: (pokemon: Pokemon) => void;
  isFavorite: (id: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Pokemon[]>([]);

  const toggleFavorite = (pokemon: Pokemon) => {
    setFavorites((prev) => {
      const exists = prev.find((fav) => fav.id === pokemon.id);
      if (exists) {
        return prev.filter((fav) => fav.id !== pokemon.id); // Si ya existe, lo quita
      } else {
        return [...prev, pokemon]; // Si no existe, lo agrega
      }
    });
  };

  const isFavorite = (id: number) => favorites.some((fav) => fav.id === id);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites debe usarse dentro de FavoritesProvider');
  return context;
};