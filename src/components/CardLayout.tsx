import type { CardProp } from "../utils/helpers";

function CardLayout({
  id,
  name,
  image,
  fnc,
  flag,
}: CardProp & { fnc: (id: string) => void; flag: boolean }) {
  return (
    <button
      disabled={flag}
      className="pokemon-card"
      id={id}
      onClick={() => fnc(id)}
    >
      <div className="imageBox">
        <div className="circle"></div>
        <img src={image} alt={`${name} Pokemon Image`} />
      </div>
      <h3>{name}</h3>
    </button>
  );
}

export default CardLayout;
