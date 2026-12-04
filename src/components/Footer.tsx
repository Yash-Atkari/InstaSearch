import { Search } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2 text-zinc-300">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-fuchsia-500 to-amber-500 text-white">
            <Search className="h-3.5 w-3.5" />
          </span>
          <span className="font-display font-semibold text-white">InstaSearch</span>
          <span className="text-zinc-600">•</span>
          <span>Chrome Extension for Instagram Content Search (Reels, Posts &amp; Reposts)</span>
        </div>

        <p className="text-center sm:text-right">
          Not affiliated with Instagram or Meta. © {new Date().getFullYear()} InstaSearch.
        </p>
      </div>
    </footer>
  );
}
