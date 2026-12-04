import { ArrowUpRight, Search } from 'lucide-react';

interface NavbarProps {
  onEarlyAccessClick: () => void;
}

export function Navbar({ onEarlyAccessClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="group flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-rose-500 to-amber-500 p-[1px] shadow-lg shadow-fuchsia-500/20">
            <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#0c0c10]">
              <Search className="h-4 w-4 text-fuchsia-400 transition-transform duration-300 group-hover:scale-110" />
            </span>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Insta<span className="bg-gradient-to-r from-fuchsia-400 to-amber-300 bg-clip-text text-transparent">Search</span>
          </span>
          <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400 sm:inline-block">
            Beta
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-400 md:flex">
          <a href="#problem" className="transition-colors hover:text-white">
            Problem &amp; Solution
          </a>
          <a href="#features" className="transition-colors hover:text-white">
            Features
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-white">
            How It Works
          </a>
        </nav>

        <button
          type="button"
          onClick={onEarlyAccessClick}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 shadow-sm transition-all duration-200 hover:bg-zinc-200 active:scale-[0.98] sm:text-sm"
        >
          Get Early Access
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </header>
  );
}
