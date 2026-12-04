import Link from "next/link";

/* ---------- Primitives ---------- */

function Pill({ children, tone = "coral" }: { children: React.ReactNode; tone?: "coral" | "violet" | "mint" | "sun" }) {
  const map = {
    coral: "bg-coral-soft text-coral",
    violet: "bg-violet-soft text-violet",
    mint: "bg-mint-soft text-mint",
    sun: "bg-sun-soft text-sun",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${map[tone]}`}>
      {children}
    </span>
  );
}

function Stamp({ state }: { state: "HELD" | "RELEASED" | "REFUNDED" }) {
  const tone =
    state === "HELD"
      ? "bg-sun-soft text-sun border-sun/30"
      : state === "RELEASED"
        ? "bg-mint-soft text-mint border-mint/30"
        : "bg-violet-soft text-violet border-violet/30";
  return (
    <span className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${tone}`}>
      {state}
    </span>
  );
}

function SectionHead({ eyebrow, title, intro, tone = "coral" }: { eyebrow: string; title: string; intro?: string; tone?: "coral" | "violet" | "mint" | "sun" }) {
  return (
    <div className="mb-12 max-w-2xl">
      <Pill tone={tone}>{eyebrow}</Pill>
      <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}

/* ---------- Page ---------- */

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* 1. Header */}
      <header className="sticky top-0 z-40 border-b border-ink/5 bg-canvas/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="font-display text-xl font-bold tracking-tight">
            Learn<span className="text-coral">Xchange</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium text-ink-soft md:flex">
            <a href="#how" className="hover:text-ink">How it works</a>
            <a href="#community" className="hover:text-ink">Community</a>
            <a href="#tutoring" className="hover:text-ink">Tutoring</a>
            <a href="#credits" className="hover:text-ink">Credits</a>
            <a href="#faq" className="hover:text-ink">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-ink-soft hover:text-ink">Sign in</Link>
            <Link href="/signup" className="rounded-full bg-coral px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-coral/90 hover:shadow-md">
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* 2. Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-soft blur-3xl" />
          <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-mint-soft blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-[1.15fr_1fr] md:py-32">
            <div>
              <Pill tone="coral">✨ Peer-to-peer academic help</Pill>
              <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                Knowledge is better when it <span className="bg-linear-to-r from-coral to-violet bg-clip-text text-transparent">changes hands</span>.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                Ask in the open, or ask one person directly. Peers who have just passed your course answer. Help is paid in credits you earn by helping, never in money.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/signup" className="rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-coral/90 hover:shadow-md">
                  Join with your university email
                </Link>
                <a href="#how" className="rounded-full border border-ink/10 bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink/25">
                  See how it works
                </a>
              </div>
              <p className="mt-6 font-mono text-xs text-ink-soft">
                🎓 Open to University of Gujrat students · verified by university email
              </p>
            </div>

            {/* Match card */}
            <div className="relative self-start">
              <div className="absolute inset-0 -rotate-2 rounded-3xl bg-sun-soft" />
              <div className="relative rounded-3xl border border-ink/5 bg-white p-6 shadow-lg shadow-ink/5">
                <Pill tone="mint">Match suggestion</Pill>
                <p className="mt-4 font-display text-xl font-semibold leading-snug">
                  “Your request: heaps and priority queues.”
                </p>
                <div className="my-5 h-px w-full bg-ink/5" />
                <p className="text-sm leading-relaxed text-ink-soft">
                  <span className="font-semibold text-ink">Samina R.</span> is a strong match. She answered three recursion questions here and is online now.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Pill tone="sun">3 similar answers</Pill>
                  <Pill tone="mint">● Online now</Pill>
                  <Pill tone="violet">Replies &lt; 1 hr</Pill>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Problem */}
        <section className="border-y border-ink/5 bg-white/60">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionHead eyebrow="The problem" tone="violet" title="Getting help at university is harder than it should be" />
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { n: "01", h: "Forums are slow", p: "Questions sit unanswered for days, and the best explanations get buried in old threads.", tone: "coral" as const },
                { n: "02", h: "Tutors are expensive", p: "Private tutoring costs money many students do not have, right when exams are close.", tone: "sun" as const },
                { n: "03", h: "Chatbots cannot be held to account", p: "They sound sure even when they are wrong, and they know nothing about your teacher or your paper.", tone: "violet" as const },
              ].map((item) => (
                <div key={item.n} className="rounded-2xl border border-ink/5 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <Pill tone={item.tone}>{item.n}</Pill>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug">{item.h}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Two ways */}
        <section id="community" className="mx-auto max-w-6xl px-6 py-24">
          <SectionHead eyebrow="Two modes, one platform" title="Two ways to get unstuck" />
          <div className="grid gap-8 md:grid-cols-2">
            <article className="relative overflow-hidden rounded-3xl bg-mint-soft p-8">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-mint/10" />
              <Pill tone="mint">Mode 01 — Community</Pill>
              <h3 className="mt-4 font-display text-2xl font-semibold">Ask everyone</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                A public feed of academic questions that stays useful long after it is answered.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-ink/80">
                {[
                  "Tag questions by subject, from Calculus to Thermodynamics",
                  "Answer, comment, upvote, downvote and save",
                  "Sort by trending, new, top or unanswered",
                  "Accepted answers earn karma and a few credits",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-mint text-[9px] font-bold text-white">✓</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article id="tutoring" className="relative overflow-hidden rounded-3xl bg-violet-soft p-8">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet/10" />
              <Pill tone="violet">Mode 02 — Micro-tutoring</Pill>
              <h3 className="mt-4 font-display text-2xl font-semibold">Ask one person</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                A short session with a mentor who has already mastered your topic.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-ink/80">
                {[
                  "Post a request with a subject, urgency and credit offer",
                  "Compare proposals from matched mentors",
                  "Work over asynchronous Q&A, live chat or a shared whiteboard",
                  "Credits stay in escrow until you rate the session",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-violet text-[9px] font-bold text-white">✓</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* 5. How it works */}
        <section id="how" className="border-y border-ink/5 bg-white/60">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionHead eyebrow="The loop" tone="sun" title="One loop, four steps" />
            <div className="grid gap-6 md:grid-cols-4">
              {[
                { k: "ASK", h: "Ask", p: "Post to the community or send a request with a credit offer.", tone: "coral" as const },
                { k: "MATCH", h: "Match", p: "We suggest peers by meaning, not keywords, and tell you why.", tone: "violet" as const },
                { k: "HELP", h: "Help", p: "Chat or share a whiteboard while your credits wait in escrow.", tone: "mint" as const },
                { k: "RATE", h: "Rate", p: "Credits are released and the mentor’s reputation in that subject grows.", tone: "sun" as const },
              ].map((s, i) => (
                <div key={s.k} className="relative rounded-2xl border border-ink/5 bg-white p-7 shadow-sm">
                  <div className="flex items-center justify-between">
                    <Pill tone={s.tone}>{s.k}</Pill>
                    <span className="font-mono text-xs text-ink-soft">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold">{s.h}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Smart matching */}
        <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2">
          <div>
            <SectionHead eyebrow="Smart matching" tone="mint" title="Matching that explains itself" />
            <p className="text-base leading-relaxed text-ink-soft">
              Our matching reads the meaning of your question, not just its keywords. A question about “recursion on trees” reaches someone who has helped with Data Structures, even if they never used those exact words.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Every suggestion says why it was made, so you decide who to trust.
            </p>
          </div>
          <div className="rounded-3xl border border-ink/5 bg-white p-7 shadow-sm">
            <Pill tone="mint">Why this mentor</Pill>
            <div className="mt-5 divide-y divide-ink/5">
              {["Answered 3 similar questions", "Online now", "Same course last semester", "Replies within an hour"].map((r) => (
                <div key={r} className="flex items-center justify-between py-3.5">
                  <span className="text-sm text-ink/80">{r}</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint-soft text-xs font-bold text-mint">✓</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Credits */}
        <section id="credits" className="border-y border-ink/5 bg-sun-soft/40">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionHead eyebrow="The economy" tone="sun" title="Credits work like a ledger" intro="Help is paid in credits, never money. Every movement is written down and never edited, so you can always see where a credit went." />
            <div className="grid gap-8 md:grid-cols-[1fr_1.1fr]">
              <div>
                <ul className="space-y-4">
                  {[
                    ["50", "starter credits when you join"],
                    ["+5", "for an accepted community answer, capped each day"],
                    ["Escrow", "credits wait safely until the session is done"],
                    ["Refund", "credits return if a session is cancelled or disputed"],
                  ].map(([k, v]) => (
                    <li key={k} className="flex items-center gap-4 rounded-xl bg-white/70 px-4 py-3">
                      <span className="w-16 shrink-0 font-mono text-sm font-semibold text-sun">{k}</span>
                      <span className="text-sm leading-relaxed text-ink/80">{v}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 rounded-xl border border-sun/30 bg-white/70 px-4 py-3 font-mono text-xs leading-relaxed text-ink-soft">
                  Credits are platform rewards. They are not cash and cannot be withdrawn.
                </p>
              </div>

              <div className="overflow-hidden rounded-3xl border border-ink/5 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-ink/5 px-6 py-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-soft">Wallet — sample ledger</span>
                  <span className="font-mono text-xs font-semibold text-sun">+50 · −25 · +15</span>
                </div>
                <div className="divide-y divide-ink/5">
                  {[
                    { d: "Sign-up bonus", s: "RELEASED" as const, amt: "+50" },
                    { d: "Request: heaps and priority queues", s: "HELD" as const, amt: "−25" },
                    { d: "Cancelled session, Calculus", s: "REFUNDED" as const, amt: "+15" },
                  ].map((row) => (
                    <div key={row.d} className="flex items-center justify-between gap-4 px-6 py-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink">{row.d}</p>
                        <div className="mt-2"><Stamp state={row.s} /></div>
                      </div>
                      <span className="shrink-0 font-mono text-sm font-semibold">{row.amt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Dual profile */}
        <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2">
          <div>
            <SectionHead eyebrow="Dual-mode profile" tone="coral" title="One profile. Learn and teach." />
            <p className="text-base leading-relaxed text-ink-soft">
              There are no fixed student and teacher roles. You can ask for help in Thermodynamics and mentor in Data Structures on the same day.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Reputation is kept for each subject, so a great rating in one never hides how you do in another.
            </p>
          </div>
          <div className="rounded-3xl border border-ink/5 bg-white p-7 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-coral to-violet font-display text-lg font-bold text-white">A</div>
                <div>
                  <p className="font-display text-lg font-semibold">Alex Morgan</p>
                  <p className="text-xs text-ink-soft">BS Computer Science</p>
                </div>
              </div>
              <span className="rounded-full bg-ink/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-soft">Illustrative</span>
            </div>
            <div className="my-5 h-px w-full bg-ink/5" />
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Pill tone="violet">Learning</Pill>
                <p className="mt-3 text-sm text-ink/80">Calculus, Physics</p>
              </div>
              <div>
                <Pill tone="mint">Mentoring</Pill>
                <p className="mt-3 text-sm text-ink/80">Data Structures, C++</p>
              </div>
            </div>
            <div className="mt-6 space-y-2.5 border-t border-ink/5 pt-5">
              <div className="flex justify-between font-mono text-sm">
                <span className="text-ink-soft">Data Structures</span>
                <span className="font-semibold text-sun">★ 4.9</span>
              </div>
              <div className="flex justify-between font-mono text-sm">
                <span className="text-ink-soft">C++ Programming</span>
                <span className="font-semibold text-sun">★ 4.7</span>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Why peers */}
        <section className="border-y border-ink/5 bg-white/60">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionHead eyebrow="Why peers" tone="coral" title="Why peers, not just AI?" />
            <div className="grid gap-6 md:grid-cols-3">
              {[
                ["Someone answers for it", "Mentors have verified profiles and subject ratings. They have a reputation to protect.", "coral" as const],
                ["They know your course", "A peer knows your teacher’s style, your outline and what really comes in exams.", "violet" as const],
                ["You understand, not copy", "Proposals and live whiteboard sessions push you to learn the topic, not paste an answer.", "mint" as const],
              ].map(([h, p, tone]) => (
                <div key={h} className="rounded-2xl border border-ink/5 bg-white p-7 shadow-sm">
                  <span className={`inline-block h-2 w-8 rounded-full ${tone === "coral" ? "bg-coral" : tone === "violet" ? "bg-violet" : "bg-mint"}`} />
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug">{h}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p}</p>
                </div>
              ))}
            </div>
            <p className="mt-12 max-w-2xl font-display text-2xl font-semibold leading-snug md:text-3xl">
              AI gives answers. We use it to connect you with the <span className="text-coral">right human</span>.
            </p>
          </div>
        </section>

        {/* 10. FAQ */}
        <section id="faq" className="mx-auto max-w-4xl px-6 py-24">
          <SectionHead eyebrow="FAQ" tone="violet" title="Questions students ask" />
          <div className="space-y-3">
            {[
              ["Is LearnXchange free?", "Yes. There is no real-money paywall. You earn credits by helping and spend them on priority help."],
              ["Can I turn credits into cash?", "No. Credits are platform rewards that circulate between students and cannot be withdrawn."],
              ["Who can join?", "University of Gujrat students. You sign in with your university email or a Google account."],
              ["What if a session goes wrong?", "Credits are refunded if a session is cancelled or disputed. Release happens only after the session is marked complete."],
              ["Do I need to be a top student to mentor?", "You only need to know a topic well. Your reputation is tracked per subject, so you mentor where you are strong."],
            ].map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-ink/5 bg-white px-6 py-5 shadow-sm open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span className="font-display text-lg font-semibold leading-snug">{q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coral-soft font-semibold text-coral transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 11. Final CTA */}
        <section className="px-6 pb-24">
            <div className="relative mx-auto max-w-5xl overflow-hidden rounded-4xl bg-linear-to-br from-coral via-coral to-violet px-8 py-16 text-center shadow-xl shadow-coral/20 md:py-20">
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <h2 className="relative font-display text-3xl font-bold leading-tight text-white md:text-4xl">
              Know something? Need something? Start here.
            </h2>
            <p className="relative mt-4 text-base text-white/85">
              Join with your university email and get 50 starter credits.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/signup" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-coral shadow-sm transition hover:shadow-md">
                Join LearnXchange
              </Link>
              <Link href="/about" className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white">
                Read our story
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 12. Footer */}
      <footer className="border-t border-ink/5 bg-white/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-bold">Learn<span className="text-coral">Xchange</span></p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
              Peer-to-peer academic help for University of Gujrat students.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Platform</p>
            <ul className="mt-4 space-y-2 text-sm text-ink/75">
              <li><a href="#how" className="hover:text-coral">How it works</a></li>
              <li><a href="#credits" className="hover:text-coral">Matching</a></li>
              <li><a href="#credits" className="hover:text-coral">Credits</a></li>
              <li><Link href="/login" className="hover:text-coral">Sign in</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Learn more</p>
            <ul className="mt-4 space-y-2 text-sm text-ink/75">
              <li><Link href="/about" className="hover:text-coral">About</Link></li>
              <li><a href="#faq" className="hover:text-coral">FAQ</a></li>
              <li><Link href="/guidelines" className="hover:text-coral">Community guidelines</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Legal</p>
            <ul className="mt-4 space-y-2 text-sm text-ink/75">
              <li><Link href="/privacy" className="hover:text-coral">Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-coral">Terms</Link></li>
              <li><Link href="/contact" className="hover:text-coral">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-ink/5">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 font-mono text-[11px] text-ink-soft md:flex-row md:items-center md:justify-between">
            <span>© {new Date().getFullYear()} LearnXchange · University of Gujrat</span>
            <span>Credits are platform rewards, not cash.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}