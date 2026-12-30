// Layar mulai aplikasi untuk yang belum masuk: logo dari pembuka naik ke atas, lalu pilihan Daftar atau Masuk.
import '@/styles/intro.css';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { LogoStack, useIntroDone } from './LogoIntro';

export default function Welcome() {
  const over = useIntroDone();
  const wasOver = useRef(over); // kembali dari Masuk atau Daftar: tanpa gerakan lagi
  const logo = useRef(null);
  const panel = useRef(null);
  useEffect(() => { document.title = 'MEDCOEL'; }, []);
  useLayoutEffect(() => {
    if (!over || wasOver.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = logo.current.getBoundingClientRect();
    const opts = { duration: 620, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' };
    logo.current.animate([{ transform: `translateY(${window.innerHeight / 2 - r.top - r.height / 2}px)` }, { transform: 'none' }], opts);
    panel.current.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], opts);
  }, [over]);
  return (
    <div className="st">
      <div className="st-logo"><div ref={logo}><LogoStack /></div></div>
      <main ref={panel} className="st-panel surface-forest">
        <h1>Belajar kedokteran bareng komunitas.</h1>
        <p>Materi, flashcard, dan latihan soal. Progresmu tersimpan di akun gratis.</p>
        <Link to="/daftar" className="btn btn-gold app-cta">Daftar gratis</Link>
        <Link to="/masuk" className="btn btn-outline-light app-cta">Masuk</Link>
        <Link to="/jelajah" className="st-peek">Lihat-lihat dulu</Link>
      </main>
    </div>
  );
}
