import type { ReactNode } from "react";
import { BriefcaseBusiness, CodeXml, Mail, Settings, SquareTerminal, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./DockIcons.module.css";

interface IconProps {
  className?: string;
}

const IconTile = ({
  className,
  appearance,
  children,
}: IconProps & {
  appearance: string;
  children: ReactNode;
}) => (
  <span className={cn(styles.frame, className)} aria-hidden>
    <span className={cn(styles.tile, appearance)}>{children}</span>
  </span>
);

export const FinderIcon = ({ className }: IconProps) => (
  <IconTile className={className} appearance={styles.finder}>
    <svg viewBox="0 0 48 48" className={styles.finderFace} fill="none">
      <path d="M15 14v5m20-5v5M10 29c5 5 10 7 15 7 6 0 11-3 14-7" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M24 16l-3.5 9.5h5c0 2.3.5 4.5 1 6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </IconTile>
);

export const LaunchpadIcon = ({ className }: IconProps) => (
  <IconTile className={className} appearance={styles.launchpad}>
    <span className={styles.launchpadGrid}>
      {Array.from({ length: 9 }, (_, index) => <span key={index} />)}
    </span>
  </IconTile>
);

export const AboutIcon = ({ className }: IconProps) => (
  <IconTile className={className} appearance={styles.about}>
    <span className={styles.profileBadge}><UserRound strokeWidth={2.4} /></span>
  </IconTile>
);

export const ExperienceIcon = ({ className }: IconProps) => (
  <IconTile className={className} appearance={styles.experience}>
    <BriefcaseBusiness className={styles.glyph} strokeWidth={2.1} />
  </IconTile>
);

export const CodeIcon = ({ className }: IconProps) => (
  <IconTile className={className} appearance={styles.code}>
    <CodeXml className={styles.glyph} strokeWidth={2.35} />
  </IconTile>
);

export const MailIcon = ({ className }: IconProps) => (
  <IconTile className={className} appearance={styles.mail}>
    <Mail className={cn(styles.glyph, styles.envelope)} strokeWidth={1.95} />
  </IconTile>
);

export const TerminalIcon = ({ className }: IconProps) => (
  <IconTile className={className} appearance={styles.terminal}>
    <SquareTerminal className={styles.glyph} strokeWidth={1.8} />
  </IconTile>
);

export const SettingsIcon = ({ className }: IconProps) => (
  <IconTile className={className} appearance={styles.settings}>
    <span className={styles.gearRing}><Settings strokeWidth={1.85} /></span>
  </IconTile>
);

export const TrashIcon = ({ className }: IconProps) => (
  <span className={cn(styles.frame, className)} aria-hidden>
    <span className={styles.trash} />
  </span>
);
