import React, { useState } from 'react';
import { 
  Users, 
  ArrowRight, 
  Play, 
  TrendingUp, 
  PieChart as PieIcon, 
  Bell, 
  BarChart3, 
  DollarSign, 
  Box, 
  ShieldCheck, 
  LayoutGrid, 
  FileSpreadsheet, 
  Target, 
  Settings, 
  Check,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
} from 'recharts';
import Navbar from '../components/Navbar';
import BrandLogosBar from '../components/BrandLogosBar';
import DemoModal from '../components/DemoModal';
import { Link } from 'react-router-dom';

export default function LeadershipPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  const caseStudyData = [
    { month: 'Month 1', before: 18, after: 22 },
    { month: 'Month 2', before: 26, after: 31 },
    { month: 'Month 3', before: 33, after: 42 },
    { month: 'Month 4', before: 41, after: 55 },
    { month: 'Month 5', before: 48, after: 67 },
    { month: 'Month 6', before: 54, after: 78 },
  ];

  const testimonials = [
    {
      quote: 'YourBrand gives us the clarity we need to align team goals and execute with confidence.',
      name: 'Sarah Johnson',
      title: 'VP of Strategy, Acme Corp',
      initials: 'SJ',
      accent: 'bg-violet-100 text-violet-700',
    },
    {
      quote: 'The real-time insights help us make better decisions and stay focused on what drives impact.',
      name: 'Michael Lee',
      title: 'COO, TechWave',
      initials: 'ML',
      accent: 'bg-sky-100 text-sky-700',
    },
    {
      quote: 'We’ve seen a significant improvement in goal achievement and team accountability.',
      name: 'Priya Sharma',
      title: 'CEO, InnovateX',
      initials: 'PS',
      accent: 'bg-amber-100 text-amber-700',
    },
    {
      quote: 'YourBrand has become essential to how we lead, measure, and scale our organization.',
      name: 'David Kim',
      title: 'VP of Operations, Globalify',
      initials: 'DK',
      accent: 'bg-emerald-100 text-emerald-700',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased selection:bg-blue-500 selection:text-white">
      <Navbar activeSolution="Leadership" />

      {/* Main Hero Section */}
      <section className="py-12 lg:py-16 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-5 pt-4 space-y-6">
            {/* Department Icon Badge */}
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 shadow-sm">
              <Users className="h-7 w-7" strokeWidth={2} />
            </div>

            {/* Headings */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-slate-900 leading-[1.1]">
                Leadership
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-700 leading-snug">
                Founders don't know what's happening until month-end.
              </p>
              <p className="text-lg font-bold text-blue-600 leading-relaxed">
                We create live dashboards that combine sales, finance and operations.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => window.location.href = '/#contact'}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700 transition-all active:scale-[0.98]"
              >
                Connect Now <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => setDemoOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-600/30 bg-white px-6 py-3.5 text-base font-semibold text-blue-600 hover:bg-blue-50 transition-all active:scale-[0.98] shadow-sm"
              >
                See How It Works
                <span className="grid place-items-center h-5 w-5 rounded-full bg-blue-600 text-white">
                  <Play className="h-2.5 w-2.5 fill-current translate-x-[0.5px]" />
                </span>
              </button>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-slate-500">
              <span className="grid place-items-center h-4 w-4 rounded-full bg-blue-100 text-blue-600">
                <Check className="h-2.5 w-2.5 stroke-[3]" />
              </span>
              Trusted by 500+ founders and leadership teams
            </div>
          </div>

          {/* Right Embedded Executive Dashboard Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-3 sm:p-4 shadow-xl shadow-slate-200/60">
              
              <div className="flex rounded-2xl border border-slate-100 bg-slate-50/50 overflow-hidden min-h-[540px]">
                
                {/* Dashboard Left Sidebar */}
                <div className="hidden w-44 border-r border-slate-200/60 bg-white p-3 sm:flex sm:flex-col gap-1.5 shrink-0">
                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-blue-600 mb-2">
                    <Users className="h-4 w-4" />
                  </div>
                  
                  <button className="flex items-center gap-2.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-blue-700">
                    <LayoutGrid className="h-3.5 w-3.5" /> Overview
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <BarChart3 className="h-3.5 w-3.5" /> Sales
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <DollarSign className="h-3.5 w-3.5" /> Finance
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <Box className="h-3.5 w-3.5" /> Operations
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <FileSpreadsheet className="h-3.5 w-3.5" /> Reports
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <Bell className="h-3.5 w-3.5" /> Alerts
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <Target className="h-3.5 w-3.5" /> Goals
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 mt-auto">
                    <Settings className="h-3.5 w-3.5" /> Settings
                  </button>
                </div>

                {/* Dashboard Main Content Area */}
                <div className="flex-1 p-4 space-y-4 overflow-x-auto flex flex-col justify-between">
                  
                  <div className="space-y-4">
                    {/* Header Banner Graphic */}
                    <div className="relative rounded-2xl bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-sky-50/40 p-4 border border-blue-100/60 overflow-hidden">
                      <div className="relative z-10">
                        <h2 className="text-xl font-extrabold text-slate-900 font-display">
                          Executive Dashboard
                        </h2>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">
                          Your business at a glance
                        </p>
                      </div>

                      {/* Abstract Wavy Vector Art Background */}
                      <svg className="absolute right-0 top-0 h-full w-48 text-blue-400/20" viewBox="0 0 200 100" preserveAspectRatio="none">
                        <path d="M0,50 Q50,20 100,50 T200,50 L200,100 L0,100 Z" fill="currentColor" />
                        <circle cx="160" cy="30" r="10" fill="currentColor" opacity="0.5" />
                      </svg>
                    </div>

                    {/* 3 Domain Overview Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      
                      {/* Sales Card */}
                      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-300 transition-all">
                        <div className="space-y-3">
                          <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
                            <BarChart3 className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="text-base font-extrabold text-slate-900 font-display">Sales</div>
                            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                              Track pipeline, deals and revenue performance in real time.
                            </p>
                          </div>
                        </div>
                        <button className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700">
                          View sales <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Finance Card */}
                      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-300 transition-all">
                        <div className="space-y-3">
                          <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                            <DollarSign className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="text-base font-extrabold text-slate-900 font-display">Finance</div>
                            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                              Monitor cash flow, profitability and key financial health metrics.
                            </p>
                          </div>
                        </div>
                        <Link to="/finance" className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700">
                          View finance <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>

                      {/* Operations Card */}
                      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-300 transition-all">
                        <div className="space-y-3">
                          <div className="grid h-10 w-10 place-items-center rounded-xl bg-purple-50 text-purple-600">
                            <Box className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="text-base font-extrabold text-slate-900 font-display">Operations</div>
                            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                              Keep projects on track and operations running efficiently.
                            </p>
                          </div>
                        </div>
                        <Link to="/operations" className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700">
                          View operations <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>

                    </div>
                  </div>

                  {/* Banner Box Below */}
                  <div className="rounded-2xl bg-blue-50/70 border border-blue-100 p-4 flex items-center gap-4">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-blue-600 shadow-sm border border-blue-100">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">Lead with clarity. Act with confidence.</div>
                      <div className="text-xs text-slate-500">One dashboard. Every critical insight.</div>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3 Horizontal Feature Cards */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Real-time Visibility</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  See what's happening right now across your business — not just at month-end.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <PieIcon className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">All-in-One Dashboards</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Combine sales, finance and operations in one place for a complete picture.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <Bell className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Smarter Decisions</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Spot trends, catch issues early and make faster, data-backed decisions.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 md:p-8 shadow-[0_12px_40px_rgba(15,23,42,0.04)]">
            <div className="grid grid-cols-1 xl:grid-cols-[38%_62%] gap-8 items-center">
              <div className="xl:pr-4">
                <span className="inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-violet-700">
                  Case Study
                </span>
                <h2 className="mt-4 text-3xl md:text-4xl font-extrabold leading-tight text-slate-900 font-display">
                  How InnovateX improved team performance by 38%
                </h2>
                <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                  By aligning teams around OKRs and using real-time insights with YourBrand, InnovateX improved execution and delivered stronger business outcomes.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-4xl font-extrabold text-violet-700 font-display">38%</div>
                    <div className="mt-2 text-sm text-slate-500">Increase in Team Performance</div>
                  </div>
                  <div>
                    <div className="text-4xl font-extrabold text-slate-900 font-display">27%</div>
                    <div className="mt-2 text-sm text-slate-500">Higher Goal Achievement</div>
                  </div>
                  <div>
                    <div className="text-4xl font-extrabold text-slate-900 font-display">16%</div>
                    <div className="mt-2 text-sm text-slate-500">Improvement in Team Engagement</div>
                  </div>
                </div>

                <button className="mt-8 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors">
                  Read full case study
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3 pb-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                      Before YourBrand
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                      After YourBrand
                    </span>
                  </div>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={caseStudyData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                      <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                      <Line type="monotone" dataKey="before" stroke="#cbd5e1" strokeWidth={3} dot={{ r: 3, fill: '#cbd5e1' }} activeDot={{ r: 5 }} />
                      <Line type="monotone" dataKey="after" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 3, fill: '#8b5cf6' }} activeDot={{ r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-slate-50/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
              Testimonials
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-slate-900 font-display">
              Loved by Leadership Teams Worldwide
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Join 500+ leaders teams already achieving more with YourBrand.
            </p>
          </div>

          <div className="relative">
            <div className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10">
              <button className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors">
                <ArrowLeft className="h-4 w-4" />
              </button>
            </div>
            <div className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10">
              <button className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-0 sm:px-10">
              {testimonials.map((testimonial) => (
                <div key={testimonial.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.03)]">
                  <div className="flex items-start gap-3">
                    <div className={`grid h-12 w-12 place-items-center rounded-full text-sm font-bold ${testimonial.accent}`}>
                      {testimonial.initials}
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-slate-900">{testimonial.name}</div>
                      <div className="text-xs text-slate-500">{testimonial.title}</div>
                    </div>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    “{testimonial.quote}”
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Logos Footer Banner */}
      <BrandLogosBar teamType="LEADERSHIP" />

      {/* Demo Modal */}
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} defaultTopic="Leadership" />
    </div>
  );
}
