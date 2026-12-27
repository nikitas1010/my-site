import { Hono } from 'hono'
import type { FC, PropsWithChildren } from 'hono/jsx'

const app = new Hono()

const Layout: FC<PropsWithChildren<{ title: string }>> = ({ title, children }) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta
        name="description"
        content="Personal homepage of Alex Rivera, product designer and front-end tinkerer."
      />
      <title>{title}</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100 antialiased">
      <div class="pointer-events-none fixed inset-0 -z-10">
        <div class="absolute -left-32 top-[-8rem] h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>
        <div class="absolute right-[-6rem] top-24 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl"></div>
        <div class="absolute bottom-[-10rem] left-1/3 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl"></div>
      </div>
      {children}
    </body>
  </html>
)

const Avatar: FC = () => (
  <div class="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-500 text-3xl font-bold tracking-tight text-white shadow-2xl shadow-cyan-500/20">
    AR
    <span class="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-4 border-slate-950 bg-emerald-400 text-sm text-slate-950">
      ✦
    </span>
  </div>
)

const InterestCard: FC<{ icon: string; title: string; description: string }> = ({
  icon,
  title,
  description,
}) => (
  <div class="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]">
    <div class="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-lg">
      {icon}
    </div>
    <h3 class="mb-1 font-semibold text-white">{title}</h3>
    <p class="text-sm leading-relaxed text-slate-400">{description}</p>
  </div>
)

const LinkCard: FC<{ href: string; label: string; description: string; icon: string }> = ({
  href,
  label,
  description,
  icon,
}) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    class="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
  >
    <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-lg">
      {icon}
    </span>
    <span class="min-w-0 flex-1">
      <span class="block font-medium text-white group-hover:text-cyan-300">{label}</span>
      <span class="block truncate text-sm text-slate-400">{description}</span>
    </span>
    <span class="text-slate-500 transition group-hover:translate-x-1 group-hover:text-cyan-300">→</span>
  </a>
)

app.get('/', (c) =>
  c.html(
    <Layout title="Alex Rivera — Personal Homepage">
      <main class="mx-auto max-w-5xl px-6 py-12 sm:py-16 lg:py-24">
        <nav class="mb-16 flex items-center justify-between">
          <a href="/" class="text-lg font-semibold tracking-tight text-white">
            AR<span class="text-cyan-400">.</span>
          </a>
          <div class="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
            <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
            Available for new projects
          </div>
        </nav>

        <section class="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p class="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Product designer & front-end tinkerer
            </p>
            <h1 class="max-w-2xl text-5xl font-bold tracking-tight text-white sm:text-6xl">
              Hi, I&apos;m <span class="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">Alex Rivera</span>.
            </h1>
            <p class="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              I design and build thoughtful digital experiences—turning complex ideas into
              clear, useful, and human-centered products.
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <a
                href="#links"
                class="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                Find me online
              </a>
              <a
                href="#interests"
                class="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
              >
                What I care about
              </a>
            </div>
          </div>

          <div class="flex justify-center lg:justify-end">
            <div class="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-slate-950/50 backdrop-blur-sm">
              <Avatar />
              <div class="mt-5 space-y-2">
                <p class="text-sm font-medium text-white">Based in Portland, OR</p>
                <p class="text-sm text-slate-400">Working across design & code</p>
              </div>
              <div class="mt-5 flex flex-wrap gap-2">
                <span class="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">Design systems</span>
                <span class="rounded-full bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-200">Creative coding</span>
                <span class="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">Accessibility</span>
              </div>
            </div>
          </div>
        </section>

        <section class="mt-24 rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-10">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">About</p>
          <p class="mt-4 max-w-3xl text-xl leading-relaxed text-slate-200 sm:text-2xl">
            I&apos;m a designer who likes to get close to the implementation. My favorite work
            sits at the intersection of clarity, craft, and systems—making interfaces that
            feel effortless and teams that can move faster.
          </p>
        </section>

        <section id="interests" class="mt-20">
          <div class="mb-8 flex items-end justify-between gap-4">
            <div>
              <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Interests</p>
              <h2 class="mt-2 text-3xl font-bold tracking-tight text-white">Things I keep coming back to</h2>
            </div>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <InterestCard
              icon="◈"
              title="Design systems"
              description="Reusable patterns, clear principles, and tools that help teams ship consistent work."
            />
            <InterestCard
              icon="⌘"
              title="Creative coding"
              description="Small experiments with code, motion, and interaction that make ideas tangible."
            />
            <InterestCard
              icon="✦"
              title="Accessibility"
              description="Building interfaces that work well for more people, in more contexts."
            />
            <InterestCard
              icon="☕"
              title="Trail running & coffee"
              description="Long mornings outside, followed by a very intentional cup of coffee."
            />
          </div>
        </section>

        <section id="links" class="mt-20">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">Links</p>
          <h2 class="mt-2 text-3xl font-bold tracking-tight text-white">Find me around the internet</h2>
          <div class="mt-8 grid gap-3 sm:grid-cols-2">
            <LinkCard
              href="https://github.com/"
              label="GitHub"
              description="Code, experiments, and open-source projects"
              icon="⌥"
            />
            <LinkCard
              href="https://www.linkedin.com/"
              label="LinkedIn"
              description="Work history and professional updates"
              icon="in"
            />
            <LinkCard
              href="mailto:hello@example.com"
              label="Email"
              description="hello@example.com"
              icon="✉"
            />
            <LinkCard
              href="https://example.com/"
              label="Writing"
              description="Notes on design, code, and making things"
              icon="✎"
            />
          </div>
        </section>

        <footer class="mt-24 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 Alex Rivera. Placeholder content—swap in your own details anytime.</p>
          <p>Built with Hono + Cloudflare Workers</p>
        </footer>
      </main>
    </Layout>,
  ),
)

export default app
