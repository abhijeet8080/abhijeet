import { useState } from "react";

/** State with browser-style back and forward, for window toolbars. */
export const useHistoryState = <T,>(initial: T) => {
  const [{ entries, index }, setHistory] = useState({ entries: [initial], index: 0 });

  return {
    current: entries[index],
    push: (entry: T) =>
      setHistory((h) => ({
        entries: [...h.entries.slice(0, h.index + 1), entry],
        index: h.index + 1,
      })),
    back: index > 0 ? () => setHistory((h) => ({ ...h, index: Math.max(0, h.index - 1) })) : null,
    forward:
      index < entries.length - 1
        ? () => setHistory((h) => ({ ...h, index: Math.min(h.entries.length - 1, h.index + 1) }))
        : null,
  };
};
