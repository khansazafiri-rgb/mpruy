import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { watchKeyboard } from './lib/keyboard';
import './index.css';
import './experience.css';
import './styles/foundation.css';
import './styles/app.css';
import './styles/native.css';

watchKeyboard();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* useTransitions={false}: pergantian halaman diterapkan langsung seperti di React Router 6 (v7 membungkusnya dalam startTransition). */}
    <BrowserRouter useTransitions={false}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
