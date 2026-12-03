import { useState } from 'react';
import {
  Terminal,
  GitBranch,
  Briefcase,
  ExternalLink,
  Code2,
  Cpu,
  ShieldCheck,
  Award,
  FileText,
  FolderGit2,
  ArrowUpRight,
  Layers,
  MapPin,
  User,
} from 'lucide-react';

type Category = 'All' | 'AI Systems' | 'C++ / Systems';

interface Project {
  title: string;
  category: Exclude<Category, 'All'>;
  status: string;
  summary: string;
  metrics: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

interface Credential {
  title: string;
  issuer: string;
  year: string;
  tag: 'CLOUD' | 'AI / GENAI' | 'SECURITY';
  detail: string;
  verifyUrl?: string;
}

const PORTFOLIO_DATA = {
  profile: {
    name: 'Akshat Dubey',
    handle: 'itsmedhokla11',
    headline: 'Software Engineer — AI Systems & Backend',
    location: 'Kanpur, Uttar Pradesh, India',
    email: 'dubeyakshat2511@gmail.com',
    bio: 'B.Tech CSE (’28) undergraduate building low-latency Modern C++ (C++20/23) systems, Python/FastAPI backends, edge computer vision monitors, and full-stack Generative AI applications.',
    aboutParagraphs: [
      'I am a Computer Science and Engineering undergraduate at Dr. A.P.J. Abdul Kalam Technical University (AKTU), Kanpur, focused on the intersection of systems programming and applied Generative AI.',
      'Unlike purely frontend wrappers, I enjoy building end-to-end engineering systems: from local, zero-cloud C++17/OpenCV computer vision pipelines (VisionGuard) to fault-tolerant Gemini JSON inference workflows (VayuMitra AI) and real-time voice coaching apps (Aurelius).',
      'Currently sharpening Data Structures & Algorithms, backend API design, and cloud deployment while targeting Software Engineer (SDE-1), AI Systems, and Backend engineering roles.',
    ],
    highlights: [
      { label: 'Focus', value: 'AI Systems, Backend & Modern C++' },
      { label: 'Degree', value: 'B.Tech CSE (2024 – 2028) • AKTU' },
      { label: 'Base', value: 'Kanpur, Uttar Pradesh, India' },
      { label: 'Contact', value: 'dubeyakshat2511@gmail.com' },
    ],
    links: {
      GitBranch: 'https://GitBranch.com/dubeyakshat2511-beep',
      Briefcase: 'https://www.Briefcase.com/in/akshat-dubey-819934415',
      x: 'https://x.com/itsmedhokla11',
      resume: '/resume.pdf',
    },
  },
  projects: [
    {
      title: 'VayuMitra AI',
      category: 'AI Systems',
      status: 'Hack2Skill PromptWars',
      summary:
        'Full-stack hyper-local air quality and winter smog assistant integrating live Open-Meteo PM2.5, PM10, and US AQI telemetry with a Family & Cigarette Exposure profiler, structured Gemini JSON recovery protocols, and a 6-language voice breathing assistant.',
      metrics: 'Structured Gemini JSON • SessionStorage caching & rate-limit fallbacks',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Google Gemini API', 'Open-Meteo API', 'Vitest'],
      repoUrl: 'https://GitBranch.com/dubeyakshat2511-beep/VayuMitra-AI',
    },
    {
      title: 'VisionGuard',
      category: 'C++ / Systems',
      status: 'Core Build',
      summary:
        'Real-time computer vision fatigue, drowsiness, and perimeter intrusion monitor engineered in Modern C++17/20 with OpenCV and CMake alongside Python diagnostic fallbacks.',
      metrics: 'Low-latency local edge inference • Zero cloud dependency',
      stack: ['Modern C++', 'OpenCV', 'CMake', 'Python'],
      repoUrl: 'https://GitBranch.com/dubeyakshat2511-beep',
    },
    {
      title: 'Aurelius',
      category: 'AI Systems',
      status: 'Shipped',
      summary:
        'Personal accountability and habit-tracking web application featuring a LeetCode-style activity heatmap, Supabase backend, and real-time Gemini Multimodal Live voice coaching deployed on Vercel.',
      metrics: 'Real-time voice coaching • Full-stack Vercel deployment',
      stack: ['TypeScript', 'React', 'Supabase', 'Gemini Live API', 'Vercel'],
      repoUrl: 'https://GitBranch.com/dubeyakshat2511-beep',
    },
    {
      title: 'Automated Rural Attendance System',
      category: 'C++ / Systems',
      status: 'Smart India Hackathon',
      summary:
        'End-to-end system architecture and problem analysis for resilient, offline-capable automated attendance tracking tailored for rural educational environments.',
      metrics: 'System design & hardware-software integration architecture',
      stack: ['System Design', 'Embedded C++', 'Arduino IDE', 'DBMS'],
      repoUrl: 'https://GitBranch.com/dubeyakshat2511-beep',
    },
  ] as Project[],
  stack: [
    {
      group: 'LANGUAGES',
      items: ['Modern C++ (C++20/23)', 'C', 'Python', 'TypeScript', 'JavaScript', 'SQL'],
    },
    {
      group: 'AI / GENAI & VISION',
      items: ['Google Gemini API (@google/genai)', 'Google AI Studio', 'Structured JSON Generation', 'OpenCV', 'Ollama'],
    },
    {
      group: 'CS CORE & BACKEND',
      items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS', 'FastAPI', 'REST APIs'],
    },
    {
      group: 'DEV, TESTING & HARDWARE',
      items: ['Git & GitBranch', 'Vitest', 'VS Code', 'Arduino IDE', 'Linux / Vercel'],
    },
  ],
  credentials: [
    {
      title: 'Build a Website on Google Cloud Skill Badge',
      issuer: 'Google Cloud',
      year: 'Nov 2026',
      tag: 'CLOUD',
      detail: 'Hands-on cloud hosting, deployment, and web infrastructure badge on Google Cloud Skills Boost.',
      verifyUrl: 'https://www.cloudskillsboost.google/',
    },
    {
      title: 'Create Your First Gemini Enterprise Application',
      issuer: 'Google Cloud',
      year: 'Nov 2026',
      tag: 'AI / GENAI',
      detail: 'Built enterprise Generative AI workflows using Gemini models and structured outputs.',
      verifyUrl: 'https://www.cloudskillsboost.google/',
    },
    {
      title: 'Getting Started with Artificial Intelligence',
      issuer: 'IBM',
      year: '2026',
      tag: 'AI / GENAI',
      detail: 'Foundational certification covering AI architectures, machine learning workflows, and applied use cases.',
    },
    {
      title: 'Cybersecurity Job Analyst',
      issuer: 'TCS',
      year: '2026',
      tag: 'SECURITY',
      detail: 'Practical threat analysis, security operations, and defensive cybersecurity fundamentals.',
    },
  ] as Credential[],
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const { profile, projects, stack, credentials } = PORTFOLIO_DATA;

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 terminal-grid">
      {/* Top Terminal Navigation */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a
            href="#"
            className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-zinc-100"
          >
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span>
              <span className="text-emerald-400">~/</span>akshat
            </span>
          </a>

          <nav className="hidden items-center gap-6 font-mono text-xs text-zinc-400 sm:flex">
            <a href="#about" className="transition hover:text-emerald-400">
              ./about
            </a>
            <a href="#projects" className="transition hover:text-emerald-400">
              ./projects
            </a>
            <a href="#stack" className="transition hover:text-emerald-400">
              ./stack
            </a>
            <a href="#credentials" className="transition hover:text-emerald-400">
              ./certs
            </a>
            <a href="#education" className="transition hover:text-emerald-400">
              ./edu
            </a>
          </nav>

          <a
            href={profile.links.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>resume.pdf</span>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-24 px-4 py-14 sm:px-6 sm:py-20">
        {/* Hero Section */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 font-mono text-xs text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>status: open_to_sde1_and_ai_systems_roles</span>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-sm text-emerald-400">
              $ whoami --verbose
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {profile.name}
            </h1>
            <h2 className="font-mono text-lg font-medium text-sky-400 sm:text-xl">
              {profile.headline}
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {profile.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={profile.links.GitBranch}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 font-mono text-xs font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
            >
              <GitBranch className="h-4 w-4 text-emerald-400" />
              <span>GitBranch</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
            </a>

            <a
              href={profile.links.Briefcase}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 font-mono text-xs font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
            >
              <Briefcase className="h-4 w-4 text-sky-400" />
              <span>Briefcase</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
            </a>

            <a
              href={profile.links.x}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 font-mono text-xs font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
            >
              <Code2 className="h-4 w-4 text-zinc-300" />
              <span>@{profile.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
            </a>

            <span className="inline-flex items-center gap-1.5 px-2 font-mono text-xs text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-zinc-500" />
              {profile.location}
            </span>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="space-y-6 scroll-mt-24">
          <div>
            <p className="font-mono text-xs text-emerald-400">
              ~/profile $ cat about.md
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              About <span className="text-emerald-400">Me</span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-4 rounded-xl border border-zinc-800/90 bg-zinc-900/70 p-6 lg:col-span-2">
              {profile.aboutParagraphs.map((para, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {para}
                </p>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-zinc-900/70 p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
                <User className="h-4 w-4" />
                <span>quick_facts.json</span>
              </div>
              <dl className="space-y-3">
                {profile.highlights.map((item) => (
                  <div key={item.label} className="border-b border-zinc-800/80 pb-2.5 last:border-none last:pb-0">
                    <dt className="font-mono text-[11px] uppercase text-zinc-500">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-zinc-200">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-emerald-400">
                ~/builds $ projects.filter("{selectedCategory}")
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Featured <span className="text-emerald-400">Systems</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {(['All', 'AI Systems', 'C++ / Systems'] as Category[]).map(
                (category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-md border px-3 py-1.5 transition cursor-pointer ${
                      selectedCategory === category
                        ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                        : 'border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    {category}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.title}
                className="group flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-zinc-900/75 p-6 transition hover:border-emerald-500/40 hover:bg-zinc-900"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-400">
                      {project.category === 'AI Systems' ? (
                        <Layers className="h-3.5 w-3.5" />
                      ) : (
                        <Cpu className="h-3.5 w-3.5" />
                      )}
                      {project.category}
                    </span>

                    <span className="rounded border border-zinc-700/80 bg-zinc-800/80 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white group-hover:text-emerald-300 transition">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>

                  <p className="font-mono text-xs text-zinc-300">
                    &gt; {project.metrics}
                  </p>
                </div>

                <div className="mt-5 space-y-4 pt-4 border-t border-zinc-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 font-mono text-xs">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-emerald-400"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>source()</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sky-400 transition hover:text-sky-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>live_demo()</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Stack Section */}
        <section id="stack" className="space-y-6 scroll-mt-24">
          <div>
            <p className="font-mono text-xs text-emerald-400">
              ~/skills $ cat stack.env
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Technical <span className="text-sky-400">Stack</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stack.map((bucket) => (
              <div
                key={bucket.group}
                className="rounded-xl border border-zinc-800/90 bg-zinc-900/70 p-5 space-y-3"
              >
                <div className="font-mono text-xs font-semibold tracking-wider text-emerald-400">
                  {bucket.group}:
                </div>
                <div className="flex flex-wrap gap-2">
                  {bucket.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-200 transition hover:border-zinc-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Credentials & Training Section */}
        <section id="credentials" className="space-y-6 scroll-mt-24">
          <div>
            <p className="font-mono text-xs text-emerald-400">
              ~/achievements $ certs.list()
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Certifications & <span className="text-emerald-400">Training</span>
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {credentials.map((cred) => (
              <div
                key={cred.title}
                className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-zinc-900/70 p-5 space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="rounded border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-sky-300">
                      {cred.tag}
                    </span>
                    <span className="text-zinc-500">{cred.year}</span>
                  </div>

                  <h3 className="text-base font-semibold text-white">
                    {cred.title}
                  </h3>

                  <p className="font-mono text-xs text-emerald-400">
                    {cred.issuer}
                  </p>

                  <p className="text-xs leading-relaxed text-zinc-400">
                    {cred.detail}
                  </p>
                </div>

                {cred.verifyUrl ? (
                  <a
                    href={cred.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 transition hover:text-emerald-400"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    <span>verify()</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                    <Award className="h-3.5 w-3.5 text-zinc-500" />
                    <span>verified_record</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="space-y-4 scroll-mt-24">
          <p className="font-mono text-xs text-emerald-400">
            ~/education $ cat degree.json
          </p>
          <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/70 p-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Bachelor of Technology (B.Tech) — Computer Science & Engineering
                </h3>
                <p className="text-sm text-zinc-400">
                  Dr. A.P.J. Abdul Kalam Technical University (AKTU) • Kanpur, UP
                </p>
              </div>
              <span className="w-fit rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300">
                2024 – 2028
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-zinc-500 sm:flex-row sm:px-6">
          <span>
            © {new Date().getFullYear()} {profile.name} • Built with React, TypeScript & Tailwind
          </span>
          <span className="text-emerald-400/80">
            exit status 0
          </span>
        </div>
      </footer>
    </div>
  );
}
