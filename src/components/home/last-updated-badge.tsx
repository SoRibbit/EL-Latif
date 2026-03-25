"use client";

import { useState, useEffect } from "react";
import { format, register } from "timeago.js";
import ar from "timeago.js/lib/lang/ar";
import { cn } from "@/lib/utils";

register("ar", ar);

interface LastUpdatedBadgeProps {
  date?: string | null;
  className?: string;
  size?: "sm" | "md";
}

export default function LastUpdatedBadge({ date, className, size = "md" }: LastUpdatedBadgeProps) {
  const [lastUpdated, setLastUpdated] = useState<string | null>(date ?? null);
  const [timeAgo, setTimeAgo] = useState("");

  // Fetch from API if no date prop provided
  useEffect(() => {
    if (date !== undefined) return;
    fetch("/api/rates")
      .then((r) => r.json())
      .then((data) => setLastUpdated(data.lastUpdated ?? null))
      .catch(() => {});
  }, [date]);

  // Update date prop when it changes
  useEffect(() => {
    if (date !== undefined) setLastUpdated(date);
  }, [date]);

  useEffect(() => {
    if (!lastUpdated) return;

    const update = () => setTimeAgo(format(lastUpdated, "ar"));
    update();

    const interval = setInterval(update, 30_000);
    return () => clearInterval(interval);
  }, [lastUpdated]);

  if (!lastUpdated || !timeAgo)
    return (
      <div
        className={cn(
          "inline-flex items-center gap-2 bg-[#f0fdf4] border border-[#bbf7d0] rounded-full animate-pulse",
          size === "sm" ? "px-3 py-1.5" : "px-4 py-2",
          className
        )}
      >
        <span className="h-3 w-24 rounded-full bg-[#bbf7d0]" />
        <span className="size-2 rounded-full bg-[#bbf7d0]" />
      </div>
    );

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 bg-[#f0fdf4] border border-[#bbf7d0] rounded-full",
        size === "sm" ? "px-3 py-1.5" : "px-4 py-2",
        className
      )}
    >
      <span className="text-[#16a34a] text-xs font-bold">محدث {timeAgo}</span>
      <span className="size-2 rounded-full bg-[#22c55e] animate-pulse" />
    </div>
  );
}
