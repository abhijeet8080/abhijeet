import { useCallback, useEffect, useRef, useState } from "react";
import { ANIMALS, type Animal } from "./constants";

const FULL_DECK = [...ANIMALS, ...ANIMALS];

const shuffle = (cards: Animal[]) => {
  const deck = [...cards];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
};

/** The rules of the game: turn over two tiles at a time, and a pair stays up. */
export const useMemoryGame = () => {
  // Shuffled on the first flip, so the server and the browser start from the same page.
  const [deck, setDeck] = useState(FULL_DECK);
  const [started, setStarted] = useState(false);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);

  const won = found.length === ANIMALS.length;

  useEffect(() => () => clearTimeout(settle.current), []);

  useEffect(() => {
    if (!started || won) return;
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [started, won]);

  const flip = (tile: number) => {
    if (flipped.length === 2 || flipped.includes(tile) || (started && found.includes(deck[tile].name))) return;

    const dealt = started ? deck : shuffle(FULL_DECK);
    if (!started) {
      setDeck(dealt);
      setStarted(true);
    }
    if (flipped.length === 0) return setFlipped([tile]);

    setFlipped([flipped[0], tile]);
    setMoves(moves + 1);
    const { name } = dealt[tile];
    const isPair = dealt[flipped[0]].name === name;
    settle.current = setTimeout(
      () => {
        if (isPair) setFound((names) => [...names, name]);
        setFlipped([]);
      },
      isPair ? 350 : 800
    );
  };

  const reset = useCallback(() => {
    // Or a pair turned over just before would count in the new game.
    clearTimeout(settle.current);
    setStarted(false);
    setFlipped([]);
    setFound([]);
    setMoves(0);
    setSeconds(0);
  }, []);

  return { deck, flipped, found, moves, seconds, won, flip, reset };
};
