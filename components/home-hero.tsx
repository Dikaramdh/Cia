'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const slides = [
  { image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=85', kicker: 'Membangun masa depan bersama', title: "Kami hadir untuk memperkuat\nSirkel.", body: 'Menjembatani ide, talenta, dan kolaborasi untuk menciptakan perubahan yang berdampak.', href: '#visi-misi', cta: 'Lihat visi & misi' },
  { image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2200&q=85', kicker: 'Kolaborasi yang berarti', title: 'Ide besar dimulai\ndari satu percakapan.\nHIHU', body: 'Kami mempertemukan orang-orang yang peduli untuk mengerjakan hal-hal yang penting.', href: '#tentang', cta: 'Tentang kami' },
  { image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=85', kicker: 'Ruang untuk bertumbuh', title: 'Menyiapkan pemimpin\nuntuk hari esok.', body: 'Program, pengetahuan, dan komunitas untuk mereka yang ingin bergerak lebih jauh.', href: '#program', cta: 'Jelajahi program' },
];

export function HomeHero() {
  const [active, setActive] = useState(0);
  const touchStart = useRef<number | null>(null);
  const go = (direction: number) => setActive((current) => (current + direction + slides.length) % slides.length);
  useEffect(() => { const timer = window.setInterval(() => go(1), 7000); return () => window.clearInterval(timer); }, []);
  return <section className="hero-carousel" aria-label="Sorotan utama"
    onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
    onTouchEnd={(event) => { if (touchStart.current === null) return; const distance = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(distance) > 45) go(distance > 0 ? -1 : 1); touchStart.current = null; }}>
    {slides.map((slide, index) => <div key={slide.title} className={`hero-slide ${index === active ? 'is-active' : ''}`} aria-hidden={index !== active}>
      <img src={slide.image} alt="" /><div className="hero-shade" /><div className="container hero-content"><div className="hero-copy"><p className="eyebrow text-gold">{slide.kicker}</p><h1>{slide.title.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</h1><p className="hero-description">{slide.body}</p><a className="hero-cta" href={slide.href}>{slide.cta} <ArrowRight size={18} /></a></div></div>
    </div>)}
    <button className="hero-arrow hero-arrow-left" onClick={() => go(-1)} aria-label="Slide sebelumnya"><ArrowLeft size={26} /></button><button className="hero-arrow hero-arrow-right" onClick={() => go(1)} aria-label="Slide berikutnya"><ArrowRight size={26} /></button>
    <div className="hero-dots" aria-label="Pilih slide">{slides.map((slide, index) => <button key={slide.title} className={index === active ? 'is-active' : ''} onClick={() => setActive(index)} aria-label={`Slide ${index + 1}`} />)}</div>
  </section>;
}
