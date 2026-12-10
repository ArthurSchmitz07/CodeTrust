export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to content
      </a>

      <header className="flex items-center justify-between gap-4 border-b border-zinc-200 py-6">
        <span className="text-xl font-semibold tracking-tight">CodeTrust<span className="text-emerald-700">.</span></span>
        <a
          href="https://github.com/ArthurSchmitz07/CodeTrust"
          className="text-sm font-medium text-zinc-600 underline-offset-4 hover:text-zinc-950 hover:underline"
        >
          View on GitHub <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="main-content">
        <section aria-labelledby="intro-title" className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-800">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-600" />
              An experiment in code quality
            </p>
            <h1 id="intro-title" className="max-w-2xl text-4xl leading-tight font-semibold tracking-tight text-zinc-950 sm:text-6xl">
              Can you trust<br />
              <span className="text-emerald-700">AI-generated code?</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600">
              Same problem. Different AI models. CodeTrust is a project to compare
              Python solutions through reproducible tests and documented analysis.
            </p>
            <a href="#evaluation" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-lg bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800">
              Explore the approach <span aria-hidden="true">↓</span>
            </a>
          </div>

          <aside aria-labelledby="status-title" className="rounded-2xl border border-zinc-200 bg-white p-7 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">Project status</p>
            <h2 id="status-title" className="mt-4 text-2xl font-semibold tracking-tight">Building the foundation</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600">
              The first interface is here. Experiments and model comparisons are still ahead.
            </p>
            <ul className="mt-6 space-y-4 border-t border-zinc-100 pt-6 text-sm">
              <li className="flex items-center gap-3"><span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-emerald-600" />Initial project page available</li>
              <li className="flex items-center gap-3"><span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-zinc-300" />Backend and evaluation planned</li>
              <li className="flex items-center gap-3"><span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-zinc-300" />No benchmark results yet</li>
            </ul>
          </aside>
        </section>

        <section id="evaluation" aria-labelledby="evaluation-title" className="scroll-mt-8 border-t border-zinc-200 py-12 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-800">The planned approach</p>
          <h2 id="evaluation-title" className="mt-3 text-3xl font-semibold tracking-tight">Evidence behind every comparison.</h2>
          <p className="mt-4 max-w-2xl leading-7 text-zinc-600">Start with five Python challenges and manually collected solutions. Define the methodology before publishing results.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-zinc-200 bg-white p-6">
              <p className="font-mono text-xs text-emerald-800">01 / CORRECTNESS</p>
              <h3 className="mt-4 text-lg font-semibold">Does it solve the problem?</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">Use Pytest to check expected behavior and edge cases against the same test cases.</p>
            </article>
            <article className="rounded-xl border border-zinc-200 bg-white p-6">
              <p className="font-mono text-xs text-emerald-800">02 / QUALITY &amp; SECURITY</p>
              <h3 className="mt-4 text-lg font-semibold">What needs a closer look?</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">Use Ruff and Bandit to identify code quality issues and potential security problems for review.</p>
            </article>
            <article className="rounded-xl border border-zinc-200 bg-white p-6">
              <p className="font-mono text-xs text-emerald-800">03 / EFFICIENCY</p>
              <h3 className="mt-4 text-lg font-semibold">How does it perform?</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">Define comparable execution conditions and measurements before evaluating performance.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 border-t border-zinc-200 py-6 text-xs leading-6 text-zinc-500 sm:flex-row sm:justify-between">
        <p>CodeTrust · Built in the open, one step at a time.</p>
        <p>In development · Results will come from real experiments.</p>
      </footer>
    </div>
  );
}
