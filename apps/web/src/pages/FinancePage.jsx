import React, { useState } from 'react';
import { 
  Wallet, 
  ArrowRight, 
  Play, 
  FileText, 
  CircleDollarSign, 
  BarChart3, 
  LayoutGrid, 
  FileSpreadsheet, 
  Coins, 
  CheckSquare, 
  Settings, 
  Calendar, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  Check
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
  Line, 
  XAxis, 
  YAxis, 
  Tooltip 
} from 'recharts';

export default function FinancePage() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Invoice Status Donut Data
  const invoiceStatusData = [
    { name: 'Paid', value: 742, percent: '57.7%', color: '#2563EB' },   // Blue
    { name: 'Pending', value: 312, percent: '24.3%', color: '#38BDF8' },// Sky blue
    { name: 'Overdue', value: 176, percent: '13.7%', color: '#EAB308' },// Yellow/Amber
    { name: 'Draft', value: 56, percent: '4.3%', color: '#22C55E' },    // Green
  ];

  // Case Study Comparison Chart Data
  const caseStudyData = [
    { month: 'Month 1', before: 25000, after: 52000 },
    { month: 'Month 2', before: 35000, after: 68000 },
    { month: 'Month 3', before: 42000, after: 89000 },
    { month: 'Month 4', before: 60000, after: 122000 },
  ];

  // Testimonials
  const testimonials = [
    {
      quote: "YourBrand has transformed our finance operations. Our team is more efficient and our collections are faster.",
      name: "Sarah Johnson",
      role: "Finance Director, Acme Corp",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      company: "ACME",
      color: "text-blue-600 font-extrabold tracking-wider"
    },
    {
      quote: "The automation and visibility have saved us countless hours and improved our cash flow significantly.",
      name: "Michael Lee",
      role: "Head of Finance, TechWave",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      company: "techwave",
      color: "text-slate-800 font-bold lowercase"
    },
    {
      quote: "Approval workflows and real-time reports have given us complete control and better decision making.",
      name: "Priya Sharma",
      role: "VP of Finance, InnovateX",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      company: "innovateX",
      color: "text-indigo-600 font-medium"
    },
    {
      quote: "The best finance automation tool we've used. Highly recommend it to any growing business.",
      name: "David Kim",
      role: "CFO, Globalify",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      company: "Globalify",
      color: "text-blue-700 font-bold"
    }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased selection:bg-blue-500 selection:text-white">
      <Navbar activeSolution="Finance" />

      {/* Main Hero Section */}
      <section className="py-12 lg:py-16 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-5 pt-4 space-y-6">
            {/* Department Icon Badge */}
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 shadow-sm">
              <Wallet className="h-7 w-7" strokeWidth={2} />
            </div>

            {/* Headings */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-slate-900 leading-[1.1]">
                Finance
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-700 leading-snug">
                Invoices. Collections. Reports. Approvals.
              </p>
              <p className="text-lg font-bold text-blue-600 leading-relaxed">
                Automate finance operations without replacing existing software.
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
              Trusted by finance teams worldwide
            </div>
          </div>

          {/* Right Embedded Dashboard Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-3 sm:p-4 shadow-xl shadow-slate-200/60">
              
              <div className="flex rounded-2xl border border-slate-100 bg-slate-50/50 overflow-hidden min-h-[540px]">
                
                {/* Dashboard Left Sidebar */}
                <div className="w-40 border-r border-slate-200/60 bg-white p-3 flex flex-col gap-1.5 shrink-0 hidden sm:flex">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-blue-600 font-bold text-sm mb-2">
                    <Wallet className="h-4 w-4" /> Finance
                  </div>
                  
                  <button className="flex items-center gap-2.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-blue-700">
                    <LayoutGrid className="h-3.5 w-3.5" /> Overview
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <FileText className="h-3.5 w-3.5" /> Invoices
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <Coins className="h-3.5 w-3.5" /> Collections
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <FileSpreadsheet className="h-3.5 w-3.5" /> Reports
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                    <CheckSquare className="h-3.5 w-3.5" /> Approvals
                  </button>
                  <button className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 mt-auto">
                    <Settings className="h-3.5 w-3.5" /> Settings
                  </button>
                </div>

                {/* Dashboard Main Content */}
                <div className="flex-1 p-4 space-y-4 overflow-x-auto">
                  
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-lg font-bold text-slate-900 font-display">
                      Finance Overview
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
                      <div className="text-[11px] font-semibold text-slate-500">Total Invoices</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">1,286</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 border border-emerald-100">
                          ↑ 24.6%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="text-[11px] font-semibold text-slate-500">Collections</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">$248,540</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 border border-emerald-100">
                          ↑ 18.7%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="text-[11px] font-semibold text-slate-500">Overdue Invoices</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">$32,410</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-rose-600">
                        <span className="inline-flex items-center rounded-full bg-rose-50 px-1.5 py-0.5 border border-rose-100">
                          ↑ 12.4%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                      <div className="text-[11px] font-semibold text-slate-500">Approvals Pending</div>
                      <div className="text-xl font-extrabold text-slate-900 mt-1 font-display">23</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 border border-emerald-100">
                          ↓ 15.3%
                        </span>
                        <span className="text-slate-400 font-normal">vs last month</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle Row: Invoice Status & Aging Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    
                    {/* Invoice Status Donut */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
                      <div className="text-xs font-bold text-slate-800">Invoice Status</div>
                      <div className="flex items-center gap-2">
                        <div className="h-28 w-28 relative shrink-0">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={invoiceStatusData}
                                cx="50%"
                                cy="50%"
                                innerRadius={28}
                                outerRadius={44}
                                paddingAngle={2}
                                dataKey="value"
                              >
                                {invoiceStatusData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                            </PieChart>
                          </ResponsiveContainer>
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-[11px] font-extrabold text-slate-900 leading-none">1,286</span>
                            <span className="text-[7px] text-slate-400 mt-0.5">Total</span>
                          </div>
                        </div>

                        <div className="space-y-1.5 text-[10px] flex-1">
                          {invoiceStatusData.map((item) => (
                            <div key={item.name} className="flex items-center justify-between gap-1 text-slate-600">
                              <span className="flex items-center gap-1.5">
                                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                                <span>{item.name}</span>
                              </span>
                              <span className="font-semibold text-slate-800">{item.value.toLocaleString()} <span className="text-slate-400 font-normal">({item.percent})</span></span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Aging Summary */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2 flex flex-col justify-between">
                      <div className="text-xs font-bold text-slate-800">Aging Summary</div>
                      <div className="space-y-1 text-[11px]">
                        <div className="flex justify-between py-0.5 border-b border-slate-100">
                          <span className="text-slate-600">0 – 30 days</span>
                          <span className="font-bold text-emerald-600">$145,230</span>
                        </div>
                        <div className="flex justify-between py-0.5 border-b border-slate-100">
                          <span className="text-slate-600">31 – 60 days</span>
                          <span className="font-bold text-amber-500">$58,720</span>
                        </div>
                        <div className="flex justify-between py-0.5 border-b border-slate-100">
                          <span className="text-slate-600">61 – 90 days</span>
                          <span className="font-bold text-orange-500">$24,380</span>
                        </div>
                        <div className="flex justify-between py-0.5 border-b border-slate-100">
                          <span className="text-slate-600">90+ days</span>
                          <span className="font-bold text-rose-600">$8,030</span>
                        </div>
                        <div className="flex justify-between pt-1 font-extrabold text-slate-900 text-xs">
                          <span>Total Outstanding</span>
                          <span>$96,410</span>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Bottom Grid: Recent Invoices & Pending Approvals */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    
                    {/* Recent Invoices */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
                      <div className="text-xs font-bold text-slate-800">Recent Invoices</div>
                      <div className="space-y-1.5 text-[10px]">
                        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="font-medium text-slate-700">INV-10086 • Acme Corp.</span>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">$12,540</span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600 font-bold text-[9px]">Paid</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="font-medium text-slate-700">INV-10085 • Globex Corp.</span>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">$8,750</span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600 font-bold text-[9px]">Paid</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="font-medium text-slate-700">INV-10084 • TechNova Inc.</span>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">$15,230</span>
                            <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-600 font-bold text-[9px]">Pending</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="font-medium text-slate-700">INV-10083 • InnovateX</span>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">$7,850</span>
                            <span className="px-1.5 py-0.5 rounded bg-rose-50 text-rose-600 font-bold text-[9px]">Overdue</span>
                          </div>
                        </div>
                      </div>
                      <button className="text-[10px] font-semibold text-blue-600 flex items-center gap-1">
                        View all invoices <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>

                    {/* Pending Approvals */}
                    <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
                      <div className="text-xs font-bold text-slate-800">Pending Approvals</div>
                      <div className="space-y-1.5 text-[10px]">
                        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="text-slate-700 font-medium truncate max-w-[150px]">Vendor Payment - TechWave</span>
                          <span className="font-bold text-slate-900">$5,650</span>
                        </div>
                        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="text-slate-700 font-medium truncate max-w-[150px]">Expense Report - Sarah Johnson</span>
                          <span className="font-bold text-slate-900">$1,240</span>
                        </div>
                        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="text-slate-700 font-medium truncate max-w-[150px]">Vendor Payment - CloudSoft</span>
                          <span className="font-bold text-slate-900">$9,870</span>
                        </div>
                        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="text-slate-700 font-medium truncate max-w-[150px]">Expense Report - Alex Morgan</span>
                          <span className="font-bold text-slate-900">$780</span>
                        </div>
                      </div>
                      <button className="text-[10px] font-semibold text-blue-600 flex items-center gap-1">
                        View all approvals <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>

                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3 Feature Cards */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <FileText className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Automate Invoicing</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Create, send and track invoices automatically and on schedule.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <CircleDollarSign className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Streamline Collections</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Automate reminders and follow-ups to get paid faster.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">Gain Financial Insights</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Real-time reports and dashboards to make smarter financial decisions.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-8 lg:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block rounded-md bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 border border-emerald-200">
                CASE STUDY
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display leading-snug">
                How Acme Corp Improved Cash Flow and Reduced DSO by 32%
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Acme Corp automated their invoicing and collections with YourBrand and saw a significant improvement in cash flow and efficiency.
              </p>

              {/* 3 Callouts */}
              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 font-display">32%</div>
                  <div className="text-xs font-semibold text-slate-500 mt-1">Reduction in DSO</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 font-display">40%</div>
                  <div className="text-xs font-semibold text-slate-500 mt-1">Faster Collections</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 font-display">18+ hrs</div>
                  <div className="text-xs font-semibold text-slate-500 mt-1">Saved per Week</div>
                </div>
              </div>

              <div>
                <button 
                  onClick={() => setDemoOpen(true)}
                  className="inline-flex items-center gap-2 font-bold text-sm text-blue-600 hover:text-blue-700"
                >
                  Read Full Case Study <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Case Study Comparison Chart */}
            <div className="lg:col-span-6 bg-slate-50/70 p-6 rounded-2xl border border-slate-100 relative">
              
              {/* Badge Callout */}
              <div className="absolute right-4 top-4 bg-white border border-slate-200 shadow-md rounded-xl p-2.5 text-center z-10">
                <span className="block text-lg font-extrabold text-blue-600 font-display">32%</span>
                <span className="text-[10px] font-semibold text-slate-500">Improvement in Cash Flow</span>
              </div>

              <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 mb-4">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" /> Before YourBrand
                </span>
                <span className="flex items-center gap-1.5 text-blue-600">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-600" /> After YourBrand
                </span>
              </div>

              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={caseStudyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94A3B8' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} />
                    <Line type="monotone" dataKey="before" stroke="#CBD5E1" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="after" stroke="#2563EB" strokeWidth={3} dot={{ r: 5, fill: '#2563EB' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900 font-display">
              Loved by Finance Teams Worldwide
            </h2>
            <p className="text-slate-500 text-base">
              Join 500+ finance teams already growing with YourBrand.
            </p>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {testimonials.map((t, idx) => (
              <div 
                key={t.name}
                className={`rounded-2xl border bg-white p-6 shadow-xs flex flex-col justify-between transition-all ${
                  activeTestimonial === idx ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-slate-200/70 hover:border-slate-300'
                }`}
              >
                <blockquote className="text-xs text-slate-600 leading-relaxed italic mb-6">
                  "{t.quote}"
                </blockquote>

                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">{t.name}</div>
                      <div className="text-[10px] text-slate-500">{t.role}</div>
                    </div>
                  </div>
                  <div className={`text-xs ${t.color}`}>
                    {t.company}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button 
              onClick={prevTestimonial}
              className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-2 rounded-full transition-all ${i === activeTestimonial ? 'w-6 bg-blue-600' : 'w-2 bg-slate-200'}`}
                />
              ))}
            </div>
            <button 
              onClick={nextTestimonial}
              className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

        </div>
      </section>

      {/* Trusted Logos Footer Banner */}
      <BrandLogosBar teamType="FINANCE" />

      {/* Demo Modal */}
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} defaultTopic="Finance" />
    </div>
  );
}
