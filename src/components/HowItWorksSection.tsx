import { ExternalLink, Search, UserRound } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: UserRound,
    title: 'Open an Instagram account.',
    description:
      'Visit any creator, brand, or public profile on Instagram in Google Chrome.',
    visual: (
      <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-3">
        <div className="flex items-center gap-2 rounded-md bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          instagram.com/<span className="text-fuchsia-300">kinetics.studio</span>
        </div>
      </div>
    ),
  },
  {
    step: '02',
    icon: Search,
    title: 'Select Reels, Posts, or Reposts and enter your search keyword.',
    description:
      'Pick the content type you want to explore and search by keyword, caption text, or #hashtag.',
    visual: (
      <div className="mt-5 space-y-2 rounded-xl border border-fuchsia-500/25 bg-[#0a0a0e] p-3">
        <div className="flex items-center gap-1 font-mono text-[10px] text-zinc-400">
          <span className="rounded bg-white/[0.05] px-1.5 py-0.5">All</span>
          <span className="rounded bg-fuchsia-500/20 px-1.5 py-0.5 text-fuchsia-200">Reels</span>
          <span className="rounded bg-white/[0.05] px-1.5 py-0.5">Posts</span>
          <span className="rounded bg-white/[0.05] px-1.5 py-0.5">Reposts</span>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-fuchsia-500/30 bg-fuchsia-500/[0.08] px-2.5 py-1.5 text-xs text-white">
          <Search className="h-3.5 w-3.5 text-fuchsia-400" />
          <span className="font-mono text-[11px]">lighting #studiosetup</span>
          <span className="ml-auto h-3.5 w-[2px] animate-pulse bg-fuchsia-400" />
        </div>
      </div>
    ),
  },
  {
    step: '03',
    icon: ExternalLink,
    title: "Browse matching content and find what you're looking for.",
    description:
      'Review thumbnail previews with highlighted captions and hashtags, then jump straight to the matching post.',
    visual: (
      <div className="mt-5 rounded-xl border border-emerald-500/25 bg-[#0a0a0e] p-3">
        <div className="flex items-center justify-between text-xs">
          <div className="min-w-0 pr-2">
            <div className="truncate font-medium text-white">3-Point Softbox Lighting Setup</div>
            <div className="truncate font-mono text-[10px] text-emerald-300">
              Matched caption &amp; #studiosetup
            </div>
          </div>
          <span className="shrink-0 rounded-md bg-emerald-500/20 px-2 py-1 font-mono text-[10px] text-emerald-200">
            Open →
          </span>
        </div>
      </div>
    ),
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-fuchsia-400">
            How It Works
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From profile to exact post in three steps
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Designed to keep discovery simple—open an account, choose a content tab, and search by keyword.
          </p>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Desktop connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-12 right-12 top-11 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block"
          />

          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111116] p-6 transition-colors hover:border-white/15 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-sm font-semibold text-zinc-500">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.description}</p>
                </div>

                {item.visual}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
