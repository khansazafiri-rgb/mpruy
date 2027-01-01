// Titik masuk Catatan Dokter Muda (DM): rute dalam. Wajib login (dijaga di App.jsx).
import { Navigate, Route, Routes } from 'react-router-dom';
import '@/styles/cards.css';
import '@/styles/catatan-pa.css';
import '@/styles/catatan-dm.css';
import Entry from './Entry';
import { BabPage, ButirLink, Cakupan, Cari, KartuDek, KartuIndex } from './Pages';
import { Hub, SkdiPage, StaseList, StasePage } from './Beranda';
import { DM } from './dmApi';

export default function CatatanDm() {
  return (
    <div className="dm-root pa-root" lang="id">
      <Routes>
        <Route index element={<Hub />} />
        <Route path="stase" element={<StaseList />} />
        <Route path="stase/:kode" element={<StasePage />} />
        <Route path="skdi" element={<SkdiPage />} />
        <Route path="cari" element={<Cari />} />
        <Route path="cakupan" element={<Cakupan />} />
        <Route path="kartu" element={<KartuIndex />} />
        <Route path="kartu/:bab" element={<KartuDek />} />
        <Route path="kartu/:bab/:butir" element={<KartuDek />} />
        <Route path="butir/:butir" element={<ButirLink />} />
        <Route path=":bab" element={<BabPage />} />
        <Route path=":bab/:butir" element={<Entry />} />
        <Route path="*" element={<Navigate to={DM} replace />} />
      </Routes>
    </div>
  );
}
