import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Film,
  Images,
  MousePointerClick,
  Repeat2,
  Search,
} from 'lucide-react';

export function ProblemSolutionSection() {
  return (
    <section id="problem" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-fuchsia-400">
            Why We&apos;re Building InstaSearch
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Finding an older post shouldn&apos;t require scrolling an entire profile
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Instagram doesn&apos;t give you a built-in way to search inside a specific account&apos;s feed.
            Whether you&apos;re looking for a Reel, a carousel Post, or a Repost, valuable content gets buried fast.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Problem Card */}
          <div className="relative overflow-hidden rounded-2xl border border-rose-500/20 bg-gradient-to-b from-rose-500/[0.06] to-[#111115] p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-300">
                <AlertCircle className="h-3.5 w-3.5" />
                The Problem Today
              </span>
              <span className="font-mono text-xs text-zinc-500">Manual browsing</span>
            </div>

            <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
              The Endless Scroll Trap
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              You remember a creator shared a breakdown, photo carousel, or repost with{' '}
              <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs text-zinc-300">
                #typography
              </code>{' '}
              in the caption—but Instagram only shows an unsearchable grid of thumbnails across separate tabs.
            </p>

            {/* Visual Mockup: Unlabeled Thumbnail Wall */}
            <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#0a0a0e] p-4">
              <div className="mb-3 flex items-center justify-between text-[11px] text-zinc-500">
                <span>@creator_archive • Reels / Posts / Reposts</span>
                <span className="inline-flex items-center gap-1 text-rose-400">
                  <Clock className="h-3 w-3" /> Still scrolling...
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="relative flex aspect-square flex-col justify-end rounded-md border border-white/[0.05] bg-zinc-900/80 p-1.5 opacity-75"
                  >
                    <div className="h-1.5 w-3/4 rounded bg-zinc-800" />
                    <div className="mt-1 h-1.5 w-1/2 rounded bg-zinc-800/70" />
                  </div>
                ))}
              </div>
              <p className="mt-3 text-center font-mono text-[11px] text-zinc-500">
                No keyword filter • No caption search • Hard to revisit older content
              </p>
            </div>
          </div>

          {/* Solution Card */}
          <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-b from-emerald-500/[0.07] via-[#111115] to-[#111115] p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Planned Solution
              </span>
              <span className="font-mono text-xs text-emerald-300/80">Account-scoped search</span>
            </div>

            <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
              Search Reels, Posts &amp; Reposts in One Place
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              InstaSearch is designed to add a focused search overlay right inside Instagram—helping you filter an
              account&apos;s Reels, Posts, and Reposts by keyword, caption text, or hashtag.
            </p>

            {/* Visual Mockup: Multi-Type Matched Results */}
            <div className="mt-6 rounded-xl border border-emerald-500/20 bg-[#0a0a0e] p-4">
              <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-[#14141a] px-3 py-2 text-xs text-white">
                <Search className="h-3.5 w-3.5 text-fuchsia-400" />
                <span className="font-mono">typography #aftereffects</span>
                <div className="ml-auto flex items-center gap-1 font-mono text-[10px] text-zinc-400">
                  <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-zinc-200">All</span>
                  <span className="px-1">Reels</span>
                  <span className="px-1">Posts</span>
                  <span className="px-1">Reposts</span>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between rounded-lg border border-fuchsia-500/30 bg-fuchsia-500/[0.07] p-2.5">
                  <div className="min-w-0 pr-3">
                    <div className="flex items-center gap-1.5 truncate text-xs font-semibold text-white">
                      <Film className="h-3 w-3 shrink-0 text-fuchsia-400" />
                      <span>
                        Kinetic <mark className="rounded bg-fuchsia-500/30 px-0.5 text-fuchsia-200">Typography</mark> Speed Curves
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-zinc-400">
                      Reel caption: &ldquo;Clean text animators in <span className="text-fuchsia-300">#aftereffects</span>...&rdquo;
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white px-2 py-1 text-[10px] font-semibold text-zinc-950">
                    Open <MousePointerClick className="h-2.5 w-2.5" />
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
                  <div className="min-w-0 pr-3">
                    <div className="flex items-center gap-1.5 truncate text-xs font-semibold text-zinc-200">
                      <Images className="h-3 w-3 shrink-0 text-amber-300" />
                      <span>
                        Carousel: Swiss <mark className="rounded bg-fuchsia-500/30 px-0.5 text-fuchsia-200">Typography</mark> Grid
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 truncate text-[11px] text-zinc-500">
                      <span>Post • Caption &amp; #aftereffects notes</span>
                      <span className="inline-flex items-center gap-0.5 text-indigo-300">
                        <Repeat2 className="h-2.5 w-2.5" /> + Reposts
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
