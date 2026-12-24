import type { IconType } from "react-icons";
import {
  FaDog,
  FaCat,
  FaFrog,
  FaHippo,
  FaOtter,
  FaFishFins,
  FaDragon,
  FaGhost,
  FaSpider,
  FaRocket,
} from "react-icons/fa6";

export interface Animal {
  name: string;
  mark: IconType;
  /** Colour of the tile once it is turned over. */
  tile: string;
}

/** Each one is on two tiles. */
export const ANIMALS: Animal[] = [
  { name: "Loyal Dog", mark: FaDog, tile: "#EA6A12" },
  { name: "Curious Cat", mark: FaCat, tile: "#7C4DE8" },
  { name: "Hop Frog", mark: FaFrog, tile: "#4E8A1F" },
  { name: "Mighty Hippo", mark: FaHippo, tile: "#2F7D6B" },
  { name: "Playful Otter", mark: FaOtter, tile: "#8A5A3C" },
  { name: "Neon Fish", mark: FaFishFins, tile: "#1E88E5" },
  { name: "Fire Dragon", mark: FaDragon, tile: "#D23B4E" },
  { name: "Pixel Ghost", mark: FaGhost, tile: "#C2417F" },
  { name: "Web Spider", mark: FaSpider, tile: "#3B4252" },
  { name: "Space Rocket", mark: FaRocket, tile: "#B98300" },
];

const DIGIT_4 = [1, 0, 1, 1, 1, 1, 0, 0, 1];
const DIGIT_0 = [1, 1, 1, 1, 0, 1, 1, 1, 1];

let next = 0;
/** The three digits, each three cells wide: the number of the tile in a cell, or null where it is empty. */
export const DIGITS = [DIGIT_4, DIGIT_0, DIGIT_4].map((digit) => digit.map((cell) => (cell ? next++ : null)));
