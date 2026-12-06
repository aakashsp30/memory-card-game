import { useEffect, useState } from "react";
import { CardGrid } from "./components/CardGrid";
import { ScoreCard } from "./components/ScoreCard";
import "./components/WinBanner.css"

function shuffle(arr) {
  const copyArr = [...arr];
  for (let i = copyArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [copyArr[i], copyArr[j]] = [copyArr[j], copyArr[i]];
  }
  return copyArr;
}

function App() {
  const [pkmnList, setPkmnList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    const fetchPkmn = async () => {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=1025&offset=0"
        );

        if (!response.ok) {
          throw new Error(`HTTP error ${response.status}`);
        }
        const data = await response.json();
        const shuffled = shuffle(data.results);
        const twelve = shuffled.slice(0, 12);
        const cards = twelve.map((t) => ({
          name: t.name,
          id: Number(t.url.split("/").at(-2)),
        }));
        if (!ignore) setPkmnList(cards);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    fetchPkmn();

    return () => {
      ignore = true;
    };
  }, []);

  const [clickedPkmn, setClickedPkmn] = useState([]);
  const [bestScore, setBestScore] = useState(0);

  const hasWon = clickedPkmn.length === pkmnList.length;

  const handleCardClick = (pkmnId) => {
    setPkmnList(shuffle(pkmnList));
    if (!clickedPkmn.includes(pkmnId)) {
      const newClicked = [...clickedPkmn, pkmnId];
      setClickedPkmn(newClicked);
      if (newClicked.length > bestScore) {
        setBestScore(newClicked.length);
      }
    } else {
      setClickedPkmn([]);
    }
  };

  const handlePlayAgain = () => {
    setPkmnList(shuffle(pkmnList));
    setClickedPkmn([]);
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <div className="app">
      <ScoreCard score={clickedPkmn.length} bestScore={bestScore} />
      {hasWon && (
        <div className="win-banner">
          <p>You Won!</p>
          <button className="play-again" onClick={handlePlayAgain}>
            Play again
          </button>
        </div>
      )}
      <CardGrid pList={pkmnList} onCardClick={handleCardClick} />
    </div>
  );
}

export default App;
