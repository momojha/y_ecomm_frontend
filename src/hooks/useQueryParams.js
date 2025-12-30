// frontend/src/hooks/useQueryParams.js
import { useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function useQueryParams() {
  const navigate = useNavigate();
  const { search, pathname } = useLocation();

  const get = useCallback(() => {
    return new URLSearchParams(search);
  }, [search]);

  const set = useCallback((obj) => {
    const params = new URLSearchParams();
    Object.entries(obj || {}).forEach(([k, v]) => {
      if (v === undefined || v === null) return;
      if (Array.isArray(v)) {
        v.forEach(x => { if (x !== undefined && x !== null && x !== '') params.append(k, x); });
      } else {
        if (v !== '') params.set(k, v);
      }
    });
    const qs = params.toString();
    navigate(`${pathname}${qs ? `?${qs}` : ''}`, { replace: true });
  }, [navigate, pathname]);

  return { get, set };
}
