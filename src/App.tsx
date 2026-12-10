import { useEffect, useMemo, useState } from "react";
import {
  fetchPokemon,
  getRandomValue,
  type CardProp,
} from "./utils/helpers.ts";
import Header from "./components/Header.tsx";
import Gamegrid from "./components/Gamegrid.tsx";

function App() {
  const [resetCount, setResetCount] = useState(0);
  const pokemonsDataIdx: number[] = useMemo(
    () =>
      Array.from({ length: 151 }, (_, i) => i + 1)
        .sort(() => getRandomValue())
        .slice(0, 12),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [resetCount],
  );

  const [pokemonsData, setPokemonsData] = useState<CardProp[]>([]);
  const [isClicked, setIsClicked] = useState<Set<string>>(new Set());
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function addPokemons() {
      try {
        const results = await Promise.all(
          pokemonsDataIdx.map((PokeIdx) => fetchPokemon(PokeIdx)),
        );

        const processedData = results.map((data) => ({
          id: data.id,
          name: data.name,
          image: data.sprites.other["official-artwork"].front_default,
        }));

        if (!ignore) {
          setPokemonsData(processedData);
        }
      } catch (err) {
        console.error("Failed to fetch Pokemon:", err);
      }
    }

    addPokemons();

    return () => {
      ignore = true;
    };
  }, [pokemonsDataIdx]);

  function resetGame() {
    setResetCount((prev) => prev + 1);
    setScore(0);
    setIsClicked(new Set());
  }

  return (
    <main className="main-layout">
      <Header score={score} highScore={highScore} />
      <Gamegrid
        pokemonsData={pokemonsData}
        isClicked={isClicked}
        score={score}
        highScore={highScore}
        setScore={setScore}
        setHighScore={setHighScore}
        setPokemonData={setPokemonsData}
        setIsClicked={setIsClicked}
        resetGame={resetGame}
      />
    </main>
  );
}

export default App;
