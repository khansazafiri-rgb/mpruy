// Lembar bawah saat tamu membuka sesuatu yang butuh akun.
import { Link } from 'react-router-dom';
import Mascot from '@/components/Mascot';
import { Modal } from '@/components/ui';

export default function LockSheet({ item, onClose }) {
  const back = item ? encodeURIComponent(item.to) : '';
  return (
    <Modal open={!!item} onClose={onClose} size="sm" title={item ? `Masuk untuk membuka ${item.name}` : ''}>
      <div className="lock-sheet">
        <Mascot name="kori" mood="wave" size={96} label="" />
        <p>Akunnya gratis. Jawaban dan progresmu tersimpan, jadi bisa lanjut kapan saja.</p>
        <Link className="btn-primary app-cta" to="/daftar">Daftar gratis</Link>
        <Link className="btn-secondary app-cta" to={`/masuk?lanjut=${back}`}>Saya sudah punya akun</Link>
      </div>
    </Modal>
  );
}
