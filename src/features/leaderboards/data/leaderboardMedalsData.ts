// Gold, silver and bronze by rank. Darker in dark mode, so text on them is text-foreground. No medal after third place.
export const LEADERBOARD_MEDALS: Record<number, { backgroundClass: string; borderClass: string } | undefined> = {
    1: { backgroundClass: "bg-rank-1", borderClass: "border-rank-1" },
    2: { backgroundClass: "bg-rank-2", borderClass: "border-rank-2" },
    3: { backgroundClass: "bg-rank-3", borderClass: "border-rank-3" },
};
