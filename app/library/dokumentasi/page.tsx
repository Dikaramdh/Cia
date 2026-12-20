import { LibraryPage } from '@/components/library-page';

const sessions = [
  ['https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=85', 'Ruang Percakapan #04', 'Sesi dialog tentang masa depan kolaborasi publik.', '12 Desember 2025'],
  ['https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=85', 'Membangun dari Komunitas', 'Dokumentasi lokakarya bersama para penggerak lokal.', '08 November 2025'],
  ['https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85', 'Open Studio: Ide yang Bergerak', 'Sesi berbagi proses riset dan pengembangan program.', '21 Oktober 2025'],
];

export default function DokumentasiPage() { return <LibraryPage eyebrow="Sesi dokumentasi" title="Momen-momen yang layak diingat." description="Kumpulan sesi, diskusi, dan kegiatan yang merekam perjalanan ide menjadi aksi."><section className="container library-content"><div className="documentation-grid">{sessions.map(([image, title, description, date]) => <article key={title}><img src={image} alt="" /><div className="doc-copy"><p className="eyebrow text-gold">{date}</p><h2>{title}</h2><p>{description}</p><a href="#dokumentasi">Lihat sesi →</a></div></article>)}</div></section></LibraryPage>; }
