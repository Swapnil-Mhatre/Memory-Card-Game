interface HeaderProps {
  score: number;
  highScore: number;
}

function Header({ score, highScore }: HeaderProps) {
  return (
    <header className="game-header">
      <div className="content">
        <h2 className="title">Poké Catch</h2>
        <ul className="rule-set">
          <li>Click each Pokémon card once to earn points</li>
          <li>Clicking same card twice resets your points</li>
        </ul>
      </div>
      <div className="score-board">
        <p className="high-score">
          High Score: <span>{highScore}</span>
        </p>
        <p className="score">
          Score: <span>{score}</span>
        </p>
      </div>
    </header>
  );
}

export default Header;
