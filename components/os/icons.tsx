import Image from "next/image";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import styles from "./DockIcons.module.css";

interface IconProps {
  className?: string;
}

const dockIcon = (src: string) => {
  const DockImage = ({ className }: IconProps) => (
    <Image
      src={src}
      alt=""
      width={64}
      height={64}
      unoptimized
      draggable={false}
      loading="eager"
      className={cn("aspect-square h-auto", className)}
    />
  );
  return DockImage;
};

// MacTahoe icon theme by Vince Liuice (GPL-3.0): see public/icons/mactahoe/README.md
export const FinderIcon = dockIcon("/icons/mactahoe/file-manager.svg");
export const AboutIcon = dockIcon("/icons/mactahoe/addressbook.svg");
export const CodeIcon = dockIcon("/icons/mactahoe/visual-studio-code.svg");
export const MailIcon = dockIcon("/icons/mactahoe/internet-mail.svg");
export const TerminalIcon = dockIcon("/icons/mactahoe/terminal.svg");
export const SettingsIcon = dockIcon("/icons/mactahoe/preferences-system.svg");
export const WorkFolderIcon = dockIcon("/icons/mactahoe/folder.svg");
export const TrashIcon = dockIcon("/icons/mactahoe/user-trash.svg");
export const LaunchpadIcon = dockIcon("/icons/launchpad.svg");

const CalendarTile = dockIcon("/icons/mactahoe/calendar.svg");

const subscribeToDay = (onChange: () => void) => {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
};
const getToday = () => new Date().toDateString();
const getServerToday = () => "";

/** Calendar page showing today's date, like the macOS Calendar icon. */
export const ExperienceIcon = ({ className }: IconProps) => {
  // "Wed Dec 23 2026"; empty while server-rendering, where the visitor's day is unknown.
  const [weekday, , day] = useSyncExternalStore(subscribeToDay, getToday, getServerToday).split(" ");

  return (
    <span className={cn("relative block", className)} aria-hidden>
      <CalendarTile className="w-full" />
      <svg viewBox="0 0 64 64" className={styles.calendarDate}>
        <text x="32" y="21.5" className={styles.weekday}>{weekday}</text>
        <text x="32" y="50" className={styles.day}>{day && Number(day)}</text>
      </svg>
    </span>
  );
};
