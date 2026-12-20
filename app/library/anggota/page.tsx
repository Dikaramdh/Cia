import { LibraryPage } from '@/components/library-page';
import dikadews from '@/components/img/Dikadews.png';
import dk from '@/components/img/dk.png';
import kgb from '@/components/img/kgb.jpg';
import kitrk from '@/components/img/kitrk.jpg';
import sikontol from '@/components/img/sikontol.jpg';
import zedong from '@/components/img/zedong.jpg';

type Member = { image: string; name: string; role: string };
const members: Member[] = [
  { image: dikadews.src, name: 'Dika Ramadhani', role: 'Direktur Eksekutif' },
  { image: dk.src, name: 'DK', role: 'Anggota' },
  { image: kgb.src, name: 'KGB', role: 'Anggota' },
  { image: kitrk.src, name: 'KITRK', role: 'Anggota' },
  { image: sikontol.src, name: 'Sikontol', role: 'Anggota' },
  { image: zedong.src, name: 'Zedong', role: 'Anggota' },
];

export default function AnggotaPage() {
  return <LibraryPage eyebrow="Anggota" title="Orang-orang di balik kerja kami." description="Kenali anggota, pemimpin, dan kolaborator yang membuat setiap gagasan menjadi gerakan."><section className="container library-content"><div className="member-grid">{members.map(({ image, name, role }) => <article key={name}><img src={image} alt={name} /><div className="member-info"><p className="eyebrow text-gold">{role}</p><h2>{name}</h2></div></article>)}</div></section></LibraryPage>;
}
