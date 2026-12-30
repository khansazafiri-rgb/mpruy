import { useEffect } from 'react';
import OpenInBrowser from '../app/OpenInBrowser';

// Atlas (kode viewer, model, thumbnail) tidak ikut dikemas ke aplikasi HP: izin rilisnya belum beres
// (licensing/commercial-release.json, produk atlas-viewer). Sampai itu selesai, aplikasi mengarahkan ke situs.
export default function AnatomyInBrowser({ path }) {
  useEffect(() => { document.title = 'Anatomi Manusia | MEDCOEL'; }, []);
  return (
    <main className="device-frame overflow-y-auto">
      <div className="grid min-h-full place-items-center">
        <OpenInBrowser title="Anatomi dibuka di browser" path={path}>Atlas 3D, kuis anatomi, dan Live 4D Lab belum tersedia di dalam aplikasi. Kamu bisa membukanya di situs MEDCOEL. Kalau diminta, masuk dengan akun yang sama.</OpenInBrowser>
      </div>
    </main>
  );
}
