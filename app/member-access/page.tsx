'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole } from 'lucide-react';
import logo from '@/components/img/cia.png';

export default function MemberAccess() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const result = await signIn('credentials', {
      identifier: String(form.get('identifier') ?? ''),
      password: String(form.get('password') ?? ''),
      redirect: false,
    });
    setLoading(false);
    if (result?.error) {
      setError('Email/username atau password salah.');
      return;
    }
    router.push('/member-portal');
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-navy text-white">
      <div className="grid min-h-screen lg:grid-cols-[1fr_.9fr]">
        <section className="relative hidden overflow-hidden lg:block">
          <img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85" alt="Agency workspace" className="absolute inset-0 h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-navy/70" />
          <div className="relative flex h-full flex-col justify-between p-12">
            <Link href="/" className="flex items-center gap-3"><Image src={logo} alt="CENTRAL INFORMATICS AGENCY" width={44} height={44} /><span className="text-xs font-bold tracking-[.12em]">CENTRAL INFORMATICS AGENCY</span></Link>
            <div><div className="eyebrow text-gold">Private / Internal</div><h1 className="display mt-5 max-w-lg text-6xl leading-[.95]">A space for<br /><em className="text-gold">the work between.</em></h1><p className="mt-6 max-w-sm text-sm leading-7 text-white/60">The member room is where our network stays connected, shares context, and keeps moving together.</p></div>
            <div className="text-[10px] uppercase tracking-[.16em] text-white/35">Secure member access</div>
          </div>
        </section>
        <section className="flex flex-col justify-between p-6 sm:p-12">
          <Link href="/" className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 hover:text-gold"><ArrowLeft size={15} /> Return to site</Link>
          <div className="mx-auto w-full max-w-sm py-20">
            <div className="mb-10 lg:hidden"><div className="eyebrow text-gold">CENTRAL INFORMATICS AGENCY</div><h1 className="display mt-4 text-4xl">Member room</h1></div>
            <div className="mb-10"><div className="mb-5 grid h-12 w-12 place-items-center border border-gold/70 text-gold"><LockKeyhole size={19} /></div><h2 className="display text-4xl">Welcome back.</h2><p className="mt-3 text-sm leading-6 text-white/50">Sign in to continue to the member room.</p></div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block"><span className="eyebrow mb-2 block text-white/45">Email or username</span><input name="identifier" required type="text" className="w-full border border-white/20 bg-white/5 px-4 py-3.5 text-sm outline-none focus:border-gold" placeholder="you@organization.org" /></label>
              <label className="block"><span className="eyebrow mb-2 block text-white/45">Password</span><div className="relative"><input name="password" required type={showPassword ? 'text' : 'password'} className="w-full border border-white/20 bg-white/5 px-4 py-3.5 pr-12 text-sm outline-none focus:border-gold" placeholder="••••••••••" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/45 hover:text-gold">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
              <label className="flex items-center gap-2 text-xs text-white/45"><input type="checkbox" className="accent-gold" /> Keep me signed in</label>
              {error && <p className="text-xs text-red-300">{error}</p>}
              <button disabled={loading} className="mt-4 flex w-full items-center justify-center gap-3 bg-gold py-4 text-xs font-bold uppercase tracking-[.16em] text-navy disabled:opacity-60">{loading ? 'Checking...' : 'Enter member room'} {!loading && <ArrowRight size={15} />}</button>
            </form>
            <p className="mt-8 border-t border-white/10 pt-6 text-center text-xs leading-5 text-white/35">Access is reserved for registered members.<br />Need help? Contact the administrator.</p>
          </div>
          <div className="text-[10px] uppercase tracking-widest text-white/25">Protected environment</div>
        </section>
      </div>
    </main>
  );
}
