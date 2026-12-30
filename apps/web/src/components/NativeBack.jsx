import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { backAction } from '@/lib/backAction';
import { flowBack, isNative } from '@/lib/native';

// Tombol/gestur Back Android. MainActivity.java memanggil window.medcoelBack();
// jawaban "exit" berarti aplikasi diminimalkan, selain itu sudah ditangani di sini.
export default function NativeBack() {
  const nav = useNavigate();
  useEffect(() => {
    if (!isNative) return undefined;
    window.medcoelBack = () => {
      const dialog = [...document.querySelectorAll('[role="dialog"]')].some((el) => el.getClientRects().length > 0);
      if (!dialog && flowBack.current) { flowBack.current(); return 'handled'; }
      const action = backAction({ dialog, pathname: window.location.pathname, canGoBack: (window.history.state?.idx || 0) > 0 });
      if (action === 'exit') return 'exit';
      if (action === 'close-dialog') document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      else if (action === 'back') nav(-1);
      else nav(action === 'landing' ? '/' : '/beranda', { replace: true });
      return 'handled';
    };
    return () => { delete window.medcoelBack; };
  }, [nav]);
  return null;
}
