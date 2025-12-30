// frontend/src/components/UI/Notifications.jsx
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

/**
 * NotificationsProvider
 * - provides useToast() and useModal() hooks
 *
 * Usage:
 * - Wrap your app with <NotificationsProvider> in App.js (around BrowserRouter)
 * - Call const toast = useToast(); toast.success('Saved');
 * - Call const modal = useModal(); await modal.confirm({ title:'Confirm', body:'Delete?' })
 */

// --- Contexts
const ToastsContext = createContext(null);
const ModalContext = createContext(null);

// --- Provider
export function NotificationsProvider({ children }) {
  // toasts: { id, type, message, timeout }
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(1);

  // modal queue: one at a time
  const [modalState, setModalState] = useState(null);
  const modalQueue = useRef([]);

  // add toast
  const addToast = useCallback(({ type = 'info', message = '', timeout = 3500 }) => {
    const id = toastId.current++;
    setToasts(prev => [...prev, { id, type, message }]);
    if (timeout > 0) setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), timeout);
    return id;
  }, []);

  const removeToast = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), []);

  // modal control using promises
  const enqueueModal = useCallback(({ title = '', body = '', okLabel = 'OK', cancelLabel = 'Cancel', allowCancel = true }) => {
    return new Promise((resolve) => {
      modalQueue.current.push({ title, body, okLabel, cancelLabel, allowCancel, resolve });
      // if no modal active, show immediately
      if (!modalState && modalQueue.current.length === 1) {
        const next = modalQueue.current[0];
        setModalState(next);
      }
    });
  }, [modalState]);

  const resolveModal = useCallback((val) => {
    const current = modalQueue.current.shift();
    if (current && current.resolve) current.resolve(val);
    if (modalQueue.current.length > 0) {
      setModalState(modalQueue.current[0]);
    } else {
      setModalState(null);
    }
  }, []);

  // expose APIs
  const toastsApi = {
    success: (msg, timeout) => addToast({ type: 'success', message: msg, timeout }),
    info: (msg, timeout) => addToast({ type: 'info', message: msg, timeout }),
    error: (msg, timeout) => addToast({ type: 'error', message: msg, timeout }),
    raw: addToast,
    remove: removeToast
  };

  const modalApi = {
    confirm: async (opts) => {
      const res = await enqueueModal({ ...opts, okLabel: opts?.okLabel || 'OK', cancelLabel: opts?.cancelLabel || 'Cancel' });
      return Boolean(res);
    },
    alert: async (opts) => {
      // alert shows OK only
      const res = await enqueueModal({ ...opts, okLabel: opts?.okLabel || 'OK', cancelLabel: null, allowCancel: false });
      return true;
    },
    enqueue: enqueueModal
  };

  return (
    <ToastsContext.Provider value={toastsApi}>
      <ModalContext.Provider value={modalApi}>
        {children}
        <ToastsHost toasts={toasts} remove={removeToast} />
        <ModalHost modal={modalState} resolveModal={resolveModal} />
      </ModalContext.Provider>
    </ToastsContext.Provider>
  );
}

// --- Hooks
export function useToast() {
  const ctx = useContext(ToastsContext);
  if (!ctx) throw new Error('useToast must be used inside NotificationsProvider');
  return ctx;
}
export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used inside NotificationsProvider');
  return ctx;
}

// --- ToastsHost component
function ToastsHost({ toasts = [], remove }) {
  return (
    <div style={hostStyle}>
      {toasts.map(t => (
        <div key={t.id} style={{ ...toastStyle, ...(t.type === 'success' ? toastSuccess : t.type === 'error' ? toastError : toastInfo) }}>
          <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 13 }}>{t.type.toUpperCase()}</div>
          <div style={{ fontSize: 13 }}>{t.message}</div>
          <button onClick={() => remove(t.id)} style={toastClose}>✕</button>
        </div>
      ))}
    </div>
  );
}

// --- ModalHost component
function ModalHost({ modal, resolveModal }) {
  if (!modal) return null;
  const { title, body, okLabel = 'OK', cancelLabel = 'Cancel', allowCancel = true } = modal;
  return (
    <div style={modalOverlay}>
      <div style={modalBox}>
        {title && <div style={{ fontWeight: 800, marginBottom: 8 }}>{title}</div>}
        <div style={{ marginBottom: 16, color: '#333' }}>{body}</div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          {allowCancel && cancelLabel && <button onClick={() => resolveModal(false)} style={modalBtn}>{cancelLabel}</button>}
          <button onClick={() => resolveModal(true)} style={{ ...modalBtn, background: '#111', color: '#fff' }}>{okLabel}</button>
        </div>
      </div>
    </div>
  );
}

// --- Styles
const hostStyle = {
  position: 'fixed', right: 16, top: 16, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 99999, maxWidth: 320
};
const toastStyle = {
  position: 'relative', padding: 12, borderRadius: 8, boxShadow: '0 8px 20px rgba(0,0,0,0.08)', color: '#fff'
};
const toastSuccess = { background: '#0a8d48' };
const toastError = { background: '#d63638' };
const toastInfo = { background: '#2b6cb0' };
const toastClose = { position: 'absolute', right: 8, top: 8, border: 'none', background: 'transparent', color: 'rgba(255,255,255,0.9)', cursor: 'pointer' };

const modalOverlay = {
  position: 'fixed', left: 0, top: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999999
};
const modalBox = { background: '#fff', padding: 18, borderRadius: 10, maxWidth: 520, width: '90%', boxShadow: '0 12px 36px rgba(0,0,0,0.12)' };
const modalBtn = { padding: '8px 12px', borderRadius: 8, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' };
