// Tutorial di aplikasi: wajib bagi yang baru mendaftar, ditawarkan (harus dijawab) bagi yang masuk di perangkat baru.
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useDarkStatusBar } from '@/lib/native';
import { markTutorial, tutorialStatus } from '@/lib/tutorial';
import '@/styles/onboarding.css';
import '@/styles/app-play.css';
import { markOffered, readMode } from './appRules';
import Speech from './Speech';
import { CHOOSER_EVENT, quietPath, TUTORIAL_ROUTES } from './state';
import TutorialChooser from './TutorialChooser';
import UnerNotice, { UNER_SEMESTER } from './UnerNotice';

function Offer({ me, onYes, onNo }) {
  useDarkStatusBar(true);
  useEffect(() => {
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; };
  }, []);
  const name = (me.name || '').trim().split(/\s+/)[0];
  return (
    <div className="onb-overlay onb-offer" role="dialog" aria-modal="true" aria-label="Tawaran tutorial">
      <div>
        <Speech mascot="kori" mood="wave" size={170} layout="hero" title={`Hai${name ? `, ${name}` : ''}! Mau ditemani tutorial?`} text="Sekitar 5 menit. Kamu coba langsung cara belajar di aplikasi ini. Kalau sudah hafal jalannya, boleh langsung belajar." />
        <div className="onb-offer-act">
          <button type="button" className="btn btn-gold app-cta" onClick={onYes}>Ya, mulai tutorial</button>
          <button type="button" className="btn btn-outline-light app-cta" onClick={onNo}>Tidak, langsung belajar</button>
        </div>
      </div>
    </div>
  );
}

export default function AppTutorialGate() {
  const { me, refresh, logout } = useAuth();
  const { pathname, search } = useLocation();
  const nav = useNavigate();
  const [step, setStep] = useState('ask'); // tawaran: 'ask' lalu 'choose'
  const [manual, setManual] = useState(false);
  const [, tick] = useState(0);
  useEffect(() => {
    const open = () => setManual(true);
    window.addEventListener(CHOOSER_EVENT, open);
    return () => window.removeEventListener(CHOOSER_EVENT, open);
  }, []);

  const mode = readMode(true, me);
  const inTutorial = pathname.startsWith('/tutorial') || (pathname === '/simulasi-dokter' && /tutorial=1/.test(search));
  if (!me || inTutorial) return null;

  const pick = (key) => { if (mode === 'offer') markOffered(me); setManual(false); nav(TUTORIAL_ROUTES[key]); };
  const decline = async () => {
    markOffered(me); tick((n) => n + 1);
    try {
      for (const k of ['fk', 'dokter']) if (!tutorialStatus(me, k)) await markTutorial(k, 'skipped');
      await refresh();
    } catch { /* jawaban sudah dicatat di perangkat ini */ }
  };

  if (mode === 'required') return <TutorialChooser me={me} required onPick={pick} onLogout={() => { logout(); nav('/masuk'); }} />;
  if (mode === 'offer') return step === 'ask' ? <Offer me={me} onYes={() => setStep('choose')} onNo={decline} /> : <TutorialChooser me={me} onPick={pick} onClose={() => setStep('ask')} closeLabel="Kembali" />;
  if (manual) return <TutorialChooser me={me} onPick={pick} onClose={() => setManual(false)} />;
  return Number(me.semester) === UNER_SEMESTER && (me.role || 'user') === 'user' && !quietPath(pathname) ? <UnerNotice me={me} /> : null;
}
