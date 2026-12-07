// Titik masuk Catatan Dokter Muda (DM): rute dalam. Wajib login (dijaga di App.jsx).
import { Navigate, Route, Routes } from 'react-router-dom';
import '@/styles/catatan-dm.css';
import Entry from './Entry';
import { BabPage, Cakupan, Cari, Hub, KartuDek, KartuIndex } from './Pages';
import { DM } from './dmApi';

export default function CatatanDm() {
  return (
    <div className="dm-root">
      <Routes>
        <Route index element={<Hub />} />
        <Route path="cari" element={<Cari />} />
        <Route path="cakupan" element={<Cakupan />} />
        <Route path="kartu" element={<KartuIndex />} />
        <Route path="kartu/:bab" element={<KartuDek />} />
        <Route path="kartu/:bab/:butir" element={<KartuDek />} />
        <Route path=":bab" element={<BabPage />} />
        <Route path=":bab/:butir" element={<Entry />} />
        <Route path="*" element={<Navigate to={DM} replace />} />
      </Routes>
    </div>
  );
}
