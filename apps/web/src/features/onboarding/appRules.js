// Aturan tutorial di aplikasi. Murni, supaya bisa diuji:
// - yang mendaftar di aplikasi ini wajib menyelesaikan satu tutorial;
// - yang masuk dengan akun lama ditawari sekali per perangkat, dan harus menjawab ya atau tidak.
const norm = (v) => String(v || '').trim().toLowerCase();
export function tutorialMode({ app, me, signupId, offered }) {
  if (!app || !me) return 'none';
  const done = ['fk', 'dokter'].some((k) => me.tutorials?.[k] === 'done');
  if (signupId && norm(signupId) === norm(me.loginId) && !done) return 'required';
  return offered ? 'none' : 'offer';
}

const SIGNUP = 'medcoel_daftar_di_app';
const offerKey = (id) => `medcoel_tutorial_ditawari_${id}`;
const get = (k) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
const put = (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch { /* penyimpanan dimatikan */ } };

export const rememberSignup = (loginId) => put(SIGNUP, loginId);
export const markOffered = (me) => put(offerKey(me.id), '1');
export const readMode = (app, me) => tutorialMode({ app, me, signupId: get(SIGNUP), offered: !me || !!get(offerKey(me.id)) });
// Dicatat di perangkat juga: bila server sedang tidak terjangkau, orang yang sudah selesai tidak terkurung di tutorial.
export function finishRequired(me) { put(SIGNUP, ''); if (me) markOffered(me); }
