// frontend/src/components/Filters.jsx
import React, { useEffect, useMemo, useState } from 'react';
import useQueryParams from '../hooks/useQueryParams';

/**
 * Upgraded Filters component (multi-select + chips + debounced search)
 *
 * Props:
 *  - filters: object (may contain q, categories[], ageGroups[], colors[], page, limit)
 *  - setFilters: function to update filters (fn or setter)
 *  - categories: array of strings
 *  - ageGroups: array of strings
 *  - colors: array of strings
 */

function debounce(fn, wait = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

export default function Filters({
  filters = {},
  setFilters = () => {},
  categories = [],
  ageGroups = [],
  colors = []
}) {
  const qp = useQueryParams();

  // local UI state for multi-select controls
  const [localSearch, setLocalSearch] = useState(filters.q || '');
  const [selectedCats, setSelectedCats] = useState(new Set(filters.categories || (filters.category ? [filters.category] : [])));
  const [selectedAges, setSelectedAges] = useState(new Set(filters.ageGroups || (filters.ageGroup ? [filters.ageGroup] : [])));
  const [selectedColors, setSelectedColors] = useState(new Set(filters.colors || []));

  // sync when parent filters change (e.g. route change)
  useEffect(() => {
    setLocalSearch(filters.q || '');
    setSelectedCats(new Set(filters.categories || (filters.category ? [filters.category] : [])));
    setSelectedAges(new Set(filters.ageGroups || (filters.ageGroup ? [filters.ageGroup] : [])));
    setSelectedColors(new Set(filters.colors || []));
  }, [filters]);

  // helper to update parent and URL
  const pushFilters = (next) => {
    // next is partial; we merge with existing filters
    setFilters(prev => {
      const merged = { ...(prev || {}), ...(typeof next === 'function' ? next(prev) : next) };
      // normalize sets -> arrays (if present)
      if (merged._localOnly) delete merged._localOnly;
      qp.set({
        q: merged.q || '',
        categories: merged.categories || merged.category || undefined,
        ageGroups: merged.ageGroups || merged.ageGroup || undefined,
        colors: merged.colors || undefined,
        page: merged.page || undefined,
        limit: merged.limit || undefined
      });
      return merged;
    });
  };

  // debounced search apply
  const applySearchDebounced = useMemo(() => debounce((q) => {
    pushFilters({ q, page: 1 });
  }, 450), []);

  const onSearchChange = (e) => {
    setLocalSearch(e.target.value);
    applySearchDebounced(e.target.value.trim());
  };

  // toggles for multi-select sets
  const toggleInSet = (setState, setFiltersKey, item) => {
    setState(prev => {
      const s = new Set(prev);
      if (s.has(item)) s.delete(item); else s.add(item);
      // push to parent as array
      const arr = Array.from(s);
      pushFilters({ [setFiltersKey]: arr.length ? arr : undefined, page: 1 });
      return s;
    });
  };

  const removeChip = (type, value) => {
    if (type === 'q') {
      setLocalSearch('');
      pushFilters({ q: '', page: 1 });
      return;
    }
    if (type === 'category') {
      setSelectedCats(prev => {
        const s = new Set(prev); s.delete(value);
        pushFilters({ categories: Array.from(s).length ? Array.from(s) : undefined, page: 1 });
        return s;
      });
    }
    if (type === 'age') {
      setSelectedAges(prev => {
        const s = new Set(prev); s.delete(value);
        pushFilters({ ageGroups: Array.from(s).length ? Array.from(s) : undefined, page: 1 });
        return s;
      });
    }
    if (type === 'color') {
      setSelectedColors(prev => {
        const s = new Set(prev); s.delete(value);
        pushFilters({ colors: Array.from(s).length ? Array.from(s) : undefined, page: 1 });
        return s;
      });
    }
  };

  const clearAll = () => {
    setLocalSearch('');
    setSelectedCats(new Set());
    setSelectedAges(new Set());
    setSelectedColors(new Set());
    pushFilters({ q: '', categories: undefined, ageGroups: undefined, colors: undefined, page: 1 });
  };

  // build active chips for display
  const chips = [];
  if (localSearch) chips.push({ type: 'q', label: `Search: "${localSearch}"`, value: localSearch });
  selectedCats.forEach(c => chips.push({ type: 'category', label: c, value: c }));
  selectedAges.forEach(a => chips.push({ type: 'age', label: a, value: a }));
  selectedColors.forEach(c => chips.push({ type: 'color', label: c, value: c }));

  return (
    <aside style={{ padding: 12, borderRight: '1px solid #eee', minWidth: 240 }}>
      <h3 style={{ marginTop: 0 }}>Filters</h3>

      <div style={{ marginBottom: 8 }}>
        <input
          placeholder="Search products (press Enter or wait)..."
          className="search-input"
          value={localSearch}
          onChange={onSearchChange}
          style={{ width: '100%', padding: 8, boxSizing: 'border-box', borderRadius: 6, border: '1px solid #ddd' }}
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        <div style={{ fontSize: 13, marginBottom: 6 }}>Category</div>
        <div style={{ display: 'grid', gap: 6 }}>
          {categories.map(c => {
            const active = selectedCats.has(c);
            return (
              <label key={c} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" checked={active} onChange={() => toggleInSet(setSelectedCats, 'categories', c)} />
                <span>{c}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div style={{ marginBottom: 8 }}>
        <div style={{ fontSize: 13, marginBottom: 6 }}>Age group</div>
        <div style={{ display: 'grid', gap: 6 }}>
          {ageGroups.map(a => {
            const active = selectedAges.has(a);
            return (
              <label key={a} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" checked={active} onChange={() => toggleInSet(setSelectedAges, 'ageGroups', a)} />
                <span>{a}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div style={{ marginBottom: 8 }}>
        <div style={{ fontSize: 13, marginBottom: 6 }}>Colors</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {colors.map(c => {
            const active = selectedColors.has(c);
            return (
              <button
                key={c}
                onClick={() => toggleInSet(setSelectedColors, 'colors', c)}
                style={{
                  padding: '6px 8px', borderRadius: 16, border: active ? '1px solid #111' : '1px solid #ddd',
                  background: active ? '#111' : '#fff', color: active ? '#fff' : '#111', cursor: 'pointer', fontSize: 13
                }}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: 10 }}>
        <button onClick={clearAll} style={{ padding: '8px 10px', border: '1px solid #ddd', borderRadius: 6 }}>Clear filters</button>
      </div>

      {/* Active chips */}
      <div style={{ marginTop: 12 }}>
        {chips.length === 0 ? <div style={{ color: '#666', fontSize: 13 }}>No filters applied</div> : (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {chips.map((ch, i) => (
              <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'center', background: '#f2f2f2', padding: '6px 8px', borderRadius: 16 }}>
                <div style={{ fontSize: 13 }}>{ch.label}</div>
                <button onClick={() => removeChip(ch.type, ch.value)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>✕</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
