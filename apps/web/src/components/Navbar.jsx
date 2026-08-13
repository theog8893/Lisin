import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X, Sparkles } from 'lucide-react';

const NAV = [
  { label: 'Problems We Solve', href: '#services' },
  { label: 'Solutions', href: '#approach' },
  { label: 'Case Studies', href: '#results' },
  { label: 'About', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/85 backdrop-blur-md border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-[80rem] px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#top"
          className="font-display text-xl font-700 tracking-tight flex items-center gap-2 rounded-full bg-slate-200/90 px-3 py-1.5"
        >
          <span className="grid place-items-center h-8 w-8 rounded-lg bg-[hsl(var(--accent))] text-white">
            <Sparkles className="h-4 w-4" strokeWidth={2.2} />
          </span>

          <span className="text-slate-900">
            Lisin<span className="text-[hsl(var(--accent))]">.ai</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            Book a Call
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="md:hidden bg-background border-b border-border px-6 py-4 flex flex-col gap-4">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Book a Call
          </a>
        </div>
      )}
    </header>
  );
}
