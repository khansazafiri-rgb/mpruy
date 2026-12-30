// Taburan kecil saat jawaban benar atau tumpukan selesai. Hilang bila perangkat memakai "kurangi gerakan".
import '@/styles/app-play.css';

const COLORS = ['--gold', '--brand', '--mint', '--coral', '--academic'];
export default function Confetti({ count = 18 }) {
  return (
    <span className="cf" aria-hidden>
      {Array.from({ length: count }, (_, i) => {
        const a = (Math.PI * (i + 0.5)) / count;
        const r = 90 + ((i * 47) % 80);
        return <i key={i} style={{ '--x': `${Math.round(-Math.cos(a) * r * 1.4)}px`, '--y': `${Math.round(-Math.sin(a) * r)}px`, '--r': `${(i * 97) % 360}deg`, background: `rgb(var(${COLORS[i % COLORS.length]}))`, animationDelay: `${(i % 4) * 25}ms` }} />;
      })}
    </span>
  );
}
