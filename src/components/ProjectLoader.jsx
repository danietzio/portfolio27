import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContent, useLang } from '../i18n/LangContext.jsx';
import './ProjectLoader.css';

// A quick (~1s), slightly silly transition when a case study opens:
// the project's own colour bursts out of where you clicked, a
// designer joke types in, the counter races to 99% … gets stuck,
// wobbles, then snaps to 100% and the curtain lifts.
// Only for in-site clicks (not a direct visit or the back button).
// The click is held back until the burst covers the screen, so the
// case study never flashes before the loader.

const T = {
  go: 340, // burst has covered the screen → navigate underneath
  count: 230, // counter starts as the burst finishes
  stuck: 560, // reaches 99% and wobbles
  done: 780, // snaps to 100%
  lift: 860, // curtain lifts
  end: 1160,
};

export default function ProjectLoader() {
  const navigate = useNavigate();
  const { projects } = useContent();
  const { t } = useLang();
  const jokeIndex = useRef(Math.floor(Math.random() * 8));
  const [run, setRun] = useState(null); // { key, project, joke, x, y, to }
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState('');
  const latest = useRef({ projects, t });
  latest.current = { projects, t };

  // intercept in-site clicks on case-study links (capture phase, so
  // it runs before the router's own Link handler)
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      if (!a || (a.target && a.target !== '_self')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const m = url.pathname.match(/^\/projects\/([^/]+)\/?$/);
      if (!m || url.pathname === window.location.pathname) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const { projects: list, t: tt } = latest.current;
      const project = list.find((p) => p.slug === m[1]);
      if (!project) return;
      e.preventDefault();
      e.stopPropagation();
      const jokes = tt.loadingJokes || [];
      jokeIndex.current = (jokeIndex.current + 1) % Math.max(1, jokes.length);
      setRun({
        key: Date.now(),
        project,
        joke: jokes[jokeIndex.current],
        x: e.clientX,
        y: e.clientY,
        to: url.pathname + url.search + url.hash,
      });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // drive the counter and phases
  useEffect(() => {
    if (!run) return;
    setPct(0);
    setPhase('');
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const el = now - t0;
      if (el >= T.count && el < T.stuck) {
        const p = (el - T.count) / (T.stuck - T.count);
        setPct(Math.round(99 * (1 - Math.pow(1 - p, 2)))); // ease-out to 99
      } else if (el >= T.stuck && el < T.done) {
        setPct(99);
      } else if (el >= T.done) {
        setPct(100);
      }
      if (el < T.done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const timers = [
      setTimeout(() => navigate(run.to), T.go),
      setTimeout(() => setPhase('stuck'), T.stuck),
      setTimeout(() => setPhase('done'), T.done),
      setTimeout(() => setPhase('done lift'), T.lift),
      setTimeout(() => setRun(null), T.end),
    ];
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!run) return null;
  const th = run.project.theme || run.project.cardTheme || {};
  const company = run.project.subtitle?.split('•')[0]?.trim() || run.project.title;
  const style = {
    '--pl-bg': th['--bg'] || 'var(--paper)',
    '--pl-ink': th['--ink'] || 'var(--ink)',
    '--pl-accent': th['--accent'] || 'var(--blue)',
    '--pl-x': `${run.x}px`,
    '--pl-y': `${run.y}px`,
  };

  return (
    <div key={run.key} className={`pl ${phase}`} style={style} aria-hidden='true'>
      <div className='pl__inner'>
        <p className='pl__name'>{company}</p>
        <p className='pl__joke'>{run.joke}</p>
        <div className='pl__bar'>
          <span className='pl__fill' style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <p className='pl__pct'>
          <span className='pl__num'>{pct}</span>%{phase.includes('done') && <span className='pl__tick'> ✓</span>}
        </p>
      </div>
    </div>
  );
}
