import { SiteHeader } from '@/components/site-header';
import { HomeHero } from '@/components/home-hero';
import { Footer } from '@/components/footer';

export default function Home() {
  return <main><SiteHeader /><HomeHero />
    <section id="tentang" className="container intro-section"><p className="eyebrow text-gold">01 / Tentang kami</p><h2>Kami bekerja untuk hal-hal yang membuat Indonesia bergerak maju.</h2><p className="intro-copy">CENTRAL INFORMATICS AGENCY adalah ruang kolaborasi bagi orang-orang, gagasan, dan organisasi yang ingin memberi dampak nyata.</p></section>
    <section id="visi-misi" className="mission-section"><div className="container mission-grid"><div><p className="eyebrow text-gold">02 / Visi & misi</p><h2>Menjadi penggerak perubahan yang terpercaya.</h2></div><div><p className="mission-label">Visi</p><p className="mission-text">Membangun masa depan Indonesia melalui kolaborasi, inovasi, dan penguatan kapasitas manusia.</p><p className="mission-label">Misi</p><p className="mission-text">Menghubungkan talenta terbaik dengan gagasan yang bermakna untuk menghasilkan solusi yang berkelanjutan.</p></div></div></section>
    <section id="program" className="container program-section"><p className="eyebrow text-gold">03 / Program</p><h2>Ruang untuk bertumbuh dan berkontribusi.</h2><div className="program-grid"><article><span>01</span><h3>Riset & wawasan</h3><p>Pengetahuan yang membantu kita memahami tantangan dengan lebih jernih.</p></article><article><span>02</span><h3>Pengembangan talenta</h3><p>Program untuk memperkuat kapasitas individu dan organisasi.</p></article><article><span>03</span><h3>Kolaborasi publik</h3><p>Kerja bersama lintas sektor untuk dampak yang lebih besar.</p></article></div></section>
    <section id="berita" className="news-section"><div className="container news-inner"><div><p className="eyebrow text-gold">04 / Berita terbaru</p><h2>Catatan dari perjalanan kami.</h2></div><a href="#contact" className="text-link">Lihat semua berita →</a></div></section><Footer /></main>;
}
