export type Routine = { work: number; rest: number; rounds: number };
export function interval({ work, rest, rounds }: Routine, elapsed: number) {
  if (
    ![work, rest, rounds].every(Number.isInteger) ||
    work < 1 ||
    work > 3600 ||
    rest < 0 ||
    rest > 3600 ||
    rounds < 1 ||
    rounds > 100 ||
    !Number.isFinite(elapsed) ||
    elapsed < 0
  )
    return null;
  const cycle = work + rest,
    total = cycle * rounds;
  const offset = elapsed % cycle;
  const done = elapsed >= total;
  const round = Math.min(rounds, 1 + Math.floor(elapsed / cycle));
  const phase: "work" | "rest" | "done" = done ? "done" : offset < work ? "work" : "rest";
  const remaining = done ? 0 : Math.ceil((phase === "work" ? work : cycle) - offset);
  return { phase, remaining, round, total, left: Math.max(0, Math.ceil(total - elapsed)) };
}
