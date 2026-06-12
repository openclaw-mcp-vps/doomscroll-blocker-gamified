export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Digital Wellness · Gamified
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Stop Doomscrolling.<br />
          <span className="text-[#58a6ff]">Earn Real Rewards</span> Instead.
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          DoomScroll Blocker enforces your social media time limits, then rewards you with points for offline activities — redeemable for real products and experiences.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $9/month
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Works on Chrome &amp; Firefox.</p>
        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          {[
            ["⏱", "Time Limits", "Set daily caps per platform"],
            ["🚫", "Auto-Block", "Sites blocked when limit hits"],
            ["🎁", "Real Rewards", "Redeem points for products"],
          ].map(([icon, title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{icon}</div>
              <div className="font-semibold text-white text-sm mb-1">{title}</div>
              <div className="text-xs text-[#8b949e]">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$9</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited site blocking rules",
              "Points for every offline hour",
              "Reward marketplace access",
              "Progress dashboard & streaks",
              "Family / coach sharing",
              "Priority support",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "How does the blocking actually work?",
              "Our browser extension monitors time spent on configured social media sites. Once your daily limit is reached, the extension redirects you to a motivational page and logs the block — no workarounds, no snooze button.",
            ],
            [
              "How do I earn and redeem points?",
              "You earn points by logging offline activities (walks, reading, workouts) via the web app or mobile check-in. Points accumulate in your dashboard and can be redeemed in our reward marketplace for gift cards, physical products, and curated experiences.",
            ],
            [
              "Can I use this for my kids or clients?",
              "Yes. The Pro plan includes family and coach sharing so parents or digital wellness coaches can manage limits and view progress for multiple users from a single dashboard.",
            ],
          ].map(([q, a]) => (
            <details key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 group">
              <summary className="font-semibold text-white cursor-pointer list-none flex justify-between items-center">
                {q}
                <span className="text-[#58a6ff] text-lg group-open:rotate-45 transition-transform inline-block">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-10">
        © {new Date().getFullYear()} DoomScroll Blocker. All rights reserved.
      </footer>
    </main>
  );
}
