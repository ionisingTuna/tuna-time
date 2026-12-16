import { ArrowRight, BarChart3, Clock3, HardDrive, Tag } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Clock3,
    title: "Run a timer",
    description: "Name your task, press start, and pause or resume whenever you need to.",
  },
  {
    icon: Tag,
    title: "Make a tidy log",
    description: "Tag sessions as you go. Edit or delete entries if you need to correct them.",
  },
  {
    icon: BarChart3,
    title: "See where time went",
    description: "Check your totals for today and this week, plus your most-tracked tasks and tags.",
  },
];

const trackerLink =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-5 font-semibold outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#302d60]";

const Landing = () => (
  <div className="min-h-screen bg-[#f5f3eb] text-[#222947] selection:bg-[#fbd77c] selection:text-[#222947]">
    <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-12">
      <header className="flex items-center justify-between gap-3 border-b border-[#d6d2c7] py-5 sm:py-6">
        <div className="flex items-center gap-2 whitespace-nowrap text-base font-bold tracking-tight sm:gap-2.5 sm:text-xl">
          <img src="/favicon.svg" alt="" width="36" height="36" />
          Tuna Time
        </div>
        <Link to="/app" className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#aaa6b4] px-3 text-xs font-semibold outline-offset-4 hover:bg-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#302d60] sm:min-h-12 sm:px-5 sm:text-sm">
          Open tracker <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </header>

      <main>
        <section className="grid items-center gap-10 pb-12 pt-11 sm:gap-12 sm:pb-16 sm:pt-16 lg:grid-cols-[1.09fr_1fr] lg:gap-12 lg:pb-[4.5rem] lg:pt-[4.5rem]">
          <div>
            <p className="mb-5 flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#51467c]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#7967a2]" />
              Personal time tracker
            </p>
            <h1 className="text-[clamp(2.75rem,7vw,4.65rem)] font-[800] leading-[0.94] tracking-[-0.072em] text-[#222947]">
              Give your<br className="hidden lg:block" /> hours a name<span className="text-[#645496]">.</span>
            </h1>
            <p className="mt-6 max-w-[32rem] text-base leading-relaxed text-[#4c4a61] sm:text-[1.14rem]">
              Start a timer for what you&apos;re doing, tag the session, and see where your time went. No account needed.
            </p>
            <Link to="/app" className={`${trackerLink} mt-7 bg-[#302d60] text-white hover:bg-[#474277]`}>
              Open the tracker <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>

          <figure className="relative isolate overflow-hidden rounded-[1.55rem] border border-[#302d60] bg-[#302d60] p-5 text-[#f5f3eb] shadow-[0_16px_42px_-24px_#302d60] sm:p-7">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:24px_24px]" />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-[#e4def4] sm:text-xs">
              <span className="flex items-center gap-2"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#fbd77c]" /> Example session</span>
              <span className="text-[#d4cde7]">01 / TT</span>
            </figcaption>
            <div className="my-7 flex justify-center sm:my-9" aria-hidden="true">
              <svg viewBox="0 0 240 240" className="w-[min(57%,15rem)] overflow-visible" fill="none">
                <circle cx="120" cy="120" r="118" stroke="#a99acb" strokeOpacity=".55" strokeDasharray="1 5" />
                <circle cx="120" cy="120" r="104" fill="#403968" stroke="#8172a4" />
                <circle cx="120" cy="120" r="104" stroke="#fbd77c" strokeWidth="3" strokeDasharray="180 474" strokeLinecap="round" transform="rotate(-90 120 120)" />
                <circle cx="120" cy="120" r="85" fill="#f5f3eb" />
                {Array.from({ length: 12 }, (_, i) => (
                  <path key={i} d={`M120 46v${i % 3 === 0 ? 10 : 5}`} stroke="#302d60" strokeWidth={i % 3 === 0 ? 2.4 : 1.4} strokeLinecap="round" transform={`rotate(${i * 30} 120 120)`} />
                ))}
                <path d="M120 120l-31-18m31 18 33-34" stroke="#302d60" strokeWidth="6" strokeLinecap="round" />
                <path d="M120 120l17 43" stroke="#a45720" strokeWidth="2" strokeLinecap="round" />
                <circle cx="120" cy="120" r="5" fill="#302d60" />
              </svg>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-xl border border-[#a99acb]/55 bg-[#272449] px-3.5 py-3.5 sm:px-4">
              <div>
                <p className="font-semibold">Sketching ideas</p>
                <p className="mt-0.5 text-xs text-[#d4cde7]">Personal project</p>
              </div>
              <span className="font-mono text-base font-semibold tabular-nums text-[#fbd77c] sm:text-xl">00:24:18</span>
            </div>
          </figure>
        </section>

        <section aria-labelledby="features-title" className="border-t border-[#d6d2c7] pb-8 pt-8 sm:pt-10">
          <h2 id="features-title" className="sr-only">What you can do with Tuna Time</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }, index) => (
              <li key={title} className="rounded-2xl border border-[#d6d2c7] bg-[#fbfaf6] p-5 sm:p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#eae4f3] text-[#51467c]"><Icon aria-hidden="true" size={19} /></span>
                  <span aria-hidden="true" className="font-mono text-xs text-[#5b5472]">0{index + 1}</span>
                </div>
                <h3 className="text-lg font-bold tracking-tight">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4c4a61]">{description}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="flex items-start gap-2 border-t border-[#d6d2c7] py-5 text-sm leading-relaxed text-[#4c4a61]">
        <HardDrive aria-hidden="true" size={17} className="mt-0.5 shrink-0" />
        <p>Saved entries stay in this browser. They don&apos;t sync across devices.</p>
      </footer>
    </div>
  </div>
);

export default Landing;
