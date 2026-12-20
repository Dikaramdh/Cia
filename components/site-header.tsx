'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { ChevronDown, Menu, X } from './icons';
import logo from './img/cia.png';

const links = [['Tentang kami', '#tentang'], ['Visi & misi', '#visi-misi'], ['Program', '#program'], ['Berita', '#berita']];
const libraryLinks = [['Anggota', '/library/anggota'], ['Sesi dokumentasi', '/library/dokumentasi'], ['Artikel', '/library/artikel'], ['Maps organisasi', '/library/maps']];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  return <header className="site-header"><div className="main-nav"><div className="container nav-inner">
      <Link href="/" className="brand"><Image src={logo} alt="CENTRAL INFORMATICS AGENCY" width={44} height={44} className="h-11 w-11 object-contain" /><span>CENTRAL INFORMATICS AGENCY</span></Link>
      <nav className="desktop-nav">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}<div className="library-wrap"><button className="library-button" onClick={() => setLibraryOpen(!libraryOpen)} aria-expanded={libraryOpen}>Library <ChevronDown size={16} className={libraryOpen ? 'rotate-180' : ''} /></button><div className={`library-menu ${libraryOpen ? 'is-open' : ''}`}>{libraryLinks.map(([label, href]) => <a key={label} href={href} onClick={() => setLibraryOpen(false)}>{label}</a>)}</div></div></nav>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Buka menu">{open ? <X /> : <Menu />}</button>
    </div>{open && <nav className="mobile-nav">{links.map(([label, href]) => <a onClick={() => setOpen(false)} key={label} href={href}>{label}</a>)}<button className="mobile-library-toggle" onClick={() => setLibraryOpen(!libraryOpen)}>Library <ChevronDown size={15} /></button>{libraryOpen && <div className="mobile-library-menu">{libraryLinks.map(([label, href]) => <a onClick={() => setOpen(false)} key={label} href={href}>{label}</a>)}</div>}</nav>}</div>
  </header>;
}
