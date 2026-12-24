"use client";

import { serif } from "@/app/fonts";
import { useCodingStats } from "@/hooks/useCodingStats";
import { cn } from "@/lib/utils";
import { Widget } from "@/components/common/widget";

export const GithubWidget = ({ className }: { className?: string }) => {
  const { github, loading } = useCodingStats();
  // Contributions need a token on the server; without one GitHub only gives commits.
  const contributions = github?.totalContributions ?? null;
  const count = contributions ?? github?.commits ?? null;
  const unit = contributions !== null ? "contributions" : "commits";

  return (
    <Widget className={className}>
      <p className="text-sm font-semibold">GitHub</p>
      <div className="mt-auto" aria-busy={loading}>
        <p className={cn(serif.className, "[text-shadow:var(--wall-shadow)] min-h-[1em] text-5xl leading-none tracking-tight tabular-nums sm:text-6xl")}>
          {count?.toLocaleString("en-US") ?? (loading ? "" : "—")}
        </p>
        <p className="mt-2 min-h-5 text-sm">
          {github && count !== null && `${unit} across ${github.repos} repos`}
          {!loading && count === null && "Stats are unavailable right now"}
        </p>
      </div>
    </Widget>
  );
};
