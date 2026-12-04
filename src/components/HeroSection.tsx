import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Chrome,
  Film,
  Hash,
  Images,
  LayoutGrid,
  Play,
  Repeat2,
  Search,
  X,
} from 'lucide-react';

type ContentTab = 'All' | 'Reels' | 'Posts' | 'Reposts';

interface MockContentItem {
  id: string;
  type: Exclude<ContentTab, 'All'>;
  title: string;
  caption: string;
  hashtags: string[];
  meta: string;
  gradient: string;
}

const CONTENT_TABS: { label: ContentTab; icon: typeof LayoutGrid }[] = [
  { label: 'All', icon: LayoutGrid },
  { label: 'Reels', icon: Film },
  { label: 'Posts', icon: Images },
  { label: 'Reposts', icon: Repeat2 },
];

const MOCK_CONTENT: MockContentItem[] = [
  {
    id: 'c1',
    type: 'Reels',
    title: '3-Point Softbox Lighting Setup',
    caption: 'How I light desk talking-head videos using one key light and rim.',
    hashtags: ['#lighting', '#filmmaking', '#studiosetup'],
    meta: 'Reel • 0:38',
    gradient: 'from-fuchsia-950/80 via-zinc-900 to-indigo-950/90',
  },
  {
    id: 'c2',
    type: 'Posts',
    title: 'Camera Gear & Lens Breakdown',
    caption: 'Carousel guide comparing my travel lens kit and lighting modifiers.',
    hashtags: ['#lighting', '#cameragear', '#carousel'],
    meta: 'Carousel • 6 slides',
    gradient: 'from-amber-950/80 via-zinc-900 to-stone-900',
  },
  {
    id: 'c3',
    type: 'Reposts',
    title: 'Color Grading Workflow Breakdown',
    caption: 'Reposted from @color.lab: clean node tree for film emulation.',
    hashtags: ['#colorgrade', '#davinciresolve', '#filmlook'],
    meta: 'Repost • @color.lab',
    gradient: 'from-violet-950/80 via-zinc-900 to-fuchsia-950/70',
  },
  {
    id: 'c4',
    type: 'Reels',
    title: 'Kinetic Typography in After Effects',
    caption: 'Fast graph-editor curves for snappy caption animations in AE.',
    hashtags: ['#aftereffects', '#motiondesign', '#editing'],
    meta: 'Reel • 0:54',
    gradient: 'from-rose-950/80 via-zinc-900 to-amber-950/70',
  },
  {
    id: 'c5',
    type: 'Posts',
    title: '3-Second Hook Script Checklist',
    caption: 'Saveable checklist for opening frames, captions, and pacing.',
    hashtags: ['#hook', '#contentstrategy', '#storytelling'],
    meta: 'Post • Photo',
    gradient: 'from-indigo-950/80 via-zinc-900 to-cyan-950/70',
  },
  {
    id: 'c6',
    type: 'Reposts',
    title: 'Minimal Desk Lighting Reference',
    caption: 'Reposted inspiration on soft key light diffusion and warm practicals.',
    hashtags: ['#lighting', '#setdesign', '#aftereffects'],
    meta: 'Repost • @set.notes',
    gradient: 'from-pink-950/80 via-zinc-900 to-purple-950/80',
  },
];

const QUICK_FILTERS = ['lighting', '#aftereffects', 'hook', 'color'];

interface HeroSectionProps {
  onEarlyAccessClick: () => void;
}

function highlightMatch(text: string, query: string) {
  const clean = query.trim();
  if (!clean) return text;

  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));

  return parts.map((part, idx) =>
    part.toLowerCase() === clean.toLowerCase() ? (
      <mark
        key={idx}
        className="rounded bg-fuchsia-500/30 px-0.5 text-fuchsia-200 ring-1 ring-fuchsia-400/40"
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

function TypeBadge({ type }: { type: MockContentItem['type'] }) {
  if (type === 'Reels') {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-fuchsia-200 backdrop-blur-sm">
        <Film className="h-2.5 w-2.5 text-fuchsia-400" />
        Reel
      </span>
    );
  }
  if (type === 'Posts') {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-amber-200 backdrop-blur-sm">
        <Images className="h-2.5 w-2.5 text-amber-300" />
        Post
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-indigo-200 backdrop-blur-sm">
      <Repeat2 className="h-2.5 w-2.5 text-indigo-300" />
      Repost
    </span>
  );
}

export function HeroSection({ onEarlyAccessClick }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<ContentTab>('All');
  const [query, setQuery] = useState('lighting');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK_CONTENT.filter((item) => {
      const matchesTab = activeTab === 'All' || item.type === activeTab;
      if (!matchesTab) return false;
      if (!q) return true;
      const searchable = `${item.title} ${item.caption} ${item.hashtags.join(' ')} ${item.type}`.toLowerCase();
      return searchable.includes(q);
    });
  }, [activeTab, query]);

  return (
    <section className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20">
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden blur-3xl"
      >
        <div className="h-[420px] w-[760px] rounded-full bg-gradient-to-tr from-fuchsia-600/20 via-violet-600/15 to-amber-500/15 opacity-70" />
      </div>
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Copy block */}
        <div className="mx-auto max-w-3xl text-center animate-fade-in-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-500" />
            </span>
            Chrome Extension • Instagram Content Search (Early Access)
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[62px] lg:leading-[1.06]">
            Find Any Instagram Post.{' '}
            <span className="bg-gradient-to-r from-fuchsia-400 via-rose-300 to-amber-300 bg-clip-text text-transparent">
              Without Endless Scrolling.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Search Reels, posts, and reposts from any Instagram account using keywords, captions, and hashtags.
            Find the content you&apos;re looking for in seconds.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={onEarlyAccessClick}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 via-rose-500 to-amber-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition-all duration-200 hover:brightness-110 active:scale-[0.98] sm:w-auto"
            >
              Get Early Access
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <a
              href="#how-it-works"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.07] sm:w-auto"
            >
              See How It Works
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <Chrome className="h-3.5 w-3.5 text-zinc-400" />
              Planned for Google Chrome
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-zinc-700 sm:inline-block" />
            <span>Reels, Posts &amp; Reposts</span>
            <span className="hidden h-1 w-1 rounded-full bg-zinc-700 sm:inline-block" />
            <span>Interactive UI Preview Below</span>
          </div>
        </div>

        {/* Interactive Product Mockup */}
        <div className="relative mx-auto mt-14 max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute -inset-1 rounded-[28px] bg-gradient-to-b from-fuchsia-500/25 via-white/[0.06] to-transparent opacity-60 blur-xl"
          />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111115] shadow-2xl shadow-black/80">
            {/* Chrome Browser Top Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-[#16161b] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
              </div>

              <div className="flex max-w-md flex-1 items-center justify-center rounded-lg border border-white/[0.06] bg-[#0c0c10] px-3 py-1 text-xs text-zinc-400">
                <span className="truncate font-mono text-[11px]">
                  instagram.com/<span className="text-zinc-200">kinetics.studio</span>
                </span>
              </div>

              {/* Pinned Chrome Extension Badge */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-md border border-fuchsia-500/40 bg-fuchsia-500/15 px-2.5 py-1 text-[11px] font-medium text-fuchsia-200">
                  <Search className="h-3 w-3 text-fuchsia-400" />
                  <span className="hidden sm:inline">InstaSearch Extension</span>
                </div>
              </div>
            </div>

            {/* Simulated Instagram Profile + Chrome Extension Search Overlay */}
            <div className="p-4 sm:p-6">
              {/* IG Account Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 p-[2px]">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#111115] font-display text-sm font-bold text-white">
                      KS
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-white sm:text-base">
                        @kinetics.studio
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                        Account Preview
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400">
                      Filmmaking breakdowns, gear carousels &amp; creator reposts
                    </p>
                  </div>
                </div>

                {/* Content Type Tabs: All, Reels, Posts, Reposts */}
                <div
                  role="tablist"
                  aria-label="Filter mock Instagram content by type"
                  className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0b0b0f] p-1"
                >
                  {CONTENT_TABS.map(({ label, icon: Icon }) => {
                    const isActive = activeTab === label;
                    return (
                      <button
                        key={label}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(label)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-fuchsia-500/25 to-amber-500/20 text-white ring-1 ring-fuchsia-400/40'
                            : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Extension Search Input */}
              <div className="mt-5 rounded-xl border border-fuchsia-500/30 bg-gradient-to-r from-fuchsia-500/[0.08] via-[#16161d] to-amber-500/[0.06] p-3.5 shadow-lg shadow-fuchsia-950/20">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fuchsia-400" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      aria-label="Try searching mock Instagram content by keyword, caption, or hashtag"
                      placeholder="Search @kinetics.studio across Reels, Posts & Reposts..."
                      className="w-full rounded-lg border border-white/10 bg-[#09090d] py-2 pl-9 pr-16 text-xs text-white placeholder-zinc-500 outline-none transition focus:border-fuchsia-400/60 sm:text-sm"
                    />
                    {query ? (
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                        ⌘K
                      </kbd>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 sm:justify-end">
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200">
                      {filteredItems.length} {filteredItems.length === 1 ? 'result' : 'results'} in {activeTab}
                    </span>
                  </div>
                </div>

                {/* Try-it interactive chips */}
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="mr-1 text-zinc-500">Try sample query:</span>
                  {QUICK_FILTERS.map((chip) => {
                    const active = query.trim().toLowerCase() === chip.toLowerCase();
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setQuery(active ? '' : chip)}
                        className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono transition ${
                          active
                            ? 'bg-fuchsia-500/25 text-fuchsia-200 ring-1 ring-fuchsia-400/50'
                            : 'bg-white/[0.04] text-zinc-400 hover:bg-white/[0.09] hover:text-zinc-200'
                        }`}
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Search Results Grid */}
              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.length > 0 ? (
                  filteredItems.map((item) => (
                    <div
                      key={item.id}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#141419] p-3.5 transition-all duration-200 hover:border-fuchsia-500/35 hover:bg-[#18181f]"
                    >
                      {/* Thumbnail Preview */}
                      <div
                        className={`relative mb-3 flex h-28 items-end justify-between overflow-hidden rounded-lg bg-gradient-to-br ${item.gradient} p-3 ring-1 ring-white/[0.06]`}
                      >
                        <div className="absolute left-2.5 top-2.5">
                          <TypeBadge type={item.type} />
                        </div>

                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-110">
                          {item.type === 'Reels' ? (
                            <Play className="h-3.5 w-3.5 fill-white" />
                          ) : item.type === 'Posts' ? (
                            <Images className="h-3.5 w-3.5" />
                          ) : (
                            <Repeat2 className="h-3.5 w-3.5" />
                          )}
                        </div>

                        <div className="text-right font-mono text-[10px] text-zinc-200">
                          {item.meta}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          {highlightMatch(item.title, query)}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                          {highlightMatch(item.caption, query)}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.hashtags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-0.5 rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400"
                          >
                            <Hash className="h-2.5 w-2.5 text-fuchsia-400/70" />
                            {highlightMatch(tag.replace('#', ''), query.replace('#', ''))}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full rounded-xl border border-dashed border-white/10 py-10 text-center">
                    <p className="text-sm text-zinc-300">
                      No sample items matched <span className="font-mono text-fuchsia-300">&ldquo;{query}&rdquo;</span> in{' '}
                      <span className="font-semibold text-white">{activeTab}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('All');
                        setQuery('lighting');
                      }}
                      className="mt-3 cursor-pointer text-xs font-medium text-fuchsia-400 hover:underline"
                    >
                      Show all sample matches
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
