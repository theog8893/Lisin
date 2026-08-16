import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Megaphone, 
  ArrowRight, 
  Play, 
  PieChart as PieIcon, 
  BarChart3, 
  TrendingUp, 
  LayoutGrid, 
  Users, 
  Mail, 
  Target, 
  Settings, 
  Calendar, 
  Globe, 
  ChevronDown,
  ArrowUpRight,
  ArrowLeft
} from 'lucide-react';
import Navbar from '../components/Navbar';
import BrandLogosBar from '../components/BrandLogosBar';
import DemoModal from '../components/DemoModal';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line,
  CartesianGrid
} from 'recharts';

export default function MarketingPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  // ROI Over Time Chart Data
  const roiData = [
    { date: 'May 1', roi: 1.8 },
    { date: 'May 8', roi: 2.2 },
    { date: 'May 15', roi: 2.1 },
    { date: 'May 22', roi: 2.7 },
    { date: 'May 29', roi: 3.42 },
  ];

  // Leads by Channel Data
  const channelData = [
    { name: 'Google Ads', value: 1024, percent: '41.7%', color: '#2563EB' }, // Blue
    { name: 'Meta Ads', value: 642, percent: '26.1%', color: '#38BDF8' },   // Sky blue
    { name: 'LinkedIn Ads', value: 410, percent: '16.7%', color: '#4F46E5' },// Indigo
    { name: 'Email', value: 212, percent: '8.6%', color: '#9333EA' },     // Purple
    { name: 'Others', value: 170, percent: '6.9%', color: '#CBD5E1' },    // Slate light
  ];

  // Top Campaigns
  const campaigns = [
    { name: 'Spring Sale 2024', leads: '548', cost: '$12.45', roi: '3.91x' },
    { name: 'Product Launch', leads: '410', cost: '$10.21', roi: '3.21x' },
    { name: 'Webinar Invite', leads: '312', cost: '$8.75', roi: '2.89x' },
    { name: 'Retargeting Q2', leads: '278', cost: '$7.23', roi: '2.34x' },
    { name: 'Brand Awareness', leads: '196', cost: '$6.11', roi: '1.92x' },
  ];

  // Recent Campaigns
  const recentCampaigns = [
    { name: 'Spring Sale 2024', status: 'Active', statusColor: 'bg-emerald-50 text-emerald-600 border-emerald-200', roi: 'ROI 3.91x' },
    { name: 'Product Launch', status: 'Active', statusColor: 'bg-emerald-50 text-emerald-600 border-emerald-200', roi: 'ROI 3.21x' },
    { name: 'Webinar Invite', status: 'Paused', statusColor: 'bg-amber-50 text-amber-600 border-amber-200', roi: 'ROI 2.89x' },
    { name: 'Retargeting Q2', status: 'Active', statusColor: 'bg-emerald-50 text-emerald-600 border-emerald-200', roi: 'ROI 2.34x' },
  ];

  const caseStudyData = [
    { week: 'Week 1', before: 1200, after: 1400 },
    { week: 'Week 2', before: 1500, after: 1750 },
    { week: 'Week 3', before: 1800, after: 2400 },
    { week: 'Week 4', before: 2100, after: 3100 },
    { week: 'Week 5', before: 2500, after: 4200 },
    { week: 'Week 6', before: 3000, after: 5200 },
    { week: 'Week 7', before: 3400, after: 6900 },
    { week: 'Week 8', before: 3800, after: 8200 },
  ];

  const testimonials = [
    {
      quote: 'YourBrand has completely transformed the way we run campaigns. Our leads have increased 2.3x and our reporting is now effortless.',
      name: 'Jessica Lee',
      title: 'Marketing Manager, Acme Corp',
      initials: 'JL',
      accent: 'bg-violet-100 text-violet-700',
    },
    {
      quote: 'The automation and insights help us save time and focus on what matters most—growing our business and improving campaign performance.',
      name: 'Michael Chen',
      title: 'Growth Lead, TechWave',
      initials: 'MC',
      accent: 'bg-sky-100 text-sky-700',
    },
    {
      quote: 'From lead capture to analysis, YourBrand gives us everything we need in one platform. It has simplified how we optimize acquisition.',
      name: 'Priya Sharma',
      title: 'Head of Marketing, InnovateX',
      initials: 'PS',
      accent: 'bg-amber-100 text-amber-700',
    },
    {
      quote: 'Our campaign performance improved significantly. The team can now make better strategic decisions with real-time dashboards.',
      name: 'David Kim',
      title: 'Marketing Director, Globalify',
      initials: 'DK',
      accent: 'bg-emerald-100 text-emerald-700',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased selection:bg-blue-500 selection:text-white">
      <Navbar activeSolution="Marketing" />

      {/* Main Hero Section */}
      <section className="py-12 lg:py-16 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-5 pt-4 space-y-6">
            {/* Department Icon Badge */}
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 shadow-sm">
              <Megaphone className="h-7 w-7" strokeWidth={2} />
            </div>

            {/* Main Headings */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-slate-900 leading-[1.1]">
                Marketing
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-700 leading-snug">
                Marketing generates leads but can't prove ROI.
              </p>
              <p className="text-lg font-bold text-blue-600 leading-relaxed">
                We build attribution dashboards, automate reporting and optimize campaigns.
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
          </div>

          {/* Right Embedded Marketing Dashboard Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-3 sm:p-4 shadow-xl shadow-slate-200/60 transition-all">
              
              {/* Dashboard Layout Container */}
              <div className="flex rounded-2xl border border-slate-100 bg-slate-50/50 overflow-hidden min-h-[540px]">
                
                {/* Dashboard Left Sidebar */}
                <div className="w-14 border-r border-slate-200/60 bg-white p-2.5 flex flex-col items-center gap-5 shrink-0">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-blue-600">
                    <Megaphone className="h-5 w-5" />
                  </div>
                  <div className="w-full h-px bg-slate-100" />
                  <div className="flex flex-col gap-3 text-slate-400">
                    <button className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-blue-600 font-semibold shadow-sm">
                      <LayoutGrid className="h-4 w-4" />
                    </button>
                    <button className="grid h-9 w-9 place-items-center rounded-xl hover:bg-slate-100 hover:text-slate-600 transition-colors">
                      <BarChart3 className="h-4 w-4" />
                    </button>
                    <button className="grid h-9 w-9 place-items-center rounded-xl hover:bg-slate-100 hover:text-slate-600 transition-colors">
                      <Users className="h-4 w-4" />
                    </button>
                    <button className="grid h-9 w-9 place-items-center rounded-xl hover:bg-slate-100 hover:text-slate-600 transition-colors">
                      <Mail className="h-4 w-4" />
                    </button>
                    <button className="grid h-9 w-9 place-items-center rounded-xl hover:bg-slate-100 hover:text-slate-600 transition-colors">
                      <Target className="h-4 w-4" />
                    </button>
                    <button className="grid h-9 w-9 place-items-center rounded-xl hover:bg-slate-100 hover:text-slate-600 transition-colors mt-auto">
                      <Settings className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Main Dashboard Panel */}
                <div className="flex-1 p-4 sm:p-5 space-y-4 overflow-x-auto">
                  
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-lg font-bold text-slate-900 font-display">
                      Marketing Overview
                    </h2>
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm cursor-pointer hover:bg-slate-50">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      This Month
                      <ChevronDown className="h-3 w-3 text-slate-400" />
                    </div>
                  </div>

                  {/* 4 Stat Cards Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="text-[11px] font-semibold text-slate-500">Total Leads</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">2,458</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 border border-emerald-100">
                          ↑ 21.4%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="text-[11px] font-semibold text-slate-500">Qualified Leads</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">842</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 border border-emerald-100">
                          ↑ 18.7%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="text-[11px] font-semibold text-slate-500">Customers</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">186</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 border border-emerald-100">
                          ↑ 24.6%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="text-[11px] font-semibold text-slate-500">ROI</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">3.42x</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 border border-emerald-100">
                          ↑ 31.8%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle Charts & Table Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    
                    {/* ROI Over Time Line Chart */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
                      <div className="text-xs font-bold text-slate-800">ROI Over Time</div>
                      <div className="h-36 w-full relative">
                        {/* Tooltip bubble simulation */}
                        <div className="absolute right-2 top-2 z-10 rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white shadow-md">
                          <div className="text-slate-400 text-[9px]">May 29</div>
                          <div className="font-bold text-blue-400">ROI 3.42x</div>
                        </div>

                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={roiData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                            <defs>
                              <linearGradient id="roiGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25}/>
                                <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0}/>
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#94A3B8' }} stroke="transparent" />
                            <YAxis tick={{ fontSize: 9, fill: '#94A3B8' }} stroke="transparent" domain={[1, 4]} />
                            <Area type="monotone" dataKey="roi" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#roiGrad)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Leads by Channel Donut */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
                      <div className="text-xs font-bold text-slate-800">Leads by Channel</div>
                      <div className="flex items-center gap-2">
                        <div className="h-28 w-28 relative shrink-0">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={channelData}
                                cx="50%"
                                cy="50%"
                                innerRadius={26}
                                outerRadius={42}
                                paddingAngle={2}
                                dataKey="value"
                              >
                                {channelData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                            </PieChart>
                          </ResponsiveContainer>
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-[11px] font-extrabold text-slate-900 leading-none">2,458</span>
                            <span className="text-[7px] text-slate-400 mt-0.5">Total Leads</span>
                          </div>
                        </div>

                        {/* Legend */}
                        <div className="space-y-1 text-[10px] flex-1">
                          {channelData.map((item) => (
                            <div key={item.name} className="flex items-center justify-between gap-1 text-slate-600">
                              <span className="flex items-center gap-1.5 truncate">
                                <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                                <span className="truncate">{item.name}</span>
                              </span>
                              <span className="font-semibold text-slate-800 shrink-0">{item.value.toLocaleString()} <span className="text-slate-400 font-normal">({item.percent})</span></span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Top Campaigns Table */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
                      <div className="text-xs font-bold text-slate-800">Top Campaigns</div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-[10px]">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-400 font-medium">
                              <th className="pb-1">Campaign</th>
                              <th className="pb-1 text-right">Leads</th>
                              <th className="pb-1 text-right">Cost/Lead</th>
                              <th className="pb-1 text-right">ROI</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50 font-medium text-slate-700">
                            {campaigns.map((c) => (
                              <tr key={c.name} className="hover:bg-slate-50/50">
                                <td className="py-1 font-semibold text-slate-900 truncate max-w-[80px]">{c.name}</td>
                                <td className="py-1 text-right text-slate-600">{c.leads}</td>
                                <td className="py-1 text-right text-slate-600">{c.cost}</td>
                                <td className="py-1 text-right text-emerald-600 font-bold">{c.roi}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                  </div>

                  {/* Bottom Campaign Performance List */}
                  <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
                    <div className="text-xs font-bold text-slate-800">Recent Campaign Performance</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                      {recentCampaigns.map((item) => (
                        <div key={item.name} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                          <div className="flex items-center gap-2">
                            <Globe className="h-3.5 w-3.5 text-blue-500" />
                            <span className="font-medium text-slate-800">{item.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${item.statusColor}`}>
                              {item.status}
                            </span>
                            <span className="font-bold text-slate-700">{item.roi}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="pt-1">
                      <button className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700">
                        View all campaigns <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3 Horizontal Feature Cards Below Hero */}
      <section className="py-12 bg-slate-50/60 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet-50 text-violet-600">
                <Target className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Run Smarter Campaigns</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Create and manage multi-channel campaigns that deliver results across every funnel stage.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Capture More Leads</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Attract high-quality leads and nurture them with personalized journeys that convert faster.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Measure What Matters</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Track performance and ROI with powerful analytics that give marketing teams clarity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 md:p-8 shadow-[0_12px_40px_rgba(15,23,42,0.04)]">
            <div className="flex flex-col xl:flex-row xl:items-center gap-8">
              <div className="xl:w-[38%]">
                <span className="inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-violet-700">
                  Case Study
                </span>
                <h2 className="mt-4 text-3xl md:text-4xl font-extrabold leading-tight text-slate-900 font-display">
                  How TechWave Increased Leads by 142% with YourBrand
                </h2>
                <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                  TechWave used YourBrand to streamline their campaigns, automate lead nurturing, and optimize performance across channels.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-4xl font-extrabold text-violet-700 font-display">142%</div>
                    <div className="mt-2 text-sm text-slate-500">Increase in Leads</div>
                  </div>
                  <div>
                    <div className="text-4xl font-extrabold text-slate-900 font-display">62%</div>
                    <div className="mt-2 text-sm text-slate-500">Lower Cost per Lead</div>
                  </div>
                  <div>
                    <div className="text-4xl font-extrabold text-slate-900 font-display">3.6x</div>
                    <div className="mt-2 text-sm text-slate-500">ROI Improvement</div>
                  </div>
                </div>

                <button className="mt-8 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors">
                  Read Full Case Study
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="xl:flex-1">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3 pb-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                        Before YourBrand
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                        After YourBrand
                      </span>
                    </div>
                  </div>

                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={caseStudyData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                        <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" />
                        <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[0, 9000]} />
                        <Tooltip
                          contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 10px 25px rgba(15,23,42,0.08)' }}
                        />
                        <Line type="monotone" dataKey="before" stroke="#cbd5e1" strokeWidth={3} dot={{ r: 3, fill: '#cbd5e1' }} activeDot={{ r: 5 }} />
                        <Line type="monotone" dataKey="after" stroke="#7c3aed" strokeWidth={3} dot={{ r: 3, fill: '#7c3aed' }} activeDot={{ r: 5 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-slate-50/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-display">Loved by Marketing Teams Worldwide</h2>
            </div>
            <div className="hidden sm:flex items-center gap-3">
              <button className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 transition-colors">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 transition-colors">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.03)]">
                <div className="flex items-center gap-3">
                  <div className={`grid h-12 w-12 place-items-center rounded-full text-sm font-bold ${testimonial.accent}`}>
                    {testimonial.initials}
                  </div>
                  <div className="text-xs text-slate-500">
                    <div className="font-semibold text-slate-900">{testimonial.name}</div>
                    <div>{testimonial.title}</div>
                  </div>
                </div>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  “{testimonial.quote}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By Logos Banner */}
      <BrandLogosBar teamType="MARKETING" />

      {/* Demo Modal */}
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} defaultTopic="Marketing" />
    </div>
  );
}
