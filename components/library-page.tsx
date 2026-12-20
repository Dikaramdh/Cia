import { SiteHeader } from '@/components/site-header';
import { Footer } from '@/components/footer';

type LibraryPageProps = { eyebrow: string; title: string; description: string; children: React.ReactNode };

export function LibraryPage({ eyebrow, title, description, children }: LibraryPageProps) {
  return <main><SiteHeader /><section className="library-hero"><div className="container"><p className="eyebrow text-gold">Library / {eyebrow}</p><h1>{title}</h1><p>{description}</p></div></section>{children}<Footer /></main>;
}
