import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Bell,
  Check,
  ChevronDown,
  CircleDashed,
  Clock3,
  DollarSign,
  LayoutGrid,
  Menu,
  MessageSquareText,
  Play,
  Settings,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';

const featureCards = [
  {
    icon: TrendingUp,
    title: 'Automate Follow-ups',
    desc: 'Never miss a follow-up with smart automation.',
  },
  {
    icon: Target,
    title: 'Quality Better Leads',
    desc: 'Focus on high-intent leads that convert.',
  },
  {
    icon: BarChart3,
    title: 'Manage Pipeline',
    desc: 'Get real-time visibility of your entire pipeline.',
  },
];

const stats = [
  { label: 'New Leads', value: '1,248', change: '+15.3%', tone: 'text-emerald-600' },
  { label: 'Qualified Leads', value: '642', change: '+12.5%', tone: 'text-emerald-600' },
  { label: 'Deals Won', value: '98', change: '+20.1%', tone: 'text-emerald-600' },
  { label: 'Revenue', value: '$128,430', change: '+18.7%', tone: 'text-emerald-600' },
];

const pipeline = [
  { name: 'New', value: 320 },
  { name: 'Contacted', value: 210 },
  { name: 'Qualified', value: 160 },
  { name: 'Proposal', value: 86 },
  { name: 'Won', value: 98 },
];

const reminders = [
  { text: 'Follow-up email sent to Acme Corp.', time: '2m ago' },
  { text: 'Call with Jane Cooper', time: '12:30 PM' },
  { text: 'Deal moved to Proposal', time: '3:00 PM' },
  { text: 'Send proposal to TechHive', time: '10:00 AM' },
];

const testimonials = [
  {
    quote: 'The automation and insights have saved our countless hours and helped us close more deals faster.',
    name: 'Michael Lee',
    role: 'Sales Manager, TechHive',
    accent: 'bg-sky-100 text-sky-700',
  },
  {
    quote: 'A must-have tool for any sales team looking to scale efficiently.',
    name: 'Priya Sharma',
    role: 'VP of Sales, InnovateX',
    accent: 'bg-violet-100 text-violet-700',
  },
  {
    quote: 'The pipeline visibility and reporting are top-notch. Highly recommended!',
    name: 'David Kim',
    role: 'Sales Director, Globallify',
    accent: 'bg-emerald-100 text-emerald-700',
  },
];

const brands = ['Acme Corp', 'techwave', 'innovateX', 'Globallify', 'NextGen', 'CloudSoft'];

export default function SalesPage() {
  return (
    <div className="min-h-screen bg-[#edf3f8] text-slate-900 antialiased">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="mx-auto max-w-[1200px] px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid place-items-center h-8 w-8 rounded-lg bg-blue-600 text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="text-lg font-semibold">
              YourBrand
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
            <a href="#" className="hover:text-blue-600">Product</a>
            <a href="#" className="hover:text-blue-600">Solutions</a>
            <a href="#" className="hover:text-blue-600">Resources</a>
            <a href="#" className="hover:text-blue-600">Pricing</a>
            <a href="#" className="hover:text-blue-600">About</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm font-semibold text-slate-700 hover:text-blue-600">Log in</button>
            <button
              onClick={() => window.location.href = '/#contact'}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700"
            >
              Connect Now
            </button>
          </div>

          <button className="md:hidden text-slate-700 p-2" aria-label="Toggle menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-6 py-10">
        <section className="grid gap-8 lg:grid-cols-[420px_1fr] items-start pb-8">
          <div className="pt-4">
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 shadow-sm">
              <TrendingUp className="h-7 w-7" />
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight text-slate-900">Sales</h1>
            <p className="mt-5 text-2xl font-medium text-slate-700 leading-snug">
              Sales teams spend too much time updating CRM instead of selling.
            </p>
            <p className="mt-4 text-lg font-medium text-blue-600 leading-relaxed">
              We automate follow-ups, lead qualification and pipeline management.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => window.location.href = '/#contact'}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all active:scale-[0.98]"
              >
                Connect Now <ArrowRight className="h-4 w-4" />
              </button>
              <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-600/30 bg-white px-6 py-3.5 text-base font-semibold text-blue-600 hover:bg-blue-50 transition-all active:scale-[0.98] shadow-sm">
                See How It Works
                <span className="grid place-items-center h-5 w-5 rounded-full bg-blue-600 text-white">
                  <Play className="h-2.5 w-2.5 fill-current" />
                </span>
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-500">
              <span className="grid place-items-center h-4 w-4 rounded-full bg-blue-100 text-blue-600">
                <Check className="h-2.5 w-2.5 stroke-[3]" />
              </span>
              Trusted by 500+ sales teams worldwide
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-3 shadow-[0_20px_40px_rgba(15,23,42,0.08)]">
            <div className="flex overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
              <div className="hidden sm:flex w-32 flex-col gap-2 bg-[#0f172a] p-3 text-white">
                <div className="mb-3 grid place-items-center h-9 w-9 rounded-lg bg-white/10 text-blue-300">
                  <TrendingUp className="h-4 w-4" />
                </div>

                <button className="flex items-center gap-2 rounded-lg bg-blue-500/20 px-2.5 py-2 text-left text-xs font-semibold text-blue-200">
                  <LayoutGrid className="h-3.5 w-3.5" /> Overview
                </button>
                <button className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-300 hover:bg-white/5">
                  <BarChart3 className="h-3.5 w-3.5" /> Sales
                </button>
                <button className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-300 hover:bg-white/5">
                  <DollarSign className="h-3.5 w-3.5" /> Revenue
                </button>
                <button className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-300 hover:bg-white/5">
                  <Bell className="h-3.5 w-3.5" /> Alerts
                </button>
                <button className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-300 hover:bg-white/5 mt-auto">
                  <Settings className="h-3.5 w-3.5" /> Settings
                </button>
              </div>

              <div className="flex-1 bg-white p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Sales Overview</h2>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-600">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    This Month
                    <ChevronDown className="h-3.5 w-3.5" />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <div className="text-xs font-medium text-slate-500">{stat.label}</div>
                      <div className="mt-2 flex items-end justify-between gap-2">
                        <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                        <div className={`text-[11px] font-semibold ${stat.tone}`}>{stat.change}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="font-semibold text-slate-800">Pipeline Stages</div>
                    </div>
                    <div className="space-y-3">
                      {pipeline.map((stage) => (
                        <div key={stage.name} className="flex items-center gap-3">
                          <div className="w-20 text-xs font-medium text-slate-500">{stage.name}</div>
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                            <div
                              className="h-full rounded-full bg-sky-500"
                              style={{ width: `${(stage.value / 320) * 100}%` }}
                            />
                          </div>
                          <div className="w-10 text-right text-xs font-semibold text-slate-700">{stage.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <div className="mb-2 text-xs font-medium text-slate-500">Recent Activities</div>
                      <div className="space-y-2">
                        {reminders.slice(0, 2).map((item) => (
                          <div key={item.text} className="flex items-start justify-between gap-3 text-xs text-slate-600">
                            <div className="flex items-start gap-2">
                              <span className="mt-0.5 h-2 w-2 rounded-full bg-blue-500" />
                              <span>{item.text}</span>
                            </div>
                            <span className="whitespace-nowrap text-[10px] text-slate-400">{item.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <div className="mb-2 text-xs font-medium text-slate-500">Tasks Due Today</div>
                      <div className="space-y-2">
                        {reminders.slice(2).map((item) => (
                          <div key={item.text} className="flex items-start justify-between gap-3 text-xs text-slate-600">
                            <div className="flex items-start gap-2">
                              <span className="mt-0.5 h-2 w-2 rounded-full bg-amber-500" />
                              <span>{item.text}</span>
                            </div>
                            <span className="whitespace-nowrap text-[10px] text-slate-400">{item.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-3 md:grid-cols-3 py-3">
          {featureCards.map((card) => (
            <div
              key={card.title}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <card.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{card.desc}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-12 rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
              Case Study
            </div>
            <h2 className="mt-4 text-3xl font-bold text-slate-900">How Acme Corp Increased Revenue by 35%</h2>
            <p className="mt-3 text-lg text-slate-600">Acme automated their follow-ups and pipeline management with YourBrand and saw a significant increase in conversions within 3 months.</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[420px_1fr] items-center">
            <div>
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="text-3xl font-bold text-slate-900">35%</div>
                  <div className="mt-1 text-xs text-slate-500">Increase in Revenue</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="text-3xl font-bold text-slate-900">28%</div>
                  <div className="mt-1 text-xs text-slate-500">More Deals Closed</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="text-3xl font-bold text-slate-900">15h</div>
                  <div className="mt-1 text-xs text-slate-500">Saved per Rep/Week</div>
                </div>
              </div>

              <button className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-blue-600">
                Read Full Case Study <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-4 flex items-center justify-between">
                <div className="text-sm font-medium text-slate-500">Revenue</div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-blue-500" /> Before YourBrand</span>
                  <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-sky-300" /> After YourBrand</span>
                </div>
              </div>

              <div className="relative h-52 overflow-hidden rounded-xl bg-gradient-to-br from-white to-sky-50 p-4">
                <div className="absolute inset-x-0 bottom-0 top-0 flex items-end justify-between gap-2 px-4 py-3">
                  {[30, 35, 38, 42, 50, 60, 52, 68, 75, 82].map((height, idx) => (
                    <div key={idx} className="flex-1 rounded-t-lg bg-sky-200/60" style={{ height: `${height}%` }} />
                  ))}
                </div>
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                  <path d="M0 160 C60 120, 90 140, 140 110 S220 70, 260 90 S340 60, 390 80 S440 40, 500 30" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900">Loved by Sales Teams Worldwide</h2>
            <p className="mt-3 text-lg text-slate-600">Join 500+ sales teams already growing with YourBrand.</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((person) => (
              <div key={person.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className={`grid h-10 w-10 place-items-center rounded-full ${person.accent} text-sm font-bold`}>
                    {person.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800">{person.name}</div>
                    <div className="text-xs text-slate-500">{person.role}</div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-600">“{person.quote}”</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-5 text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Trusted by growing sales teams
          </div>
          <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2 lg:grid-cols-6">
            {brands.map((brand) => (
              <div key={brand} className="flex items-center justify-center rounded-xl bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-600">
                {brand}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
