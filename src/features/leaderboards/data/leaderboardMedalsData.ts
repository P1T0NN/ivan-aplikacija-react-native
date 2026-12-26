// Gold, silver and bronze by rank. The same in dark mode, so text on them is always black. No medal after third place.
export const LEADERBOARD_MEDALS: Record<number, { backgroundClass: string; borderClass: string } | undefined> = {
    1: { backgroundClass: "bg-amber-400", borderClass: "border-amber-400" },
    2: { backgroundClass: "bg-zinc-300", borderClass: "border-zinc-300" },
    3: { backgroundClass: "bg-orange-400", borderClass: "border-orange-400" },
};
