import './Card.css'

export function Card({ pkmn, onCardClick }) {
  const handleClick = () => {
    onCardClick(pkmn.id);
  };

  return (
    <button className='pkmn-card' onClick={handleClick}>
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pkmn.id}.png`}
        alt=""
      />
      <span>{pkmn.name}</span>
    </button>
  );
}
