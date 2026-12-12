"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const pill =
  "h-11 sm:h-12 rounded-full px-6 sm:px-7 text-sm sm:text-base font-medium tracking-wide cursor-pointer transition-colors focus-visible:ring-3 focus-visible:ring-white/50";

export const ActionBtn = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <Button
          nativeButton={false}
          render={<Link href="#contact" />}
          className={`${pill} bg-white text-neutral-950 shadow-lg shadow-black/25 hover:bg-white/90`}
        >
          Contact Me
        </Button>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <Button
          nativeButton={false}
          variant="ghost"
          render={
            <Link href="/resume" target="_blank" rel="noopener noreferrer" />
          }
          className={`${pill} gap-1.5 border border-white/30 bg-black/35 text-white shadow-lg shadow-black/20 backdrop-blur-md hover:bg-black/50 hover:text-white dark:hover:bg-black/50`}
        >
          View Resume
          <ArrowUpRight className="size-4" />
        </Button>
      </motion.div>
    </div>
  );
};
