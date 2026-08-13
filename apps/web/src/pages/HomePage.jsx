import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Workflow, TrendingUp, Menu, X, CheckCircle2, Mail, Sparkles, Headphones, Users, Wallet, Megaphone, Ear, Search, PenTool, BarChart3 } from 'lucide-react';
const HERO = 'https://images.hostinger.com/4a5ba355-720c-4bab-88f4-518ec2dda61e.png';
const NAV = [{
  label: 'Problems We Solve',
  href: '#services'
}, {
  label: 'Solutions',
  href: '#approach'
}, {
  label: 'Case Studies',
  href: '#results'
}, {
  label: 'About',
  href: '#contact'
}];
const SERVICES = [{
  icon: Megaphone,
  title: 'Marketing',
  problem: "Marketing generates leads but can't prove ROI.",
  solution: 'We build attribution dashboards, automate reporting and optimize campaigns.',
  href: '/marketing'
}, {
  icon: Wallet,
  title: 'Finance',
  problem: 'Invoices. Collections. Reports. Approvals.',
  solution: 'Automate finance operations without replacing existing software.',
  href: '/finance'
}, {
  icon: Headphones,
  title: 'Customer Support',
  problem: 'Support teams answer the same questions repeatedly.',
  solution: 'We deploy AI assistants that resolve routine requests instantly.',
  href: '/support'
}, {
  icon: Users,
  title: 'Leadership',
  problem: "Founders don't know what's happening until month-end.",
  solution: 'We create live dashboards that combine sales, finance and operations.',
  href: '/leadership'
}, {
  icon: Workflow,
  title: 'Operations',
  problem: 'Manual approvals. Emails. Excel sheets. Repeated work.',
  solution: 'We automate workflows across departments.',
  href: '/operations'
}, {
  icon: TrendingUp,
  title: 'Sales',
  problem: 'Sales team spends too much time updating CRM instead of selling.',
  solution: 'We automate follow-ups, lead qualification and pipeline management.',
  href: '/sales'
}];
const APPROACH = [{
  n: '01',
  icon: Ear,
  title: 'We Listen',
  body: 'We spend time understanding how your business actually operates.'
}, {
  n: '02',
  icon: Search,
  title: 'We Find Bottlenecks',
  body: 'We identify where time, money or opportunities are being lost.'
}, {
  n: '03',
  icon: PenTool,
  title: 'We Design relevant AI Solutions',
  body: "We build what's required - Automations. Dashboards. AI agents. Integrations."
}, {
  n: '04',
  icon: BarChart3,
  title: 'We Measure',
  body: 'Every deployment has success metrics.'
}];
const SLOWDOWNS = ['My sales team isn\u2019t productive', 'Reporting takes forever', 'Too much manual work', 'Customer support is overloaded', 'We need dashboards', "We don't know where AI fits", 'Something else'];
const CASES = [{
  img: 'https://images.hostinger.com/8a596e88-2234-409b-bfc4-92678001d753.png',
  name: 'Elena Rowe',
  role: 'COO, B2B SaaS scale-up',
  quote: 'Lisin.ai cut our reporting cycle from three days to under an hour. The team finally spends time on decisions, not spreadsheets.',
  metric: '3 days to 1 hour'
}, {
  img: 'https://images.hostinger.com/f3c7f57c-2ad9-41ee-bbbd-700ee10398a9.png',
  name: 'Arjun Mehta',
  role: 'Founder, logistics startup',
  quote: 'They deployed a support agent that resolves 60% of tickets on its own. Our CSAT went up, not down. Rare with AI.',
  metric: '60% tickets auto-resolved'
}, {
  img: 'https://images.hostinger.com/808bf0ca-3662-49fb-82bf-a8354864328c.png',
  name: 'Marcus Bell',
  role: 'VP Operations, manufacturing',
  quote: 'No hype, just results. They rebuilt our order workflow and gave leadership a dashboard we actually trust.',
  metric: '32% faster order cycle'
}];
const LOGOS = [{
  name: 'Zomato',
  color: '#E23744'
}, {
  name: 'Great Learning',
  color: '#0056D2'
}, {
  name: 'Bambrew',
  color: '#2E7D32'
}, {
  name: 'Tickertape',
  color: '#FF5A00'
}];
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/85 backdrop-blur-md border-b border-border' : 'bg-transparent'}`}>
            <div className="mx-auto max-w-[80rem] px-6 h-16 flex items-center justify-between">
                <a href="#top" className="font-display text-xl font-700 tracking-tight flex items-center gap-2 rounded-full bg-slate-200/90 px-3 py-1.5">
                    <span className="grid place-items-center h-8 w-8 rounded-lg bg-[hsl(var(--accent))] text-white">
                        <Sparkles className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                    <span className="text-slate-900">Lisin<span className="text-[hsl(var(--accent))]">.ai</span></span>
                </a>
                <nav className="hidden md:flex items-center gap-8">
                    {NAV.map(n => <a key={n.href} href={n.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">{n.label}</a>)}
                    <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"><ArrowRight className="h-3.5 w-3.5" />Book a Call</a>
                </nav>
                <button className="md:hidden text-foreground" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
                    {open ? <X /> : <Menu />}
                </button>
            </div>
            {open && <div className="md:hidden bg-background border-b border-border px-6 py-4 flex flex-col gap-4">
                    {NAV.map(n => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-sm font-medium text-muted-foreground">{n.label}</a>)}
                    <a href="#contact" onClick={() => setOpen(false)} className="rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground">Book a call</a>
                </div>}
        </header>;
}
const fade = {
  hidden: {
    opacity: 0,
    y: 24
  },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};
function Reveal({
  children,
  i = 0,
  className = ''
}) {
  return <motion.div variants={fade} custom={i} initial="hidden" whileInView="show" viewport={{
    once: true,
    margin: '-60px'
  }} className={className}>
            {children}
        </motion.div>;
}
const HomePage = () => {
  useEffect(() => {
    if (window.location.hash === '#contact') {
      const scrollToContact = () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      requestAnimationFrame(scrollToContact);
      setTimeout(scrollToContact, 150);
    }
  }, []);

  return <div id="top" className="min-h-screen bg-background text-foreground antialiased">
            <Navbar />

            {/* Hero */}
            <section className="relative min-h-[100dvh] flex items-center pt-16 overflow-hidden">
                <div className="absolute inset-0">
                    <img src={HERO} alt="Executive workspace at dusk" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[hsl(222_47%_8%/0.94)] via-[hsl(222_47%_10%/0.82)] to-[hsl(222_47%_10%/0.45)]" />
                </div>
                <div className="relative mx-auto max-w-[80rem] px-6 w-full">
                    <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1]
        }} className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur"><span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--accent))]"></span>AI that's Easy to use, Practical &amp; Integrated into your system</span>
                        <h1 className="font-display mt-6 text-4xl sm:text-5xl lg:text-6xl font-700 leading-[1.05] tracking-tight text-white">Your business revenue has bottlenecks.&nbsp;<br />We find them.&nbsp;<span style={{
              color: "rgb(56, 185, 250)",
              fontSize: "3.75rem",
              fontWeight: "inherit",
              letterSpacing: "-0.025em",
              caretColor: "currentcolor"
            }}>And fix using AI.</span></h1>
                        <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-xl">No hype. No unnecessary complexity.&nbsp;<br />No need to change everything.&nbsp;<br /></p>
                        <div className="mt-9 flex flex-wrap gap-4">
                            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--accent))] px-7 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-all active:scale-[0.98]"><ArrowRight className="h-4 w-4" />Connect Now</a>
                            <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors">Explore Solutions</a>
                        </div>
                        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/60">
                            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[hsl(200_95%_60%)]" /> Live results in weeks</span>
                            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[hsl(200_95%_60%)]" /> Integrated with your stack</span>
                            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[hsl(200_95%_60%)]" />Functional SME oversight</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Logo marquee */}
            <section className="border-y border-border bg-secondary/50 py-6 overflow-hidden">
                <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground mb-5">Team WHO BUILT ComPanies Like</p>
                <div className="relative flex overflow-hidden">
                    <div className="flex animate-marquee whitespace-nowrap">
                        {[...LOGOS, ...LOGOS, ...LOGOS].map((l, i) => <span key={i} className="font-display text-2xl font-700 mx-10" style={{
            color: l.color,
            opacity: 0.75
          }}>{l.name}</span>)}
                    </div>
                </div>
            </section>

            {/* Services */}
            <section id="services" className="py-24 lg:py-32">
                <div className="mx-auto max-w-[80rem] px-6">
                    <Reveal>
                        <div className="max-w-2xl">
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[hsl(var(--accent))]">Problems We Solve</p>
                            <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl font-700 tracking-tight">Practical AI for areas where business loses money every day</h2>
                            <p className="mt-5 text-lg text-muted-foreground">We don't completely change the way you work. We focus on the important metrics that move the needle - integrating AI into existing processes for scale.</p>
                        </div>
                    </Reveal>
                    <div className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3 rounded-2xl overflow-hidden border border-border">
                        {SERVICES.map((s, i) => <Reveal key={s.title} i={i % 3}>
                                <Link to={s.href} className="group block h-full bg-card p-8 transition-colors hover:bg-secondary/50">
                                    <div className="flex items-center justify-between">
                                      <div className="grid place-items-center h-12 w-12 rounded-xl bg-[hsl(200_95%_45%/0.1)] text-[hsl(var(--accent))] transition-transform group-hover:-translate-y-0.5">
                                          <s.icon className="h-6 w-6" strokeWidth={1.8} />
                                      </div>
                                    </div>
                                    <h3 className="font-display mt-5 text-lg font-600 group-hover:text-[hsl(var(--accent))] transition-colors">{s.title}</h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-foreground/80">{s.problem}</p>
                                    <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--accent))] font-medium">{s.solution}</p>
                                </Link>
                            </Reveal>)}
                    </div>
                </div>
            </section>

            {/* Approach */}
            <section id="approach" className="py-24 lg:py-32">
                <div className="mx-auto max-w-[80rem] px-6">
                    <Reveal>
                        <div className="max-w-2xl">
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[hsl(var(--accent))]">How it works</p>
                            <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl font-700 tracking-tight">Not everything needs AI. We recommend only what creates measurable ROI.</h2>
                        </div>
                    </Reveal>
                    <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                        {APPROACH.map((a, i) => <Reveal key={a.n} i={i}>
                                <div className="relative">
                                    <div className="flex items-center gap-3">
                                        <span className="grid place-items-center h-11 w-11 rounded-xl bg-[hsl(200_95%_45%/0.1)] text-[hsl(var(--accent))]"><a.icon className="h-5 w-5" strokeWidth={1.8} /></span>
                                        <span className="font-display text-sm font-600 uppercase tracking-[0.18em] text-muted-foreground">Step {a.n.replace(/^0/, '')}</span>
                                    </div>
                                    <h3 className="font-display mt-4 text-xl font-600">{a.title}</h3>
                                    <p className="mt-3 text-muted-foreground leading-relaxed">{a.body}</p>
                                </div>
                            </Reveal>)}
                    </div>
                </div>
            </section>

            {/* Case studies */}
            <section id="results" className="bg-secondary/40 py-24 lg:py-32 border-y border-border">
                <div className="mx-auto max-w-[80rem] px-6">
                    <Reveal>
                        <div className="max-w-2xl">
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[hsl(var(--accent))]">Case studies</p>
                            <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl font-700 tracking-tight">Real teams. Fast deployment. Measurable Impact.</h2>
                        </div>
                    </Reveal>
                    <div className="mt-14 grid gap-8 lg:grid-cols-3">
                        {CASES.map((c, i) => <Reveal key={c.name} i={i}>
                                <figure className="h-full flex flex-col rounded-2xl bg-card border border-border overflow-hidden">
                                    <div className="p-8 flex-1">
                                        <p className="inline-flex items-center gap-2 rounded-full bg-[hsl(200_95%_45%/0.1)] px-3 py-1 text-xs font-semibold text-[hsl(var(--accent))]">
                                            <TrendingUp className="h-3.5 w-3.5" /> {c.metric}
                                        </p>
                                        <blockquote className="mt-5 text-[15px] leading-relaxed text-foreground/90">“{c.quote}”</blockquote>
                                    </div>
                                    <figcaption className="flex items-center gap-3 border-t border-border p-6">
                                        <img src={c.img} alt={c.name} className="h-11 w-11 rounded-full object-cover" />
                                        <div>
                                            <p className="text-sm font-semibold">{c.name}</p>
                                            <p className="text-xs text-muted-foreground">{c.role}</p>
                                        </div>
                                    </figcaption>
                                </figure>
                            </Reveal>)}
                    </div>
                </div>
            </section>

            {/* CTA / contact */}
            <section id="contact" className="py-24 lg:py-32">
                <div className="mx-auto max-w-[80rem] px-6">
                    <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 sm:px-16 sm:py-20 text-primary-foreground">
                        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[hsl(200_95%_45%/0.25)] blur-3xl" />
                        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
                            <div>
                                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-700 tracking-tight">What's slowing your business today ?</h2>
                                <p className="mt-5 text-lg text-white/70">Book a 30-minute call. We'll map the highest-leverage opportunities where AI can make impact in your operation.</p>
                                <div className="mt-9 flex flex-wrap gap-4">
                                    <a href="mailto:hello@lisin.ai" className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--accent))] px-7 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-all active:scale-[0.98]"><Mail className="h-4 w-4" /> Book a call</a>
                                    <a href="mailto:hello@lisin.ai" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
                                        hello@lisin.ai
                                    </a>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                {SLOWDOWNS.map(s => <a key={s} href={`mailto:hello@lisin.ai?subject=${encodeURIComponent(s)}`} className="group flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-left text-base font-medium text-white transition-all hover:border-[hsl(var(--accent))] hover:bg-white/10 active:scale-[0.99]">
                                        <span>{s}</span>
                                        <ArrowRight className="h-4 w-4 shrink-0 text-white/50 transition-all group-hover:translate-x-1 group-hover:text-[hsl(var(--accent))]" />
                                    </a>)}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border py-12">
                <div className="mx-auto max-w-[80rem] px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <a href="#top" className="font-display text-lg font-700 flex items-center gap-2">
                        <span className="grid place-items-center h-7 w-7 rounded-lg bg-[hsl(var(--accent))] text-white">
                            <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} />
                        </span>
                        Lisin<span className="text-[hsl(var(--accent))]">.ai</span>
                    </a>
                    <nav className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                        {NAV.map(n => <a key={n.href} href={n.href} className="hover:text-foreground transition-colors">{n.label}</a>)}
                        <a href="mailto:hello@lisin.ai" className="hover:text-foreground transition-colors">Contact</a>
                    </nav>
                    <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Lisin.ai</p>
                </div>
            </footer>
        </div>;
};
export default HomePage;