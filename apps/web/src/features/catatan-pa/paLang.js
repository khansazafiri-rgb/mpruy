// Bahasa isi paket eksklusif: Indonesia (id) atau Inggris (en). Dipilih per perangkat.
// Pilihan bahasa HANYA ada di Skimming (tabulasi) semua mata kuliah dan di Farmakologi; selain itu selalu Indonesia.
// Isi bahasa Inggris dilayani server (?lang=en); string yang belum ada terjemahannya tetap tampil Indonesia.
import { useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';

const KEY = 'medcoel.catatan.lang.v1';
const listeners = new Set();
let current = null;

function initial() {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'en' || v === 'id') return v;
  } catch { /* penyimpanan tidak tersedia: pakai bawaan */ }
  return 'id';
}

/** Halaman yang punya pilihan bahasa: Skimming (semua mata kuliah) dan seluruh Farmakologi. */
export const langAvailable = () => {
  try { return /\/catatan-pa\/(farmakologi(\/|$)|[^/]+\/skimming(\/|$))/.test(window.location.pathname); } catch { return false; }
};
export function useLangAvailable() { useLocation(); return langAvailable(); }

const preferred = () => (current ??= initial());
export const getContentLang = () => (langAvailable() ? preferred() : 'id');
export function setContentLang(lang) {
  const next = lang === 'en' ? 'en' : 'id';
  if (next === preferred()) return;
  current = next;
  try { localStorage.setItem(KEY, next); } catch { /* abaikan */ }
  listeners.forEach((l) => l());
}
const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };

export function useContentLang() {
  return [useSyncExternalStore(subscribe, getContentLang, () => 'id'), setContentLang];
}

/** Tambahkan ?lang=en bila perlu (untuk jalur API konten). */
export const withLang = (path, lang) => (path && lang === 'en' ? `${path}${path.includes('?') ? '&' : '?'}lang=en` : path);
