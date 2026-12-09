import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useContent, useLang, LANGS } from '../i18n/LangContext.jsx';
import './Nav.css';

export default function Nav() {
  const { profile } = useContent();
  const { lang, setLang, t } = useLang();
  // Hide while scrolling down (give the page the full viewport),
  // reappear on the first scroll up — or near the top.
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastY;
      setHidden(goingDown && y > 140);
      setScrolled(y > 8);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav${hidden ? ' nav--hidden' : ''}${scrolled ? ' nav--scrolled' : ''}`}>
      <div className='nav__inner'>
        <NavLink to='/' className='nav__home' aria-label={t.navHomeLabel(profile.name)}>
          {profile.logo ? (
            <img className='nav__logo' src={profile.logo} alt={profile.name} />
          ) : (
            <span className='nav__name'>{profile.name}</span>
          )}
        </NavLink>
        <nav className='nav__links' aria-label={t.navPrimary}>
          <NavLink to='/' end className={({ isActive }) => (isActive ? 'is-active' : '')}>
            {t.navWork}
          </NavLink>
          <NavLink to='/about' className={({ isActive }) => (isActive ? 'is-active' : '')}>
            {t.navAbout}
          </NavLink>
          {/* the one action the bar points at — download icon, then the word */}
          <a href={profile.resumeUrl} target='_blank' rel='noreferrer' className='nav__cta'>
            <svg
              className='nav__cta-icon'
              viewBox='0 0 16 16'
              width='13'
              height='13'
              aria-hidden='true'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.6'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path d='M8 2.5v8m0 0 3-3m-3 3-3-3' />
              <path d='M2.8 13.5h10.4' />
            </svg>
            {t.navResume}
          </a>
          {/* availability — the most useful thing a navbar can tell a recruiter */}
          <span className='nav__status'>
            <span className='nav__status-dot' aria-hidden='true' />
            {t.navStatus}
          </span>
          {/* FR / EN — French is the default; the choice is remembered */}
          <span className='nav__lang' role='group' aria-label={t.langLabel}>
            {LANGS.map((l) => (
              <button
                key={l}
                type='button'
                className={l === lang ? 'is-active' : ''}
                aria-pressed={l === lang}
                lang={l}
                aria-label={l === 'fr' ? 'Français' : 'English'}
                title={l === lang ? undefined : t.langSwitchTo}
                onClick={() => setLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </span>
        </nav>
      </div>
    </header>
  );
}
