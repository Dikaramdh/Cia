import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'CENTRAL INFORMATICS AGENCY | Institusi Strategis', description: 'CENTRAL INFORMATICS AGENCY — strategic information, civic technology, and institutional capability.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }
