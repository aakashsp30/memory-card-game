import "./ScoreCard.css";

export function ScoreCard({ score, bestScore }) {
  return (
    <div className="score-card">
      <p>Score: {score}</p>
      <p>Best Score: {bestScore}</p>
    </div>
  );
}
