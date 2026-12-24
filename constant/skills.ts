import type { AppMark } from "@/components/common/app-tile";

import {
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaMicrosoft,
  FaNodeJs,
  FaReact,
} from "react-icons/fa6";

import {
  SiDeepgram,
  SiDeepseek,
  SiExpress,
  SiGithubactions,
  SiGooglegemini,
  SiHono,
  SiMongodb,
  SiNextdotjs,
  SiPrisma,
  SiQdrant,
  SiRedis,
  SiRedux,
  SiSupabase,
  SiTailwindcss,
  SiVercel,
  SiZod,
} from "react-icons/si";

import { BiLogoPostgresql } from "react-icons/bi";
import {
  TbBrandOpenai,
  TbBrandTwilio,
  TbLayoutList,
  TbVectorTriangle,
} from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";

export interface Skill extends AppMark {
  title: string;
}

interface SkillGroup {
  title: string;
  data: Skill[];
}

export const skillsData: SkillGroup[] = [
  {
    title: "Languages and frameworks",
    data: [
      { title: "TypeScript", mark: "TS", tile: "#3178C6" },
      { title: "JavaScript", mark: "JS", tile: "#F7DF1E", ink: "#111111" },
      { title: "Java", mark: FaJava, tile: "#E76F00" },
      { title: "Node.js", mark: FaNodeJs, tile: "#3C873A" },
      { title: "Express.js", mark: SiExpress, tile: "#1B1B1D" },
      { title: "Hono", mark: SiHono, tile: "#FF5B1F" },
      { title: "Next.js", mark: SiNextdotjs, tile: "#0A0A0A" },
      { title: "React", mark: FaReact, tile: "#20232A", ink: "#61DAFB" },
      { title: "Tailwind CSS", mark: SiTailwindcss, tile: "#0B1220", ink: "#38BDF8" },
    ],
  },
  {
    title: "AI, voice and LLMs",
    data: [
      { title: "OpenAI", mark: TbBrandOpenai, tile: "#0A0A0A" },
      { title: "Gemini", mark: SiGooglegemini, tile: "#4A7DF0" },
      { title: "DeepSeek", mark: SiDeepseek, tile: "#4D6BFE" },
      { title: "Deepgram", mark: SiDeepgram, tile: "#0B0B0C", ink: "#13EF93" },
      { title: "Twilio", mark: TbBrandTwilio, tile: "#F22F46" },
      { title: "Vercel AI SDK", mark: SiVercel, tile: "#0A0A0A" },
      { title: "RAG Pipelines", mark: TbVectorTriangle, tile: "#E8505B" },
      { title: "Zod", mark: SiZod, tile: "#2D5FB0" },
    ],
  },
  {
    title: "Databases and state",
    data: [
      { title: "PostgreSQL", mark: BiLogoPostgresql, tile: "#336791" },
      { title: "MongoDB", mark: SiMongodb, tile: "#0B3B2E", ink: "#4DB33D" },
      { title: "Redis", mark: SiRedis, tile: "#E5352B" },
      { title: "Qdrant", mark: SiQdrant, tile: "#DC244C" },
      { title: "Supabase", mark: SiSupabase, tile: "#1C1C1C", ink: "#3ECF8E" },
      { title: "Prisma", mark: SiPrisma, tile: "#1B2A3D" },
      { title: "BullMQ", mark: TbLayoutList, tile: "#D31B45" },
      { title: "Redux Toolkit", mark: SiRedux, tile: "#764ABC" },
    ],
  },
  {
    title: "Infrastructure and DevOps",
    data: [
      { title: "Docker", mark: FaDocker, tile: "#1D8FE8" },
      { title: "GitHub Actions", mark: SiGithubactions, tile: "#2088FF" },
      { title: "Azure", mark: VscAzure, tile: "#0A6CC4" },
      { title: "Git", mark: FaGitAlt, tile: "#F05032" },
      { title: "GitHub", mark: FaGithub, tile: "#18181B" },
    ],
  },
];

/** Used at work, but not listed as a skill. */
const otherTools: Skill[] = [
  { title: "Microsoft Graph API", mark: FaMicrosoft, tile: "#0F6CBD" },
];

const icons = new Map(
  [...skillsData.flatMap((group) => group.data), ...otherTools].map((skill) => [skill.title, skill])
);

/** The icon for a tool, if there is one. */
export const findToolIcon = (title: string): AppMark | undefined => icons.get(title);
