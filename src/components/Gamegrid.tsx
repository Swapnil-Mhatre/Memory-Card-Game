import { shuffle, type CardProp } from "../utils/helpers";
import CardLayout from "./CardLayout";
import { useState, type Dispatch, type SetStateAction } from "react";

interface GamegridProps {
  pokemonsData: CardProp[];
  score: number;
  highScore: number;
  isClicked: Set<string>;
  setScore: Dispatch<SetStateAction<number>>;
  setHighScore: Dispatch<SetStateAction<number>>;
  setIsClicked: Dispatch<SetStateAction<Set<string>>>;
  setPokemonData: Dispatch<SetStateAction<CardProp[]>>;
  resetGame: () => void;
}

function Gamegrid({
  pokemonsData,
  isClicked,
  score,
  highScore,
  setScore,
  setHighScore,
  setPokemonData,
  setIsClicked,
  resetGame,
}: GamegridProps) {
  const [gameStatus, setGameStatus] = useState(
    "The Game is on 12 / 12 cards remaining",
  );
  const [flag, setFlag] = useState(false);

  function handleClick(id: string) {
    if (isClicked.has(id)) {
      setIsClicked(new Set());
      setScore(0);
      setFlag(true);
      setGameStatus("Oops! You clicked same card, Try Again!");
    } else {
      const newSet = new Set(isClicked);
      newSet.add(id);
      setIsClicked(newSet);

      const newScore = score + 1;
      setScore(newScore);
      if (newScore > highScore) {
        setHighScore(newScore);
      }

      if (newSet.size === pokemonsData.length) {
        setFlag(true);
        setGameStatus(
          "Bingo! All Card successfully Clicked, Wanna Play Again? click on any card",
        );
      } else {
        setGameStatus(
          `The Game is on ${pokemonsData.length - newScore} / ${pokemonsData.length} cards remaining`,
        );
      }
    }
    setPokemonData(shuffle(pokemonsData));
  }

  return (
    <div className="gameBoard">
      <div className="board-header">
        <p className="message">{gameStatus}</p>
        {flag && (
          <button
            onClick={() => {
              setFlag(false);
              resetGame();
            }}
            className="btn reset"
          >
            Play Again
          </button>
        )}
      </div>
      <div className="board-grid">
        {pokemonsData.map((pokemon) => (
          <CardLayout
            flag={flag}
            key={pokemon.id}
            id={pokemon.id}
            name={pokemon.name}
            image={pokemon.image}
            fnc={handleClick}
          />
        ))}
      </div>
    </div>
  );
}

export default Gamegrid;
