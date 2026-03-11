"use client";
import { useState, useEffect } from "react";

export default function Favorites() {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  return (
    <main className="container">
      <h1>Mes favoris ({favorites.length})</h1>
      {favorites.length === 0 ? (
        <p>Aucun favori pour l’instant.</p>
      ) : (
        <ul>
          {favorites.map((id) => (
            <li key={id}>Verset #{id}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
