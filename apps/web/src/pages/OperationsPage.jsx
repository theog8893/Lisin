import React, { useState } from 'react';
import { 
  Workflow, 
  ArrowRight, 
  Play, 
  Zap, 
  Mail, 
  Users, 
  LayoutGrid, 
  CheckSquare, 
  FileCheck2, 
  FileSpreadsheet, 
  Settings, 
  Calendar, 
  ChevronDown,
  Clock,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Check,
  ArrowLeft
} from 'lucide-react';
import Navbar from '../components/Navbar';
import BrandLogosBar from '../components/BrandLogosBar';
import DemoModal from '../components/DemoModal';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line 
} from 'recharts';

export default function OperationsPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  // Workflow Status Donut Data
  const workflowStatusData = [
    { name: 'Completed', value: 14, percent: '50%', color: '#2563EB' },   // Blue
    { name: 'In Progress', value: 7, percent: '25%', color: '#22C55E' }, // Green
    { name: 'Pending', value: 5, percent: '18%', color: '#EAB308' },     // Yellow
    { name: 'On Hold', value: 2, percent: '7%', color: '#F97316' },      // Orange
  ];

  // Top Workflows Table Data
  const topWorkflows = [
    { name: 'Purchase Approval', runs: 412 },
    { name: 'Employee Onboarding', runs: 328 },
    { name: 'Expense Reimbursement', runs: 256 },
    { name: 'Vendor Management', runs: 198 },
    { name: 'Contract Approvals', runs: 128 },
  ];

  // Time Saved Trend Data
  const timeSavedTrend = [
    { m: '1', h: 140 },
    { m: '2', h: 220 },
    { m: '3', h: 290 },
    { m: '4', h: 356 },
  ];

  const caseStudyData = [
    { month: 'Month 1', before: 28, after: 32 },
    { month: 'Month 2', before: 35, after: 42 },
    { month: 'Month 3', before: 43, after: 54 },
    { month: 'Month 4', before: 50, after: 68 },
    { month: 'Month 5', before: 61, after: 79 },
    { month: 'Month 6', before: 66, after: 88 },
  ];

  const testimonials = [
    {
      quote: 'YourBrand helped us automate complex workflows and save countless hours every week.',
      name: 'Sarah Johnson',
      title: 'Head of Operations, Acme Corp',
      initials: 'SJ',
      accent: 'bg-violet-100 text-violet-700',
    },
    {
      quote: 'Our process efficiency improved dramatically. Visibility and automation are now seamless.',
      name: 'Michael Lee',
      title: 'Operations Manager, TechWave',
      initials: 'ML',
      accent: 'bg-sky-100 text-sky-700',
    },
    {
      quote: 'With YourBrand, we have better control, fewer errors and happier teams across the business.',
      name: 'Priya Sharma',
      title: 'Director of Operations, InnovateX',
      initials: 'PS',
      accent: 'bg-amber-100 text-amber-700',
    },
    {
      quote: 'Implementation was smooth and the impact on productivity was immediate.',
      name: 'David Kim',
      title: 'Operations Lead, Globalify',
      initials: 'DK',
      accent: 'bg-emerald-100 text-emerald-700',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased selection:bg-blue-500 selection:text-white">
      <Navbar activeSolution="Operations" />

      {/* Main Hero Section */}
      <section className="py-12 lg:py-16 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-5 pt-4 space-y-6">
            {/* Department Icon Badge */}
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 shadow-sm">
              <Workflow className="h-7 w-7" strokeWidth={2} />
            </div>

            {/* Headings */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-slate-900 leading-[1.1]">
                Operations
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-700 leading-snug">
                Manual approvals. Emails. Excel sheets. Repeated work.
              </p>
              <p className="text-lg font-bold text-blue-600 leading-relaxed">
                We automate workflows across departments.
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
              Trusted by operations teams worldwide
            </div>
          </div>

          {/* Right Embedded Operations Dashboard Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-3 sm:p-4 shadow-xl shadow-slate-200/60">
              
              <div className="flex rounded-2xl border border-slate-100 bg-slate-50/50 overflow-hidden min-h-[540px]">
                
                {/* Dashboard Left Sidebar */}
                <div className="hidden w-44 border-r border-slate-200/60 bg-white p-3 sm:flex sm:flex-col gap-1.5 shrink-0">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-blue-600 font-bold text-sm mb-2">
                    <Workflow className="h-4 w-4" /> Operations
                  </div>
                  
                  <button className="flex items-center gap-2.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-blue-700">
                    <LayoutGrid className="h-3.5 w-3.5" /> Overview
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <Workflow className="h-3.5 w-3.5" /> Workflows
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <CheckSquare className="h-3.5 w-3.5" /> Tasks
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <FileCheck2 className="h-3.5 w-3.5" /> Approvals
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <FileSpreadsheet className="h-3.5 w-3.5" /> Reports
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 mt-auto">
                    <Settings className="h-3.5 w-3.5" /> Settings
                  </button>
                </div>

                {/* Dashboard Main Area */}
                <div className="flex-1 p-4 space-y-4 overflow-x-auto">
                  
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-lg font-bold text-slate-900 font-display">
                      Operations Overview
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
                      <div className="text-[11px] font-semibold text-slate-500">Workflows Automated</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">28</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 border border-emerald-100">
                          ↑ 40%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="text-[11px] font-semibold text-slate-500">Tasks Completed</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">1,245</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 border border-emerald-100">
                          ↑ 32%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="text-[11px] font-semibold text-slate-500">Manual Tasks Saved</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">356 hrs</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 border border-emerald-100">
                          ↑ 45%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="text-[11px] font-semibold text-slate-500">Approval Time Saved</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">62%</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 border border-emerald-100">
                          ↑ 28%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle Row: Workflow Status & Top Workflows */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    
                    {/* Workflow Status Donut */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
                      <div className="text-xs font-bold text-slate-800">Workflow Status</div>
                      <div className="flex items-center gap-2">
                        <div className="h-28 w-28 relative shrink-0">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={workflowStatusData}
                                cx="50%"
                                cy="50%"
                                innerRadius={28}
                                outerRadius={44}
                                paddingAngle={2}
                                dataKey="value"
                              >
                                {workflowStatusData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                            </PieChart>
                          </ResponsiveContainer>
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-[11px] font-extrabold text-slate-900 leading-none">28</span>
                            <span className="text-[7px] text-slate-400 mt-0.5">Total</span>
                          </div>
                        </div>

                        <div className="space-y-1.5 text-[10px] flex-1">
                          {workflowStatusData.map((item) => (
                            <div key={item.name} className="flex items-center justify-between gap-1 text-slate-600">
                              <span className="flex items-center gap-1.5">
                                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                                <span>{item.name}</span>
                              </span>
                              <span className="font-semibold text-slate-800">{item.value} <span className="text-slate-400 font-normal">({item.percent})</span></span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Top Workflows */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2 flex flex-col justify-between">
                      <div className="text-xs font-bold text-slate-800">Top Workflows</div>
                      <div className="space-y-1.5 text-[10px]">
                        <div className="flex justify-between py-1 border-b border-slate-100 text-slate-400 font-medium">
                          <span>Workflow</span>
                          <span>Runs</span>
                        </div>
                        {topWorkflows.map((w) => (
                          <div key={w.name} className="flex justify-between py-0.5 text-slate-700">
                            <span className="font-semibold text-slate-900">{w.name}</span>
                            <span className="font-bold text-slate-600">{w.runs}</span>
                          </div>
                        ))}
                      </div>
                      <button className="text-[10px] font-semibold text-blue-600 flex items-center gap-1">
                        View all workflows <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>

                  </div>

                  {/* Bottom Row: Recent Activity & Time Saved */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    
                    {/* Recent Activity Timeline */}
                    <div className="md:col-span-2 rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
                      <div className="text-xs font-bold text-slate-800">Recent Activity</div>
                      <div className="space-y-2 text-[10px]">
                        <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                          <span className="flex-1 font-medium text-slate-700 truncate">
                            Purchase request #PR-1042 approved by Sarah Johnson
                          </span>
                          <span className="text-slate-400 shrink-0 text-[9px]">2m ago</span>
                        </div>
                        <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <CheckCircle2 className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                          <span className="flex-1 font-medium text-slate-700 truncate">
                            Employee Onboarding workflow completed for Alex Morgan
                          </span>
                          <span className="text-slate-400 shrink-0 text-[9px]">12m ago</span>
                        </div>
                        <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <AlertCircle className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                          <span className="flex-1 font-medium text-slate-700 truncate">
                            Expense report #ER-2056 awaiting approval
                          </span>
                          <span className="text-slate-400 shrink-0 text-[9px]">45m ago</span>
                        </div>
                        <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                          <span className="flex-1 font-medium text-slate-700 truncate">
                            Vendor contract renewal workflow completed
                          </span>
                          <span className="text-slate-400 shrink-0 text-[9px]">1h ago</span>
                        </div>
                      </div>
                      <button className="text-[10px] font-semibold text-blue-600 flex items-center gap-1">
                        View all activity <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>

                    {/* Time Saved Card */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 flex flex-col justify-between space-y-2">
                      <div>
                        <div className="text-xs font-bold text-slate-800">Time Saved</div>
                        <div className="mt-2 text-xl font-extrabold text-slate-900 font-display">356 hrs</div>
                        <div className="text-[10px] font-medium text-slate-500">This Month</div>
                        <p className="text-[10px] text-slate-500 mt-2">
                          That's like gaining back <span className="font-bold text-slate-800">44 business days</span>
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-600">
                          <TrendingUp className="h-3 w-3" /> ↑ 45% <span className="font-normal text-slate-400">vs last month</span>
                        </span>
                        <div className="h-6 w-16">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={timeSavedTrend}>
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
                <h3 className="text-base font-bold text-slate-900 font-display">Automate Workflows</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Eliminate repetitive tasks and automate approvals, handoffs and notifications.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <Mail className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Reduce Manual Work</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Replace emails and spreadsheets with streamlined, trackable processes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Cross-Department Efficiency</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Connect teams, tools and data to get work done faster and with fewer errors.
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
                <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-700">
                  Case Study
                </span>
                <h2 className="mt-4 text-3xl md:text-4xl font-extrabold leading-tight text-slate-900 font-display">
                  How Globalify streamlined operations and reduced process time by 45%
                </h2>
                <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                  By automating key workflows with YourBrand, Globalify reduced manual work, improved visibility and accelerated operational efficiency across teams.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-4xl font-extrabold text-blue-700 font-display">45%</div>
                    <div className="mt-2 text-sm text-slate-500">Reduction in Process Time</div>
                  </div>
                  <div>
                    <div className="text-4xl font-extrabold text-slate-900 font-display">32%</div>
                    <div className="mt-2 text-sm text-slate-500">Increase in Operational Efficiency</div>
                  </div>
                  <div>
                    <div className="text-4xl font-extrabold text-slate-900 font-display">18 hrs</div>
                    <div className="mt-2 text-sm text-slate-500">Saved per Week by Operations Team</div>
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
              Loved by Operations Teams Worldwide
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Join 500+ operations teams already achieving more with YourBrand.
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
      <BrandLogosBar teamType="OPERATIONS" />

      {/* Demo Modal */}
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} defaultTopic="Operations" />
    </div>
  );
}
