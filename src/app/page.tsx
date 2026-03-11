"use client";

import { useState, useEffect } from "react";

type AyahApi = {
  number: number;
  numberInSurah: number;
  text: string;
  surah: {
    number: number;
    name: string;
    englishName: string;
  };
  edition: {
    identifier: string;
    language: string;
    name: string;
  };
};

type AyahState = {
  globalNumber: number;
  arabic: string;
  french: string;
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  ayahInSurah: number;
};

export default function Home() {
  const [ayah, setAyah] = useState<AyahState | null>(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    fetchRandomAyah();
    const saved = localStorage.getItem("favorites");
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const fetchRandomAyah = async () => {
    setLoading(true);
    try {
      const randomNumber = Math.floor(Math.random() * 6236) + 1; // 1..6236[web:32]

      const res = await fetch(
        `https://api.alquran.cloud/v1/ayah/${randomNumber}/editions/quran-uthmani,fr.hamidullah`,
      );
      const json = await res.json();

      if (json.code !== 200) {
        console.error("Erreur API:", json);
        setLoading(false);
        return;
      }

      const [arEdition, frEdition]: [AyahApi, AyahApi] = json.data;

      setAyah({
        globalNumber: frEdition.number,
        arabic: arEdition.text,
        french: frEdition.text,
        surahNumber: frEdition.surah.number,
        surahNameAr: frEdition.surah.name,
        surahNameEn: frEdition.surah.englishName,
        ayahInSurah: frEdition.numberInSurah,
      });
    } catch (e) {
      console.error("Erreur fetchRandomAyah:", e);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (globalNumber: number) => {
    const newFavorites = favorites.includes(globalNumber)
      ? favorites.filter((id) => id !== globalNumber)
      : [...favorites, globalNumber];

    setFavorites(newFavorites);
    localStorage.setItem("favorites", JSON.stringify(newFavorites));
  };

  if (loading && !ayah) {
    return <div className="loading">Chargement du verset...</div>;
  }

  return (
    <main className="container">
      <header>
        <h1>🌿 Daily Ayah</h1>
        <p>Verset aléatoire du Coran (arabe + français)</p>
      </header>

      {ayah && (
        <div className="card-ayah">
          <div className="ayah-header">
            <span>
              Sourate {ayah.surahNameEn} ({ayah.surahNumber}:{ayah.ayahInSurah})
            </span>
            <button
              onClick={() => toggleFavorite(ayah.globalNumber)}
              className={
                "fav-btn " + (favorites.includes(ayah.globalNumber) ? "fav-btn-active" : "")
              }
              aria-label="Ajouter aux favoris"
            >
              ♥
            </button>
          </div>

          <div className="ayah-arabe" dir="rtl">
            {ayah.arabic}
          </div>

          <div className="ayah-fr">{ayah.french}</div>

          <div className="actions">
            <button onClick={fetchRandomAyah} disabled={loading}>
              {loading ? "Chargement..." : "Autre verset"}
            </button>
            <button onClick={() => (window.location.href = "/favorites")}>
              Mes favoris ({favorites.length})
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .container {
          max-width: 420px;
          margin: 0 auto;
          padding: 2rem 1rem;
        }

        header {
          text-align: center;
          margin-bottom: 2rem;
        }

        h1 {
          font-size: 2rem;
          background: linear-gradient(135deg, var(--vert-menthe), var(--bleu-teal));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .card-ayah {
          background: white;
          border-radius: 24px;
          padding: 2rem;
          box-shadow: var(--ombre);
        }

        .ayah-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          font-weight: 600;
          color: var(--vert-profond);
          gap: 0.75rem;
        }

        .fav-btn {
          width: 32px;
          height: 32px;
          border-radius: 999px;
          border: none;
          background: rgba(148, 163, 184, 0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          line-height: 1;
          padding: 0;
          cursor: pointer;
          color: #64748b;
          transition:
            background 0.2s,
            color 0.2s,
            transform 0.1s;
        }

        .fav-btn:hover {
          transform: translateY(-1px);
          background: rgba(148, 163, 184, 0.28);
        }

        .fav-btn-active {
          background: rgba(236, 72, 153, 0.16);
          color: #ec4899;
        }

        .ayah-arabe {
          font-size: 1.4rem;
          line-height: 2;
          font-family: "Scheherazade New", serif;
          text-align: right;
          margin-bottom: 1rem;
          color: var(--vert-profond);
        }

        .ayah-fr {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #4a5568;
          font-style: italic;
        }

        .actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }

        button {
          flex: 1;
          padding: 0.75rem 1rem;
          border: none;
          border-radius: 12px;
          background: var(--vert-menthe);
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        button:hover:enabled {
          background: var(--vert-profond);
          transform: translateY(-1px);
        }

        button:disabled {
          opacity: 0.6;
          cursor: default;
        }

        .loading {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100vh;
          font-size: 1.2rem;
        }
      `}</style>
    </main>
  );
}
