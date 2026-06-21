import App from './App.jsx'
import { useState, useEffect, useRef, useCallback } from "react";

const C = {
  DEFAULT:   '#4f8ef7',
  COMPARING: '#fbbf24',
  SWAPPING:  '#ef4444',
  SORTED:    '#22c55e',
  PIVOT:     '#a855f7',
  CURRENT:   '#f97316',
};

const ALGORITHMS = [
  { id: 'bubble',    name: 'Bubble Sort',    time: 'O(n²)',      space: 'O(1)',      worst: 'O(n²)',      best: 'O(n)' },
  { id: 'selection', name: 'Selection Sort', time: 'O(n²)',      space: 'O(1)',      worst: 'O(n²)',      best: 'O(n²)' },
  { id: 'insertion', name: 'Insertion Sort', time: 'O(n²)',      space: 'O(1)',      worst: 'O(n²)',      best: 'O(n)' },
  { id: 'merge',     name: 'Merge Sort',     time: 'O(n log n)', space: 'O(n)',      worst: 'O(n log n)', best: 'O(n log n)' },
  { id: 'quick',     name: 'Quick Sort',     time: 'O(n log n)', space: 'O(log n)', worst: 'O(n²)',      best: 'O(n log n)' },
];

export default function DSAVisualizer() {
  const [array,       setArray]       = useState([]);
  const [colors,      setColors]      = useState([]);
  const [isRunning,   setIsRunning]   = useState(false);
  const [isDone,      setIsDone]      = useState(false);
  const [speed,       setSpeed]       = useState(50);
  const [size,        setSize]        = useState(40);
  const [algorithm,   setAlgorithm]   = useState('bubble');
  const [comparisons, setComparisons] = useState(0);
  const [swaps,       setSwaps]       = useState(0);

  const stopRef  = useRef(false);
  const speedRef = useRef(speed);
  const cmpRef   = useRef(0);
  const swapRef  = useRef(0);

  useEffect(() => { speedRef.current = speed; }, [speed]);

  const getDelay = () => Math.max(4, 210 - speedRef.current * 2);
  const sleep    = (ms) => new Promise(r => setTimeout(r, ms));

  const generate = useCallback(() => {
    stopRef.current = true;
    setTimeout(() => {
      const a = Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 10);
      setArray(a);
      setColors(new Array(size).fill(C.DEFAULT));
      setComparisons(0); setSwaps(0);
      cmpRef.current = 0; swapRef.current = 0;
      setIsRunning(false); setIsDone(false);
      stopRef.current = false;
    }, 80);
  }, [size]);

  useEffect(() => { generate(); }, [size]);

  const paint  = (arr) => setColors([...arr]);
  const incCmp = () => { cmpRef.current++;  setComparisons(cmpRef.current); };
  const incSwp = () => { swapRef.current++; setSwaps(swapRef.current); };

  /* Bubble Sort */
  const bubbleSort = async (a, col) => {
    const n = a.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (stopRef.current) return;
        col[j] = C.COMPARING; col[j+1] = C.COMPARING;
        paint(col); incCmp(); await sleep(getDelay());
        if (a[j] > a[j+1]) {
          [a[j], a[j+1]] = [a[j+1], a[j]];
          col[j] = C.SWAPPING; col[j+1] = C.SWAPPING;
          setArray([...a]); paint(col); incSwp(); await sleep(getDelay());
        }
        col[j] = C.DEFAULT; col[j+1] = C.DEFAULT;
      }
      col[n-1-i] = C.SORTED; paint(col);
    }
    col[0] = C.SORTED; paint(col);
  };

  /* Selection Sort */
  const selectionSort = async (a, col) => {
    const n = a.length;
    for (let i = 0; i < n - 1; i++) {
      if (stopRef.current) return;
      let min = i;
      col[i] = C.CURRENT; paint(col);
      for (let j = i+1; j < n; j++) {
        if (stopRef.current) return;
        col[j] = C.COMPARING; paint(col); incCmp(); await sleep(getDelay());
        if (a[j] < a[min]) {
          if (min !== i) col[min] = C.DEFAULT;
          min = j; col[min] = C.SWAPPING;
        } else { col[j] = C.DEFAULT; }
        paint(col);
      }
      if (min !== i) { [a[i], a[min]] = [a[min], a[i]]; setArray([...a]); incSwp(); }
      col[i] = C.SORTED; if (min !== i) col[min] = C.DEFAULT;
      paint(col); await sleep(getDelay());
    }
    col[a.length-1] = C.SORTED; paint(col);
  };

  /* Insertion Sort */
  const insertionSort = async (a, col) => {
    col[0] = C.SORTED; paint(col);
    for (let i = 1; i < a.length; i++) {
      if (stopRef.current) return;
      const key = a[i]; let j = i - 1;
      col[i] = C.CURRENT; paint(col); await sleep(getDelay());
      while (j >= 0 && a[j] > key) {
        if (stopRef.current) return;
        incCmp(); a[j+1] = a[j];
        col[j+1] = C.SWAPPING; col[j] = C.COMPARING;
        setArray([...a]); paint(col); incSwp(); await sleep(getDelay());
        col[j+1] = C.SORTED; j--;
      }
      a[j+1] = key; col[j+1] = C.SORTED;
      setArray([...a]); paint(col); await sleep(getDelay());
    }
  };

  /* Merge Sort */
  const mergeSort = async (a, col, l=0, r=a.length-1) => {
    if (l >= r || stopRef.current) return;
    const m = Math.floor((l+r)/2);
    await mergeSort(a, col, l, m);
    await mergeSort(a, col, m+1, r);
    await doMerge(a, col, l, m, r);
  };

  const doMerge = async (a, col, l, m, r) => {
    const L = a.slice(l, m+1), R = a.slice(m+1, r+1);
    let i=0, j=0, k=l;
    while (i < L.length && j < R.length) {
      if (stopRef.current) return;
      col[k] = C.COMPARING; paint(col); incCmp(); await sleep(getDelay());
      a[k] = L[i] <= R[j] ? L[i++] : R[j++];
      col[k] = C.SWAPPING; setArray([...a]); paint(col); incSwp(); await sleep(getDelay());
      col[k++] = C.SORTED;
    }
    while (i < L.length) { if (stopRef.current) return; a[k]=L[i++]; col[k]=C.SORTED; setArray([...a]); paint(col); await sleep(getDelay()/2); k++; }
    while (j < R.length) { if (stopRef.current) return; a[k]=R[j++]; col[k]=C.SORTED; setArray([...a]); paint(col); await sleep(getDelay()/2); k++; }
  };

  /* Quick Sort */
  const quickSort = async (a, col, lo=0, hi=a.length-1) => {
    if (lo < hi && !stopRef.current) {
      const p = await partition(a, col, lo, hi);
      await quickSort(a, col, lo, p-1);
      await quickSort(a, col, p+1, hi);
    }
    if (lo === hi) { col[lo] = C.SORTED; paint(col); }
  };

  const partition = async (a, col, lo, hi) => {
    col[hi] = C.PIVOT; paint(col);
    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
      if (stopRef.current) return i+1;
      col[j] = C.COMPARING; paint(col); incCmp(); await sleep(getDelay());
      if (a[j] < a[hi]) {
        i++; [a[i], a[j]] = [a[j], a[i]];
        col[i] = C.SWAPPING; col[j] = C.SWAPPING;
        setArray([...a]); paint(col); incSwp(); await sleep(getDelay());
        col[i] = C.DEFAULT;
      }
      col[j] = C.DEFAULT; paint(col);
    }
    [a[i+1], a[hi]] = [a[hi], a[i+1]];
    col[hi] = C.DEFAULT; col[i+1] = C.SORTED;
    setArray([...a]); paint(col); incSwp(); await sleep(getDelay());
    return i+1;
  };

  /* Run */
  const run = async () => {
    if (isRunning) return;
    stopRef.current = false; setIsRunning(true); setIsDone(false);
    setComparisons(0); setSwaps(0); cmpRef.current = 0; swapRef.current = 0;
    const a   = [...array];
    const col = new Array(a.length).fill(C.DEFAULT);
    switch (algorithm) {
      case 'bubble':    await bubbleSort(a, col);    break;
      case 'selection': await selectionSort(a, col); break;
      case 'insertion': await insertionSort(a, col); break;
      case 'merge':     await mergeSort(a, col);     break;
      case 'quick':     await quickSort(a, col);     break;
    }
    if (!stopRef.current) {
      setArray([...a]);
      setColors(new Array(a.length).fill(C.SORTED));
      setIsDone(true);
    }
    setIsRunning(false);
  };

  const stop = () => { stopRef.current = true; setIsRunning(false); };
  const sel  = ALGORITHMS.find(x => x.id === algorithm);

  return (
    <div style={{ background: '#080f1e', minHeight: '100vh', fontFamily: "'Courier New', monospace", color: '#e2e8f0', padding: '20px', boxSizing: 'border-box' }}>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 900, letterSpacing: '4px', background: 'linear-gradient(90deg,#60a5fa,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          DSA VISUALIZER
        </h1>
        <p style={{ margin: '4px 0 0', color: '#334155', fontSize: '11px', letterSpacing: '2px' }}>DEVENDRA SINGH · B.TECH CS 2026</p>
      </div>

      {/* Algorithm Tabs */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
        {ALGORITHMS.map(a => (
          <button key={a.id} onClick={() => { if (!isRunning) setAlgorithm(a.id); }}
            style={{ padding: '7px 14px', background: algorithm === a.id ? '#3b82f6' : '#0f172a', color: algorithm === a.id ? '#fff' : '#64748b', border: `1px solid ${algorithm === a.id ? '#3b82f6' : '#1e293b'}`, borderRadius: '6px', cursor: isRunning ? 'not-allowed' : 'pointer', fontSize: '11px', fontFamily: 'inherit', fontWeight: algorithm === a.id ? 700 : 400 }}>
            {a.name}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '18px', marginBottom: '12px', flexWrap: 'wrap' }}>
        {[
          { label: 'Avg',         val: sel.time,   color: '#a78bfa' },
          { label: 'Best',        val: sel.best,   color: '#22c55e' },
          { label: 'Worst',       val: sel.worst,  color: '#ef4444' },
          { label: 'Space',       val: sel.space,  color: '#60a5fa' },
          { label: 'Comparisons', val: comparisons, color: '#fbbf24' },
          { label: 'Swaps',       val: swaps,       color: '#f97316' },
        ].map(({ label, val, color }) => (
          <div key={label} style={{ textAlign: 'center', minWidth: '60px' }}>
            <div style={{ color: '#334155', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</div>
            <div style={{ color, fontSize: '13px', fontWeight: 'bold' }}>{val}</div>
          </div>
        ))}
      </div>

      {/* Bars */}
      <div style={{ background: '#0f172a', borderRadius: '10px', padding: '12px 12px 0', marginBottom: '14px', border: '1px solid #1e293b', height: '240px', display: 'flex', alignItems: 'flex-end', gap: size > 60 ? '1px' : '2px', overflow: 'hidden' }}>
        {array.map((v, i) => (
          <div key={i} style={{ flex: 1, height: `${v}%`, background: colors[i] || C.DEFAULT, borderRadius: '2px 2px 0 0', transition: 'height 0.04s', minWidth: '1px' }} />
        ))}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
        {[['Unsorted',C.DEFAULT],['Comparing',C.COMPARING],['Swapping',C.SWAPPING],['Sorted',C.SORTED],['Pivot',C.PIVOT],['Current',C.CURRENT]].map(([label, color]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <div style={{ width: '10px', height: '10px', background: color, borderRadius: '2px' }} />
            <span style={{ color: '#475569', fontSize: '10px' }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div style={{ background: '#0f172a', borderRadius: '10px', padding: '16px', border: '1px solid #1e293b', marginBottom: '14px' }}>
        <div style={{ display: 'flex', gap: '24px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '140px' }}>
            <label style={{ color: '#475569', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>
              Array Size: <span style={{ color: '#60a5fa' }}>{size}</span>
            </label>
            <input type="range" min="10" max="100" value={size} disabled={isRunning}
              onChange={e => { if (!isRunning) setSize(+e.target.value); }}
              style={{ width: '100%', accentColor: '#3b82f6' }} />
          </div>
          <div style={{ flex: 1, minWidth: '140px' }}>
            <label style={{ color: '#475569', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>
              Speed: <span style={{ color: '#60a5fa' }}>{speed < 34 ? 'Slow' : speed < 67 ? 'Medium' : 'Fast'}</span>
            </label>
            <input type="range" min="1" max="100" value={speed}
              onChange={e => setSpeed(+e.target.value)}
              style={{ width: '100%', accentColor: '#3b82f6' }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button onClick={generate}
            style={{ padding: '10px 22px', background: 'transparent', color: '#64748b', border: '1px solid #1e293b', borderRadius: '8px', cursor: 'pointer', fontFamily: 'inherit', fontSize: '12px' }}>
            ↺ New Array
          </button>
          <button onClick={isRunning ? stop : run}
            style={{ padding: '10px 36px', background: isRunning ? '#7f1d1d' : 'linear-gradient(135deg,#2563eb,#7c3aed)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontFamily: 'inherit', fontSize: '13px', fontWeight: 'bold', letterSpacing: '1px' }}>
            {isRunning ? '⏹  STOP' : '▶  SORT'}
          </button>
        </div>
      </div>

      {/* Done banner */}
      {isDone && (
        <div style={{ textAlign: 'center', color: '#22c55e', fontSize: '13px', padding: '10px', background: '#052e1622', borderRadius: '8px', border: '1px solid #22c55e33', letterSpacing: '1px' }}>
          ✓ Sorted · {comparisons} comparisons · {swaps} swaps
        </div>
      )}
    </div>
  );
}