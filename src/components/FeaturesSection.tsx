import { Clock, Film, Images, Repeat2, Search, UserCheck } from 'lucide-react';

const FEATURES = [
  {
    icon: Film,
    badge: 'Videos',
    title: 'Search Reels',
    description:
      'Quickly find specific videos from an account without endlessly scrolling through vertical video thumbnails.',
    accent: 'from-fuchsia-500/20 to-rose-500/5 border-fuchsia-500/20',
    iconColor: 'text-fuchsia-400',
    preview: (
      <div className="mt-5 flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0a0a0e] p-3 font-mono text-[11px]">
        <span className="text-zinc-300">Tab: Reels</span>
        <span className="rounded bg-fuchsia-500/15 px-2 py-0.5 text-fuchsia-300">Video match</span>
      </div>
    ),
  },
  {
    icon: Images,
    badge: 'Photos & Carousels',
    title: 'Search Posts',
    description:
      'Discover older photos and carousel posts buried deep in a creator’s profile grid.',
    accent: 'from-amber-500/20 to-orange-500/5 border-amber-500/20',
    iconColor: 'text-amber-300',
    preview: (
      <div className="mt-5 flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0a0a0e] p-3 font-mono text-[11px]">
        <span className="text-zinc-300">Tab: Posts</span>
        <span className="rounded bg-amber-500/15 px-2 py-0.5 text-amber-200">Carousel &amp; photo</span>
      </div>
    ),
  },
  {
    icon: Repeat2,
    badge: 'Shared Feed',
    title: 'Search Reposts',
    description:
      'Find reposted content shared by an account so helpful references don’t get lost in the stream.',
    accent: 'from-indigo-500/20 to-violet-500/5 border-indigo-500/20',
    iconColor: 'text-indigo-300',
    preview: (
      <div className="mt-5 flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0a0a0e] p-3 font-mono text-[11px]">
        <span className="text-zinc-300">Tab: Reposts</span>
        <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-indigo-300">Reposted items</span>
      </div>
    ),
  },
  {
    icon: Search,
    badge: 'Captions & Tags',
    title: 'Smart Keyword Search',
    description:
      'Search using captions and hashtags to locate posts by topic, tool, recipe, or phrase.',
    accent: 'from-rose-500/20 to-pink-500/5 border-rose-500/20',
    iconColor: 'text-rose-300',
    preview: (
      <div className="mt-5 flex flex-wrap gap-1.5 rounded-lg border border-white/[0.07] bg-[#0a0a0e] p-3 font-mono text-[11px]">
        <span className="rounded bg-fuchsia-500/20 px-2 py-0.5 text-fuchsia-200 ring-1 ring-fuchsia-500/30">
          #aftereffects
        </span>
        <span className="rounded bg-white/[0.05] px-2 py-0.5 text-zinc-400">caption keyword</span>
      </div>
    ),
  },
  {
    icon: UserCheck,
    badge: 'Profile Scoped',
    title: 'Account-Based Search',
    description:
      'Explore content from a specific Instagram account without noisy global search results.',
    accent: 'from-cyan-500/20 to-sky-500/5 border-cyan-500/20',
    iconColor: 'text-cyan-300',
    preview: (
      <div className="mt-5 flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0a0a0e] p-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="h-5 w-5 rounded-full bg-gradient-to-tr from-cyan-500 to-fuchsia-500" />
          <span className="font-mono text-[11px] text-zinc-200">@specific.account</span>
        </div>
        <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
          Scoped
        </span>
      </div>
    ),
  },
  {
    icon: Clock,
    badge: 'Faster Discovery',
    title: 'Less Scrolling',
    description:
      'Find relevant content without manually browsing through everything on an account’s feed.',
    accent: 'from-emerald-500/20 to-teal-500/5 border-emerald-500/20',
    iconColor: 'text-emerald-300',
    preview: (
      <div className="mt-5 flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0a0a0e] p-3 font-mono text-[11px]">
        <span className="text-zinc-500">Manual scroll</span>
        <span className="text-zinc-600">→</span>
        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
          Direct keyword filter
        </span>
      </div>
    ),
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-fuchsia-400">
            Planned Capabilities
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built to search every part of an Instagram profile
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            A lightweight Chrome extension planned to bring keyword, caption, and hashtag search across Reels, Posts, and Reposts.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-b ${feature.accent} p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0d0d12]">
                      <Icon className={`h-5 w-5 ${feature.iconColor}`} />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{feature.description}</p>
                </div>

                {feature.preview}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
