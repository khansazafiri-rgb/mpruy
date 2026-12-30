// Pembuka saat aplikasi dibuka dari awal: logo tergambar, bintangnya muncul, lalu nama MEDCOEL.
// Sekali per pembukaan; bisa dilewati dengan ketukan.
import '@/styles/intro.css';
import { useEffect, useId, useState, useSyncExternalStore } from 'react';
import logoFull from '@/assets/logo-full.webp';
import logoMark from '@/assets/logo-mark.webp';
import { isApp } from '@/lib/native';

const PLAY = 2100, FADE = 320, MAX_WAIT = 6000;
let done = !isApp;
const subs = new Set();
const finish = () => { if (!done) { done = true; subs.forEach((f) => f()); } };
/** true begitu pembuka mulai menghilang. */
export const useIntroDone = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => done);

/** Logo tegak: lambang di atas, nama di bawah. `draw` = garis lambang digambar dari nol. */
export function LogoStack({ draw = false }) {
  const id = useId();
  return (
    <span className={draw ? 'lg is-draw' : 'lg'} role="img" aria-label="MEDCOEL">
      <svg viewBox="0 0 256 256" aria-hidden>
        <defs>
          <mask id={`${id}g`} maskUnits="userSpaceOnUse" x="0" y="0" width="256" height="256">
            <g fill="none" stroke="#fff" strokeWidth="47">
              <path className="lg-a" pathLength="1" d="M184 29H15V232H240" />
              <path className="lg-b" pathLength="1" d="M184 77H62V185H221V84" />
            </g>
          </mask>
          <clipPath id={`${id}s`}><rect x="186" y="6" width="70" height="77" /></clipPath>
        </defs>
        {draw && <image className="lg-track" href={logoMark} width="256" height="256" />}
        <image href={logoMark} width="256" height="256" mask={draw ? `url(#${id}g)` : undefined} />
        {draw && <g className="lg-star"><image href={logoMark} width="256" height="256" clipPath={`url(#${id}s)`} /></g>}
      </svg>
      <i className="lg-name" style={{ backgroundImage: `url(${logoFull})` }} aria-hidden />
    </span>
  );
}

export default function LogoIntro({ ready }) {
  const [played, setPlayed] = useState(false);
  const [gone, setGone] = useState(done);
  const over = useIntroDone();
  useEffect(() => {
    if (done) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const a = setTimeout(() => setPlayed(true), still ? 700 : PLAY);
    const b = setTimeout(finish, MAX_WAIT); // server lambat: jangan menahan orang di logo
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  useEffect(() => { if (played && ready) finish(); }, [played, ready]);
  useEffect(() => { if (!over) return undefined; const t = setTimeout(() => setGone(true), FADE); return () => clearTimeout(t); }, [over]);
  if (gone) return null;
  return <div className={over ? 'intro is-out' : 'intro'} onClick={() => setPlayed(true)}><LogoStack draw /></div>;
}
