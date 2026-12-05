// Bahasa isi paket eksklusif: Indonesia (id) atau Inggris (en). Dipilih per perangkat, berlaku untuk semua mata kuliah.
// Isi bahasa Inggris dilayani server (?lang=en); string yang belum ada terjemahannya tetap tampil Indonesia.
import { useSyncExternalStore } from 'react';
import { getLanguage } from '@/i18n';

const KEY = 'medcoel.catatan.lang.v1';
const listeners = new Set();
let current = null;

function initial() {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'en' || v === 'id') return v;
  } catch { /* penyimpanan tidak tersedia: pakai bawaan */ }
  return getLanguage() === 'en' ? 'en' : 'id';
}

export const getContentLang = () => (current ??= initial());
export function setContentLang(lang) {
  const next = lang === 'en' ? 'en' : 'id';
  if (next === getContentLang()) return;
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
