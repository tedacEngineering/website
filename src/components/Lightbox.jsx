import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

// Full-screen photo viewer: Esc closes, arrow keys move between photos.
export default function Lightbox({ items, index, onClose, onChange }) {
  useEffect(() => {
    if (index === null) return undefined;
    const f = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', f);
    return () => { window.removeEventListener('keydown', f); document.body.style.overflow = ''; };
  }, [index, items.length, onClose, onChange]);
  if (index === null) return null;
  const it = items[index];
  const btn = 'absolute grid h-12 w-12 place-items-center bg-navy text-white transition-colors hover:bg-gold hover:text-navy';
  return (
    <div className="fixed inset-0 z-[90] bg-navy-950/95" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={onClose}>
      <button onClick={onClose} aria-label="Close" className={`${btn} right-4 top-4`}><X size={22} /></button>
      <button onClick={(e) => { e.stopPropagation(); onChange((index - 1 + items.length) % items.length); }} aria-label="Previous photo" className={`${btn} left-4 top-1/2 -translate-y-1/2`}><ChevronLeft size={24} /></button>
      <button onClick={(e) => { e.stopPropagation(); onChange((index + 1) % items.length); }} aria-label="Next photo" className={`${btn} right-4 top-1/2 -translate-y-1/2`}><ChevronRight size={24} /></button>
      <div className="grid h-full place-items-center p-4 pb-14 md:px-24" onClick={(e) => e.stopPropagation()}>
        <img src={it.src} alt={it.alt} className="max-h-full max-w-full object-contain" />
      </div>
      <p className="absolute inset-x-0 bottom-4 text-center font-mono text-xs text-white/70">{index + 1} / {items.length}</p>
    </div>
  );
}
