import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Briefcase, Download, ExternalLink, FlaskConical, GraduationCap, Github, Languages, Linkedin, Mail, MapPin, Moon, Sun, ArrowUpRight, Menu, X } from "lucide-react";
import { certs, education, experience, japan, profile, projects, research, skills, stats, type Lang, type L } from "./data";

const UI = {
  nav: { about: { en: "About", ja: "自己紹介" }, japan: { en: "Japan", ja: "日本" }, projects: { en: "Projects", ja: "プロジェクト" }, journey: { en: "Journey", ja: "経歴" }, skills: { en: "Skills", ja: "スキル" }, certs: { en: "Certificates", ja: "資格" }, contact: { en: "Contact", ja: "連絡先" } },
  hello: { en: "Hi, I'm", ja: "はじめまして、" },
  hero: {
    en: "I build efficient, practical AI and full-stack software, and I'm preparing to bring it to Japan.",
    ja: "効率的で実用的なAIとソフトウェアを開発しています。日本でエンジニアとして働くことを目指しています。",
  },
  open: { en: "Open to roles in Japan and India · Graduating 2027", ja: "日本・インドでの就業を希望 ・ 2027年卒業予定" },
  cvEN: { en: "Resume (EN)", ja: "履歴書（英語）" },
  cvJP: { en: "履歴書 (JP)", ja: "履歴書（日本語）" },
  contactMe: { en: "Contact me", ja: "連絡する" },
  aboutT: { en: "About me", ja: "自己紹介" },
  about: {
    en: [
      "I'm a Computer Science (AI/ML) student at SRM University AP, graduating in 2027. I like turning an experiment into something that actually runs: a pruned language model, a route-safety map, a hospital booking system.",
      "I've worked on ETL pipelines during a Pentaho Data Integration internship, and I'm currently doing research on lightweight video anomaly detection. I hold AWS, Oracle Java SE 17 and Oracle Agentic AI certifications.",
    ],
    ja: [
      "SRM大学APでコンピュータサイエンス（AI・機械学習）を専攻し、2027年に卒業予定です。実験を「実際に動くもの」にすることが好きで、モデルの軽量化、経路の安全度マップ、医療予約システムなどを開発してきました。",
      "Pentaho Data Integrationのインターンでは、ETLパイプラインを経験。現在は軽量な動画異常検知の研究に取り組んでいます。AWS、Oracle Java SE 17、Oracle Agentic AIの資格を保有しています。",
    ],
  },
  japanT: { en: "Why Japan, and where I am with Japanese", ja: "なぜ日本か、そして日本語の現在地" },
  japanBody: {
    en: "My interest began in 7th grade, when a friend nicknamed me “Sushi”. It grew into a real love for Japanese food, culture and everyday life. What I admire most is the responsibility, discipline and mutual respect in Japanese workplaces. I want to build a long-term career there in AI and data engineering, and become part of the community.",
    ja: "中学生の頃、友人に「Sushi」とあだ名を付けられたことをきっかけに日本に興味を持ちました。食文化や生活を知るうちに、日本という国そのものに惹かれるようになりました。日本社会の責任感・規律・相手を思いやる姿勢に魅力を感じ、AI・データエンジニアリング分野で長く働きたいと考えています。",
  },
  done: { en: "Done", ja: "取得" },
  next: { en: "Next exam", ja: "次の試験" },
  goal: { en: "Goal", ja: "目標" },
  days: { en: "days to go", ja: "日後" },
  projectsT: { en: "Projects", ja: "プロジェクト" },
  projectsS: { en: "Things I built, each with the code on GitHub.", ja: "GitHubでコードを公開している作品です。" },
  fAll: { en: "All", ja: "すべて" },
  fAi: { en: "AI & ML", ja: "AI・機械学習" },
  fWeb: { en: "Web & Data", ja: "Web・データ" },
  verifyLink: { en: "Verify", ja: "認証を確認" },
  code: { en: "Code", ja: "コード" },
  demo: { en: "Live demo", ja: "デモ" },
  researchT: { en: "Research", ja: "研究" },
  journeyT: { en: "Experience & education", ja: "経歴・学歴" },
  skillsT: { en: "Skills", ja: "スキル" },
  certsT: { en: "Certifications", ja: "資格・認定" },
  verify: { en: "Verification ID", ja: "認証ID" },
  view: { en: "View certificate", ja: "証明書を見る" },
  contactT: { en: "Let's talk", ja: "お問い合わせ" },
  contactS: { en: "Open to internships and entry-level roles in AI, data and software engineering, in Japan or India.", ja: "AI・データ・ソフトウェア分野のインターンや新卒ポジションを、日本・インドで探しています。" },
  foot: { en: "Built with React, Tailwind and Framer Motion.", ja: "React・Tailwind・Framer Motionで制作。" },
};

const t = (x: L, lang: Lang) => x[lang];
const NAV = ["about", "japan", "projects", "journey", "skills", "certs", "contact"] as const;

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

function Section({ id, title, sub, children }: { id: string; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <Reveal>
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">{title}<span className="grad-text">.</span></h2>
        {sub && <p className="mt-2 max-w-2xl text-[hsl(var(--mfg))]">{sub}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function useDaysTo(iso: string) {
  return useMemo(() => Math.max(0, Math.ceil((new Date(iso + "T00:00:00+09:00").getTime() - Date.now()) / 86400000)), [iso]);
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => { try { return (localStorage.getItem("lang") as Lang) || "en"; } catch { return "en"; } });
  const [dark, setDark] = useState<boolean>(() => { try { return localStorage.getItem("theme") === "dark"; } catch { return false; } });
  const [open, setOpen] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [filter, setFilter] = useState<"all" | "ai" | "web">("all");
  const [imgErr, setImgErr] = useState(false);
  const days = useDaysTo(japan.n4.dateISO);

  useEffect(() => { document.documentElement.classList.toggle("dark", dark); try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* ignore */ } }, [dark]);
  useEffect(() => { document.documentElement.lang = lang; try { localStorage.setItem("lang", lang); } catch { /* ignore */ } }, [lang]);
  useEffect(() => { const id = setInterval(() => setRoleIdx((i) => (i + 1) % profile.roles.length), 2600); return () => clearInterval(id); }, []);

  const visibleResearch = research.filter((r) => !r.hidden);

  const shown = projects.filter((p) => filter === "all" || p.cat === filter);

  return (
    <div className="relative overflow-x-hidden">
      <ScrollBar />
      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[hsl(var(--line))] bg-[hsl(var(--bg)/0.8)] backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-2 font-bold">
            <span className="grad-bg grid h-8 w-8 place-items-center rounded-xl text-sm font-extrabold text-white">S</span>
            <span>{profile.short}</span>
          </a>
          <div className="hidden items-center gap-6 text-sm font-medium text-[hsl(var(--mfg))] lg:flex">
            {NAV.map((k) => <a key={k} href={`#${k}`} className="transition hover:text-brand">{t(UI.nav[k], lang)}</a>)}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === "en" ? "ja" : "en")} className="chip cursor-pointer gap-1 hover:border-brand" aria-label="Switch language"><Languages size={14} />{lang === "en" ? "日本語" : "EN"}</button>
            <button onClick={() => setDark(!dark)} className="chip cursor-pointer hover:border-brand" aria-label="Toggle theme">{dark ? <Sun size={14} /> : <Moon size={14} />}</button>
            <button onClick={() => setOpen(!open)} className="chip cursor-pointer lg:hidden" aria-label="Menu">{open ? <X size={14} /> : <Menu size={14} />}</button>
          </div>
        </nav>
        {open && (
          <div className="flex flex-col gap-3 border-t border-[hsl(var(--line))] px-5 py-4 text-sm lg:hidden">
            {NAV.map((k) => <a key={k} href={`#${k}`} onClick={() => setOpen(false)}>{t(UI.nav[k], lang)}</a>)}
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="dots relative pt-32 pb-20">
        <div className="pointer-events-none absolute -right-32 -top-20 h-[28rem] w-[28rem] rounded-full bg-brand/25 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-64 h-80 w-80 rounded-full bg-brand-soft/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.4fr_1fr]">
          <div>
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="chip border-brand/40 text-brand">{t(UI.open, lang)}</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
              {t(UI.hello, lang)} <span className="grad-text">{lang === "ja" ? profile.ja : profile.short}</span>
            </motion.h1>
            <div className="mono mt-4 h-8 text-lg text-[hsl(var(--mfg))]">
              {"<"}
              <AnimatePresence mode="wait">
                <motion.span key={roleIdx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="inline-block text-brand">
                  {t(profile.roles[roleIdx], lang)}
                </motion.span>
              </AnimatePresence>
              {" />"}
            </div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-5 max-w-xl text-lg text-[hsl(var(--mfg))]">{t(UI.hero, lang)}</motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-8 flex flex-wrap gap-3">
              <a href={profile.resumeEN} className="grad-bg inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:scale-[1.03]"><Download size={16} />{t(UI.cvEN, lang)}</a>
              <a href={profile.resumeJP} className="inline-flex items-center gap-2 rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"><Download size={16} />{t(UI.cvJP, lang)}</a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--line))] px-6 py-3 text-sm font-semibold transition hover:border-brand"><Mail size={16} />{t(UI.contactMe, lang)}</a>
            </motion.div>
            <div className="mt-8 flex gap-3 text-[hsl(var(--mfg))]">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="chip hover:border-brand"><Github size={16} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="chip hover:border-brand"><Linkedin size={16} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="chip hover:border-brand"><Mail size={16} /></a>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative mx-auto w-64 sm:w-72">
            <div className="grad-bg float aspect-square overflow-hidden rounded-[2rem] p-1 shadow-2xl shadow-brand/30">
              <div className="grid h-full w-full place-items-center rounded-[1.8rem] bg-[hsl(var(--card))]">
                {profile.photo && !imgErr ? <img src={profile.photo} alt={profile.name} onError={() => setImgErr(true)} className="h-full w-full rounded-[1.8rem] object-cover" /> : <span className="grad-text text-8xl font-extrabold">PS</span>}
              </div>
            </div>
            <div className="card absolute -left-6 bottom-6 px-4 py-2 text-xs font-semibold shadow-lg">AWS · Oracle · Java 17</div>
            <div className="card absolute -right-4 -top-3 px-4 py-2 text-xs font-semibold shadow-lg">日本語 N5 → N4</div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" title={t(UI.aboutT, lang)}>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal className="space-y-4 text-[hsl(var(--mfg))]">{UI.about[lang].map((p) => <p key={p} className="leading-relaxed">{p}</p>)}
            <p className="flex items-center gap-2 pt-2 text-sm"><MapPin size={14} className="text-brand" />{t(profile.location, lang)}</p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.v} delay={i * 0.06}><div className="card p-5 text-center"><div className="grad-text text-3xl font-extrabold">{s.v}</div><div className="mt-1 text-xs text-[hsl(var(--mfg))]">{t(s.l, lang)}</div></div></Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* JAPAN */}
      <Section id="japan" title={t(UI.japanT, lang)}>
        <div className="grid gap-8 md:grid-cols-2">
          <Reveal><p className="leading-relaxed text-[hsl(var(--mfg))]">{t(UI.japanBody, lang)}</p></Reveal>
          <Reveal delay={0.1}>
            <div className="card space-y-5 p-6">
              <Step state="done" label={japan.n5.exam} meta={`${t(japan.n5.date, lang)} · ${t(UI.done, lang)}`} />
              <Step state="next" label={japan.n4.exam} meta={`${t(japan.n4.date, lang)} · ${days} ${t(UI.days, lang)}`} />
              <Step state="goal" label="N3" meta={t(japan.n3Goal, lang)} />
              <div className="h-2 overflow-hidden rounded-full bg-[hsl(var(--muted))]"><motion.div initial={{ width: 0 }} whileInView={{ width: "36%" }} viewport={{ once: true }} transition={{ duration: 1.1 }} className="grad-bg h-full rounded-full" /></div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" title={t(UI.projectsT, lang)} sub={t(UI.projectsS, lang)}>
        <div className="mb-8 flex flex-wrap gap-2">
          {([["all", UI.fAll], ["ai", UI.fAi], ["web", UI.fWeb]] as const).map(([k, lbl]) => (
            <button key={k} onClick={() => setFilter(k)} className={`chip cursor-pointer transition ${filter === k ? "!bg-brand !border-brand !text-white shadow-md shadow-brand/30" : "hover:border-brand"}`}>{t(lbl, lang)}</button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {shown.map((p, i) => (
            <motion.article layout key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: (i % 2) * 0.06 }} className="card flex h-full flex-col p-6">
                <div className="flex items-center justify-between text-xs"><span className="chip border-brand/30 text-brand">{t(p.tag, lang)}</span><span className="mono text-[hsl(var(--mfg))]">{p.year}</span></div>
                <h3 className="mt-4 text-xl font-bold">{t(p.title, lang)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--mfg))]">{t(p.blurb, lang)}</p>
                <ul className="mt-4 space-y-1.5 text-sm">{p.points.map((pt) => <li key={pt.en} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span>{t(pt, lang)}</span></li>)}</ul>
                <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                <div className="mt-auto flex gap-4 pt-5 text-sm font-semibold">
                  <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-brand hover:underline"><Github size={15} />{t(UI.code, lang)}<ArrowUpRight size={14} /></a>
                  {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-brand hover:underline"><ExternalLink size={15} />{t(UI.demo, lang)}</a>}
                </div>
            </motion.article>
          ))}
        </div>
        {visibleResearch.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold"><FlaskConical size={20} className="text-brand" />{t(UI.researchT, lang)}</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {visibleResearch.map((r) => (
                <Reveal key={r.title.en}><div className="card p-5"><span className="chip border-brand/30 text-brand">{t(r.status, lang)}</span><h4 className="mt-3 font-bold">{t(r.title, lang)}</h4><p className="mt-1 text-sm text-[hsl(var(--mfg))]">{t(r.body, lang)}</p></div></Reveal>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* JOURNEY */}
      <Section id="journey" title={t(UI.journeyT, lang)}>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            {experience.map((e) => (
              <Reveal key={e.role.en}><div className="card p-6"><div className="flex items-center gap-2 text-sm text-brand"><Briefcase size={16} />{t(e.when, lang)}</div><h3 className="mt-2 font-bold">{t(e.role, lang)}</h3><div className="text-sm text-[hsl(var(--mfg))]">{e.org}</div>
                <ul className="mt-3 space-y-1.5 text-sm">{e.points.map((pt) => <li key={pt.en} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{t(pt, lang)}</li>)}</ul></div></Reveal>
            ))}
          </div>
          <div className="space-y-4">
            {education.map((e) => (
              <Reveal key={e.when}><div className="card flex items-start justify-between gap-4 p-5"><div><div className="flex items-center gap-2 text-sm text-brand"><GraduationCap size={16} />{e.when}</div><h3 className="mt-1 font-bold">{t(e.title, lang)}</h3><div className="text-sm text-[hsl(var(--mfg))]">{e.org}</div></div><span className="grad-text whitespace-nowrap font-extrabold">{e.score}</span></div></Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" title={t(UI.skillsT, lang)}>
        <div className="grid gap-4 md:grid-cols-2">
          {skills.map((g, i) => (
            <Reveal key={g.group.en} delay={(i % 2) * 0.06}><div className="card p-5"><h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-brand">{t(g.group, lang)}</h3><div className="flex flex-wrap gap-2">{g.items.map((s) => <span key={s} className="chip">{s}</span>)}</div></div></Reveal>
          ))}
        </div>
      </Section>

      {/* CERTS */}
      <Section id="certs" title={t(UI.certsT, lang)}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {certs.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 0.06}>
              <div className="card flex h-full flex-col p-5">
                <Award className="text-brand" size={22} />
                <h3 className="mt-3 font-bold leading-snug">{c.name}</h3>
                <div className="mt-1 text-sm text-[hsl(var(--mfg))]">{c.org}{c.when && ` · ${c.when}`}</div>
                {c.id && <div className="mono mt-3 break-all text-[11px] text-[hsl(var(--mfg))]">{t(UI.verify, lang)}: {c.id}</div>}
                <div className="mt-auto flex gap-4 pt-3 text-sm font-semibold">
                  {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-brand hover:underline">{t(UI.verifyLink, lang)}<ArrowUpRight size={14} /></a>}
                  {c.file && <a href={c.file} target="_blank" rel="noreferrer" className="text-brand hover:underline">{t(UI.view, lang)} →</a>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title={t(UI.contactT, lang)} sub={t(UI.contactS, lang)}>
        <Reveal>
          <div className="card grid gap-4 p-6 sm:grid-cols-3">
            <Contact icon={<Mail size={18} />} label="Email" href={`mailto:${profile.email}`} text={profile.email} />
            <Contact icon={<Linkedin size={18} />} label="LinkedIn" href={profile.linkedin} text="linkedin.com/in/hema-naga-sudarshan" />
            <Contact icon={<Github size={18} />} label="GitHub" href={profile.github} text="github.com/Sudarshanphn" />
          </div>
        </Reveal>
      </Section>

      <footer className="border-t border-[hsl(var(--line))] py-8 text-center text-sm text-[hsl(var(--mfg))]">
        © {new Date().getFullYear()} {profile.name} · {t(UI.foot, lang)}
      </footer>
    </div>
  );
}

function ScrollBar() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => { const h = document.documentElement.scrollHeight - window.innerHeight; setP(h > 0 ? (window.scrollY / h) * 100 : 0); };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <div className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent"><div className="grad-bg h-full transition-[width] duration-75" style={{ width: `${p}%` }} /></div>;
}

function Step({ state, label, meta }: { state: "done" | "next" | "goal"; label: string; meta: string }) {
  const dot = state === "done" ? "grad-bg" : state === "next" ? "border-2 border-brand bg-[hsl(var(--card))]" : "border-2 border-dashed border-[hsl(var(--line))]";
  return (
    <div className="flex items-center gap-4">
      <span className={`h-4 w-4 shrink-0 rounded-full ${dot}`} />
      <div><div className="font-bold">{label}</div><div className="text-sm text-[hsl(var(--mfg))]">{meta}</div></div>
    </div>
  );
}

function Contact({ icon, label, href, text }: { icon: React.ReactNode; label: string; href: string; text: string }) {
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-[hsl(var(--muted))]">
      <span className="grad-bg grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white">{icon}</span>
      <span className="min-w-0"><span className="block text-xs text-[hsl(var(--mfg))]">{label}</span><span className="block truncate text-sm font-semibold group-hover:text-brand">{text}</span></span>
    </a>
  );
}
