import { ArrowLeftRight, Boxes, Flame, Package } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import {
  SiAnthropic,
  SiClerk,
  SiDrizzle,
  SiFastify,
  SiGooglecloud,
  SiHuggingface,
  SiNeon,
  SiNpm,
  SiOnnx,
  SiPino,
  SiUpstash,
} from "react-icons/si";
import type { AppMark } from "@/components/common/app-tile";
import { findToolIcon } from "./skills";

/** Case study tools that are a version or a part of a listed skill. */
const SKILL_FOR: Record<string, string> = {
  "Next.js 16": "Next.js",
  "React 19": "React",
  "Tailwind CSS 4": "Tailwind CSS",
  "Gemini Embeddings": "Gemini",
  "Gemini Live API": "Gemini",
  "Gemini (peer)": "Gemini",
  "OpenAI (peer)": "OpenAI",
  "OpenAI SDK": "OpenAI",
  "Deepgram STT": "Deepgram",
  "Deepgram Aura TTS": "Deepgram",
  "zod-to-json-schema": "Zod",
  "Qdrant Cloud": "Qdrant",
  "Prisma 7": "Prisma",
  "PostgreSQL 16": "PostgreSQL",
  "Docker Compose": "Docker",
  ioredis: "Redis",
};

const upstash: AppMark = { mark: SiUpstash, tile: "#0B1512", ink: "#00E9A3" };

const OTHER_TOOLS: Record<string, AppMark> = {
  "Recall.ai": { mark: "R", tile: "#4B5BD6" },
  "Drizzle ORM": { mark: SiDrizzle, tile: "#1B1F0E", ink: "#C5F74F" },
  "Neon Postgres": { mark: SiNeon, tile: "#0B0D0E", ink: "#34D59A" },
  Clerk: { mark: SiClerk, tile: "#6C47FF" },
  Upstash: upstash,
  "Upstash Redis": upstash,
  "Google Cloud TTS": { mark: SiGooglecloud, tile: "#4285F4" },
  "ONNX Runtime": { mark: SiOnnx, tile: "#5B5F66" },
  WebSockets: { mark: ArrowLeftRight, tile: "#2F6F8F" },
  tsup: { mark: Package, tile: "#8A5A12" },
  "Anthropic (peer)": { mark: SiAnthropic, tile: "#D97757" },
  "ESM + CJS builds": { mark: Boxes, tile: "#3B4252" },
  "Fastify 5": { mark: SiFastify, tile: "#0A0A0A" },
  "Voyage AI": { mark: "V", tile: "#0F3D4C" },
  Firecrawl: { mark: Flame, tile: "#F4511E" },
  "HF Transformers": { mark: SiHuggingface, tile: "#2B2412", ink: "#FFD21E" },
  "npm workspaces": { mark: SiNpm, tile: "#CB3837" },
  Octokit: { mark: FaGithub, tile: "#18181B" },
  pino: { mark: SiPino, tile: "#4B7A2B" },
};

/** The icon for a tool in a case study's stack. */
export const findStackIcon = (name: string): AppMark | undefined =>
  OTHER_TOOLS[name] ?? findToolIcon(SKILL_FOR[name] ?? name);
