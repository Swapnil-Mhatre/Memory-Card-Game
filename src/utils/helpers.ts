import axios from "axios";

export async function fetchPokemon(idx: number) {
  try {
    return (await axios.get(`https://pokeapi.co/api/v2/pokemon/${idx}`)).data;
  } catch (err) {
    if (err instanceof Error) {
      return err.message;
    }
    return String(err);
  }
}

export interface CardProp {
  id: string;
  name: string;
  image: string;
}

export function shuffle(arr: CardProp[]) {
  const copyArr = [...arr];
  for (let i = copyArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copyArr[i], copyArr[j]] = [copyArr[j], copyArr[i]];
  }
  return copyArr;
}

export function getRandomValue() {
  return Math.random() - 0.5;
}
