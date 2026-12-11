import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import Logo from './Logo';
import { NAV, SITE } from '../data/site';

const MOBILE = [{ to: '/', label: 'Home' }, ...NAV, { to: '/partners', label: 'Clients & partners' }, { to: '/policies', label: 'HSE & policies' }];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white shadow-md shadow-navy/10">
      <div className={`hidden overflow-hidden bg-navy text-xs text-white/85 transition-all duration-300 lg:block ${scrolled ? 'max-h-0' : 'max-h-10'}`}>
        <div className="wrap flex h-10 items-center justify-between">
          <span className="flex items-center gap-2"><MapPin size={13} className="text-gold" /> {SITE.address[0]}, {SITE.address[1]}</span>
          <span className="flex items-center gap-6">
            {SITE.phone && <a href={`tel:${SITE.tel}`} className="flex items-center gap-2 hover:text-gold"><Phone size={13} className="text-gold" /> {SITE.phone}</a>}
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-gold"><Mail size={13} className="text-gold" /> {SITE.email}</a>
          </span>
        </div>
      </div>
      <div className="wrap flex h-20 items-center justify-between">
        <Link to="/" aria-label="TEDAC Engineering home"><Logo className="h-12" /></Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `border-b-2 py-1 text-sm font-semibold transition-colors hover:text-navy-700 ${isActive ? 'border-gold text-navy' : 'border-transparent text-navy/80'}`}>{n.label}</NavLink>
          ))}
          <Link to="/contact" className="btn-gold !py-2.5">Request a quote</Link>
        </nav>
        <button className="text-navy lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X size={28} /> : <Menu size={28} />}</button>
      </div>
      {open && (
        <div className="max-h-[calc(100svh-5rem)] overflow-auto border-t border-slate-200 bg-white pb-6 lg:hidden">
          <div className="wrap">
            {MOBILE.map((n) => <NavLink key={n.to} to={n.to} className="block border-b border-slate-100 py-3.5 font-semibold text-navy">{n.label}</NavLink>)}
            <Link to="/contact" className="btn-navy mt-5 w-full">Request a quote</Link>
          </div>
        </div>
      )}
    </header>
  );
}
