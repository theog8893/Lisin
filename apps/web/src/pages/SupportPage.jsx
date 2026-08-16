import React, { useState } from 'react';
import { 
  Headphones, 
  ArrowRight, 
  Play, 
  Zap, 
  BarChart3, 
  Smile, 
  MessageSquare, 
  BarChart2, 
  Bot, 
  BookOpen, 
  Layers, 
  Settings, 
  Calendar, 
  ChevronDown,
  Clock,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Check,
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
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line 
} from 'recharts';

export default function SupportPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  // Conversations Over Time Data
  const conversationsData = [
    { date: 'May 1', total: 2100, ai: 1300 },
    { date: 'May 8', total: 2400, ai: 1550 },
    { date: 'May 15', total: 2300, ai: 1480 },
    { date: 'May 22', total: 2700, ai: 1750 },
    { date: 'May 29', total: 2950, ai: 1950 },
  ];

  // Top Intent Categories Donut Data
  const intentData = [
    { name: 'Account Access', value: 4100, percent: '33%', color: '#2563EB' },     // Blue
    { name: 'Billing & Payments', value: 3200, percent: '25%', color: '#38BDF8' }, // Sky blue
    { name: 'Returns & Refunds', value: 2100, percent: '17%', color: '#4F46E5' },  // Indigo
    { name: 'Shipping', value: 1400, percent: '11%', color: '#8B5CF6' },           // Purple
    { name: 'Product Info', value: 1100, percent: '9%', color: '#EC4899' },        // Pink
    { name: 'Others', value: 556, percent: '5%', color: '#CBD5E1' },               // Slate
  ];

  // Saved Time Trend Data
  const timeTrendData = [
    { m: '1', h: 120 },
    { m: '2', h: 210 },
    { m: '3', h: 280 },
    { m: '4', h: 356 },
  ];

  const caseStudyData = [
    { month: 'Month 1', before: 20, after: 24 },
    { month: 'Month 2', before: 25, after: 31 },
    { month: 'Month 3', before: 33, after: 42 },
    { month: 'Month 4', before: 40, after: 57 },
    { month: 'Month 5', before: 48, after: 69 },
    { month: 'Month 6', before: 54, after: 78 },
  ];

  const testimonials = [
    {
      quote: 'YourBrand has transformed the way we manage customer support. Our response times are down and CSAT is up!'
      , name: 'Sarah Johnson',
      title: 'Head of Support, Acme Corp',
      initials: 'SJ',
      accent: 'bg-violet-100 text-violet-700',
    },
    {
      quote: 'The unified inbox and automation have saved our team so much time. We can now focus on what really matters—our customers.',
      name: 'Michael Lee',
      title: 'Support Manager, TechWave',
      initials: 'ML',
      accent: 'bg-sky-100 text-sky-700',
    },
    {
      quote: 'Satisfaction scores have never been better! The insights help us continuously improve our support experience.',
      name: 'Priya Sharma',
      title: 'Lead - Customer Success, InnovateX',
      initials: 'PS',
      accent: 'bg-amber-100 text-amber-700',
    },
    {
      quote: 'Easy to use, powerful, and our agents love it. Highly recommend YourBrand for any support team.',
      name: 'David Kim',
      title: 'Director of Support, Globalify',
      initials: 'DK',
      accent: 'bg-emerald-100 text-emerald-700',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased selection:bg-blue-500 selection:text-white">
      <Navbar activeSolution="Customer Support" />

      {/* Main Hero Section */}
      <section className="py-12 lg:py-16 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-5 pt-4 space-y-6">
            {/* Department Icon Badge */}
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 shadow-sm">
              <Headphones className="h-7 w-7" strokeWidth={2} />
            </div>

            {/* Headings */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-slate-900 leading-[1.1]">
                Customer Support
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-700 leading-snug">
                Support teams answer the same questions repeatedly.
              </p>
              <p className="text-lg font-bold text-blue-600 leading-relaxed">
                We deploy AI assistants that resolve routine requests instantly.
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
              Trusted by 500+ support teams worldwide
            </div>
          </div>

          {/* Right Embedded Support Dashboard Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-3 sm:p-4 shadow-xl shadow-slate-200/60">
              
              <div className="flex rounded-2xl border border-slate-100 bg-slate-50/50 overflow-hidden min-h-[540px]">
                
                {/* Dashboard Left Sidebar */}
                <div className="hidden w-44 border-r border-slate-200/60 bg-white p-3 sm:flex sm:flex-col gap-1.5 shrink-0">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-blue-600 font-bold text-sm mb-2">
                    <Headphones className="h-4 w-4" /> Support
                  </div>
                  
                  <button className="flex items-center gap-2.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-blue-700">
                    <Headphones className="h-3.5 w-3.5" /> Overview
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <MessageSquare className="h-3.5 w-3.5" /> Conversations
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <BarChart2 className="h-3.5 w-3.5" /> Analytics
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <Bot className="h-3.5 w-3.5" /> AI Assistant
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <BookOpen className="h-3.5 w-3.5" /> Knowledge Base
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <Layers className="h-3.5 w-3.5" /> Integrations
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 mt-auto">
                    <Settings className="h-3.5 w-3.5" /> Settings
                  </button>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 p-4 space-y-4 overflow-x-auto">
                  
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-lg font-bold text-slate-900 font-display">
                      Support Overview
                    </h2>
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm cursor-pointer hover:bg-slate-50">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      This Month
                      <ChevronDown className="h-3 w-3 text-slate-400" />
                    </div>
                  </div>

                  {/* 4 Stat Cards Row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                        <MessageSquare className="h-3.5 w-3.5 text-blue-500" />
                        <span className="text-[11px] font-semibold text-slate-500">Total Conversations</span>
                      </div>
                      <div className="text-xl font-extrabold text-slate-900 font-display">12,456</div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="flex items-center gap-1.5 text-emerald-500 mb-1">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span className="text-[11px] font-semibold text-slate-500">AI Resolved</span>
                      </div>
                      <div className="text-xl font-extrabold text-slate-900 font-display">7,842</div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="flex items-center gap-1.5 text-purple-500 mb-1">
                        <Clock className="h-3.5 w-3.5" />
                        <span className="text-[11px] font-semibold text-slate-500">Resolution Time</span>
                      </div>
                      <div className="text-xl font-extrabold text-slate-900 font-display">2m 18s</div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="flex items-center gap-1.5 text-emerald-500 mb-1">
                        <Smile className="h-3.5 w-3.5 text-emerald-500" />
                        <span className="text-[11px] font-semibold text-slate-500">CSAT Score</span>
                      </div>
                      <div className="text-xl font-extrabold text-slate-900 font-display">4.7/5</div>
                    </div>
                  </div>

                  {/* Middle Charts Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    
                    {/* Conversations Over Time Dual Area */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-slate-800">Conversations Over Time</div>
                        <div className="flex items-center gap-3 text-[9px] font-medium text-slate-500">
                          <span className="flex items-center gap-1">
                            <span className="h-2 w-2 rounded-full bg-blue-600" /> Total
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="h-2 w-2 rounded-full bg-purple-600" /> AI Resolved
                          </span>
                        </div>
                      </div>

                      <div className="h-36 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={conversationsData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                            <defs>
                              <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                              </linearGradient>
                              <linearGradient id="aiGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#9333EA" stopOpacity={0.25}/>
                                <stop offset="95%" stopColor="#9333EA" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#94A3B8' }} stroke="transparent" />
                            <YAxis tick={{ fontSize: 9, fill: '#94A3B8' }} stroke="transparent" />
                            <Area type="monotone" dataKey="total" stroke="#2563EB" strokeWidth={2} fill="url(#totalGrad)" />
                            <Area type="monotone" dataKey="ai" stroke="#9333EA" strokeWidth={2} fill="url(#aiGrad)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Top Intent Categories Donut */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
                      <div className="text-xs font-bold text-slate-800">Top Intent Categories</div>
                      <div className="flex items-center gap-2">
                        <div className="h-28 w-28 relative shrink-0">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={intentData}
                                cx="50%"
                                cy="50%"
                                innerRadius={28}
                                outerRadius={44}
                                paddingAngle={2}
                                dataKey="value"
                              >
                                {intentData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                            </PieChart>
                          </ResponsiveContainer>
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-[10px] font-extrabold text-slate-900 leading-none">12,456</span>
                            <span className="text-[7px] text-slate-400 mt-0.5">Total</span>
                          </div>
                        </div>

                        {/* Legend */}
                        <div className="space-y-1 text-[9px] flex-1">
                          {intentData.slice(0, 5).map((item) => (
                            <div key={item.name} className="flex items-center justify-between gap-1 text-slate-600">
                              <span className="flex items-center gap-1 truncate">
                                <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                                <span className="truncate">{item.name}</span>
                              </span>
                              <span className="font-semibold text-slate-800 shrink-0">{item.percent}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Bottom Row: AI Assistant Chat Action & Saved Time */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    
                    {/* Chat Simulation Widget */}
                    <div className="md:col-span-2 rounded-xl border border-slate-200/80 bg-white p-3 space-y-2.5">
                      <div className="text-xs font-bold text-slate-800">AI Assistant in Action</div>
                      
                      <div className="space-y-2 text-[11px]">
                        {/* User message */}
                        <div className="flex items-start gap-2">
                          <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-600 text-white font-bold text-[9px]">
                            R
                          </div>
                          <div className="flex-1 rounded-xl bg-slate-100 p-2.5 text-slate-800">
                            How do I reset my password?
                            <div className="text-[8px] text-slate-400 text-right mt-0.5">10:21 AM</div>
                          </div>
                        </div>

                        {/* Bot response */}
                        <div className="flex items-start gap-2">
                          <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600 border border-blue-200">
                            <Bot className="h-3.5 w-3.5" />
                          </div>
                          <div className="flex-1 rounded-xl bg-blue-50/70 border border-blue-100/80 p-2.5 text-slate-800 space-y-1">
                            <div>
                              To reset your password, go to <span className="font-semibold">Settings &gt; Security &gt; Change Password</span>. You'll receive a link to your registered email.
                            </div>
                            <div className="text-[8px] text-slate-400 text-right">10:21 AM</div>
                          </div>
                        </div>
                      </div>

                      {/* Status Tag */}
                      <div className="pt-1">
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600 border border-emerald-200">
                          <CheckCircle2 className="h-3 w-3" /> Resolved by AI
                        </span>
                      </div>
                    </div>

                    {/* Saved Team Time Card */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 flex flex-col justify-between space-y-2">
                      <div>
                        <div className="text-xs font-bold text-slate-800">Saved Team Time</div>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600 border border-blue-100">
                            <Clock className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="text-xl font-extrabold text-slate-900 font-display">356 hrs</div>
                            <div className="text-[10px] font-medium text-slate-500">saved this month</div>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-2">
                          That's like gaining back <span className="font-bold text-slate-800">44 business days</span>
                        </p>
                      </div>

                      {/* Sparkline & trend */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-600">
                          <TrendingUp className="h-3 w-3" /> ↑ 47% <span className="font-normal text-slate-400">vs last month</span>
                        </span>
                        <div className="h-6 w-16">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={timeTrendData}>
                              <Line type="monotone" dataKey="h" stroke="#22C55E" strokeWidth={2} dot={false} />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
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
                <Zap className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Instant Answers</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  AI assistants provide accurate, instant responses to common customer questions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Reduce Repetitive Tickets</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Deflect routine queries and let your team focus on complex, high-value issues.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <Smile className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Happier Customers</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Faster resolutions, 24/7 availability and consistent support at scale.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 md:p-8 shadow-[0_12px_40px_rgba(15,23,42,0.04)]">
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-700">
                Case Study
              </span>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[38%_62%] gap-8 items-center">
              <div className="xl:pr-4">
                <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-slate-900 font-display">
                  How TechWave improved customer satisfaction by 42%
                </h2>
                <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                  By centralizing support and automating workflows with YourBrand, TechWave reduced response times and improved customer satisfaction across all channels.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-4xl font-extrabold text-blue-700 font-display">42%</div>
                    <div className="mt-2 text-sm text-slate-500">Increase in CSAT Score</div>
                  </div>
                  <div>
                    <div className="text-4xl font-extrabold text-slate-900 font-display">35%</div>
                    <div className="mt-2 text-sm text-slate-500">Faster Response Time</div>
                  </div>
                  <div>
                    <div className="text-4xl font-extrabold text-slate-900 font-display">28%</div>
                    <div className="mt-2 text-sm text-slate-500">Reduction in Ticket Backlog</div>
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
                      <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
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
                      <Line type="monotone" dataKey="after" stroke="#2563EB" strokeWidth={3} dot={{ r: 3, fill: '#2563EB' }} activeDot={{ r: 5 }} />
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
              Loved by Support Teams Worldwide
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Join 500+ support teams already delivering exceptional customer experiences.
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
      <BrandLogosBar teamType="SUPPORT" />

      {/* Demo Modal */}
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} defaultTopic="Customer Support" />
    </div>
  );
}
