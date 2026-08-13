import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Megaphone, 
  Wallet, 
  Headphones, 
  Users, 
  Workflow, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import DemoModal from './DemoModal';

export default function Navbar({ activeSolution }) {
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const location = useLocation();

  const solutions = [
    { name: 'Marketing', href: '/marketing', icon: Megaphone, desc: 'Attribution, reporting & ROI optimization' },
    { name: 'Finance', href: '/finance', icon: Wallet, desc: 'Invoicing, collections & approvals' },
    { name: 'Customer Support', href: '/support', icon: Headphones, desc: 'Instant AI ticket resolution' },
    { name: 'Leadership', href: '/leadership', icon: Users, desc: 'Live cross-department dashboards' },
    { name: 'Operations', href: '/operations', icon: Workflow, desc: 'Automate repetitive workflows' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-slate-900">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-white shadow-md shadow-blue-500/20">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>
              <span>YourBrand</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
              <Link to="/" className="hover:text-blue-600 transition-colors">Product</Link>
              
              {/* Solutions Dropdown */}
              <div className="relative" onMouseLeave={() => setSolutionsOpen(false)}>
                <button
                  onMouseEnter={() => setSolutionsOpen(true)}
                  onClick={() => setSolutionsOpen(!solutionsOpen)}
                  className={`flex items-center gap-1 hover:text-blue-600 transition-colors py-2 ${solutionsOpen || location.pathname !== '/' ? 'text-blue-600 font-semibold' : ''}`}
                >
                  Solutions <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${solutionsOpen ? 'rotate-180' : ''}`} />
                </button>

                {solutionsOpen && (
                  <div 
                    onMouseEnter={() => setSolutionsOpen(true)}
                    className="absolute left-0 top-full mt-1 w-72 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl shadow-slate-200/50 transition-all z-50"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5 mb-1">
                      Target Solutions
                    </div>
                    {solutions.map((sol) => {
                      const Icon = sol.icon;
                      const isActive = location.pathname === sol.href;
                      return (
                        <Link
                          key={sol.name}
                          to={sol.href}
                          onClick={() => setSolutionsOpen(false)}
                          className={`flex items-start gap-3 rounded-xl p-2.5 transition-all ${
                            isActive 
                              ? 'bg-blue-50/80 text-blue-700 font-medium' 
                              : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <div className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold">{sol.name}</div>
                            <div className="text-xs text-slate-500 line-clamp-1">{sol.desc}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Resources Dropdown */}
              <div className="relative" onMouseLeave={() => setResourcesOpen(false)}>
                <button
                  onMouseEnter={() => setResourcesOpen(true)}
                  onClick={() => setResourcesOpen(!resourcesOpen)}
                  className="flex items-center gap-1 hover:text-blue-600 transition-colors py-2"
                >
                  Resources <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${resourcesOpen ? 'rotate-180' : ''}`} />
                </button>

                {resourcesOpen && (
                  <div 
                    onMouseEnter={() => setResourcesOpen(true)}
                    className="absolute left-0 top-full mt-1 w-56 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-200/50 z-50"
                  >
                    <Link to="#" className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600">Documentation</Link>
                    <Link to="#" className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600">Case Studies</Link>
                    <Link to="#" className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600">Blog & Insights</Link>
                    <Link to="#" className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600">API Reference</Link>
                  </div>
                )}
              </div>

              <Link to="#" className="hover:text-blue-600 transition-colors">Pricing</Link>
              <Link to="#" className="hover:text-blue-600 transition-colors">About</Link>
            </nav>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={() => setDemoModalOpen(true)}
              className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors px-3 py-2"
            >
              Log in
            </button>

            <button
              onClick={() => window.location.href = '/#contact'}
              className="rounded-xl border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition-all active:scale-[0.98]"
            >
              Connect Now
            </button>

            <button
              onClick={() => setDemoModalOpen(true)}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-[0.98]"
            >
              Get Started
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-700 p-2"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu content */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-slate-100 bg-white px-6 py-4 space-y-4">
            <div className="font-semibold text-xs text-slate-400 uppercase tracking-wider">Solutions</div>
            <div className="grid grid-cols-1 gap-1">
              {solutions.map((sol) => (
                <Link
                  key={sol.name}
                  to={sol.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <sol.icon className="h-4 w-4 text-blue-600" />
                  {sol.name}
                </Link>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button 
                onClick={() => { setMobileMenuOpen(false); window.location.href = '/#contact'; }}
                className="w-full rounded-xl border border-blue-600 py-2.5 text-center text-sm font-semibold text-blue-600"
              >
                Connect Now
              </button>
              <button 
                onClick={() => { setMobileMenuOpen(false); setDemoModalOpen(true); }}
                className="w-full rounded-xl bg-blue-600 py-2.5 text-center text-sm font-semibold text-white"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      <DemoModal 
        isOpen={demoModalOpen} 
        onClose={() => setDemoModalOpen(false)} 
        defaultTopic={activeSolution || 'Platform'} 
      />
    </>
  );
}
