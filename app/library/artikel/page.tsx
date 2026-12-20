import { LibraryPage } from '@/components/library-page';

const articles = [
  ['Menemukan arah di tengah perubahan', 'Riset & wawasan', 'Bagaimana organisasi dapat tetap berorientasi pada tujuan ketika dunia bergerak begitu cepat.', '15.12.25'],
  ['Mengapa ruang aman penting bagi ide baru', 'Catatan lapangan', 'Tentang mendengar lebih dalam, menguji asumsi, dan memberi kesempatan bagi gagasan untuk tumbuh.', '28.11.25'],
  ['Kolaborasi bukan sekadar bekerja bersama', 'Perspektif', 'Tiga prinsip yang membantu kolaborasi lintas sektor menghasilkan dampak yang tahan lama.', '06.11.25'],
  ['Membaca masa depan melalui manusia', 'Wawasan', 'Pelajaran dari komunitas yang mengubah tantangan menjadi sumber daya bersama.', '19.10.25'],
];

export default function ArtikelPage() { return <LibraryPage eyebrow="Artikel" title="Catatan untuk memahami dunia." description="Artikel, perspektif, dan gagasan yang kami kumpulkan dari proses belajar bersama."><section className="container library-content"><div className="article-list">{articles.map(([title, category, excerpt, date], index) => <article key={title}><span className="article-number">0{index + 1}</span><div><p className="eyebrow text-gold">{category} · {date}</p><h2>{title}</h2><p>{excerpt}</p><a href="#artikel">Baca artikel lengkap →</a></div></article>)}</div></section></LibraryPage>; }
