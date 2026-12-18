import { MulearnLogo } from "@/components/Logo";

export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-[95] flex flex-col items-center justify-center gap-5 bg-[var(--bg)]"
      aria-label="Loading page"
    >
      <MulearnLogo className="h-10 w-auto sm:h-12 animate-pulse" variant="auto" />
      <div className="h-[3px] w-36 overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-[var(--brand)]" />
      </div>
    </div>
  );
}
