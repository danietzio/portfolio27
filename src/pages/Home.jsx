import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useContent, useLang } from '../i18n/LangContext.jsx';
import ToptalBadge from '../components/ToptalBadge.jsx';
import './Home.css';

// **word** inside hero copy renders as an accent-colored word —
// the "Google." / "Microsoft and Sprinklr" treatment from your reference.
function Accent({ text }) {
  if (!text) return null;
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong className='hw' key={i}>
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

// Same **accent** parsing, but every word rises in on load —
// one orchestrated moment for the statement only.
// "see [Toptal](https://…)" → text with links; /paths stay in the site.
function InlineLinks({ text }) {
  const out = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, label, url] = m;
    out.push(
      url.startsWith('/') ? (
        <Link to={url} key={m.index}>
          {label}
        </Link>
      ) : (
        <a href={url} target='_blank' rel='noreferrer' key={m.index}>
          {label}
        </a>
      )
    );
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

// Words rise in one after another; **…** is set in blue italic.
function RiseText({ text, start = 120, step = 45 }) {
  let w = 0;
  const words = (txt, key) =>
    txt.split(/(\s+)/).map((x, j) =>
      !x ? null : /^\s+$/.test(x) ? (
        ' '
      ) : (
        <span className='hw-mask' key={`${key}-${j}`}>
          <span className='hw-word' style={{ '--wd': `${start + w++ * step}ms` }}>
            {x}
          </span>
        </span>
      )
    );
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <em className='hero-hl' key={i}>
        {words(part.slice(2, -2), i)}
      </em>
    ) : (
      <Fragment key={i}>{words(part, i)}</Fragment>
    )
  );
}

function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <em className='hero-hl' key={i}>{part.slice(2, -2)}</em> : part
  );
}

function greeting(hello) {
  const h = new Date().getHours();
  return hello[h < 12 ? 0 : h < 18 ? 1 : 2];
}

function Rise({ text }) {
  if (!text) return null;
  let w = 0;
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
    const isHl = part.startsWith('**') && part.endsWith('**');
    const words = (isHl ? part.slice(2, -2) : part).split(/\s+/).filter(Boolean);
    return (
      <span key={i} className={isHl ? 'hw' : undefined}>
        {/* the space lives OUTSIDE the overflow-hidden span — inside,
            inline-block trims it and the words glue together */}
        {words.map((word, j) => (
          <Fragment key={j}>
            <span className='wr'>
              <span className='wr__in' style={{ '--wd': `${w++ * 50}ms` }}>
                {word}
              </span>
            </span>{' '}
          </Fragment>
        ))}
      </span>
    );
  });
}

// A popup shot shows a shimmering placeholder until its media has
// actually loaded — so a slow image reads as "coming", not broken.
function ShotMedia({ src, alt }) {
  const [loaded, setLoaded] = useState(false);
  const isVideo = /\.(mp4|webm)$/i.test(src);
  return (
    <span className={`ow-shot__media${loaded ? ' is-loaded' : ''}`}>
      {isVideo ? (
        <video
          src={src}
          controls
          muted
          loop
          playsInline
          preload='metadata'
          onLoadedData={() => setLoaded(true)}
        />
      ) : (
        <img src={src} alt={alt} loading='lazy' onLoad={() => setLoaded(true)} />
      )}
    </span>
  );
}

// ── Archive: the other-works grid + its popup ────────────────
// The popup mounts only while open, so its shots never weigh on
// the home page; Esc, backdrop, or × closes it.
function WorkModal({ item, onClose }) {
  const { t } = useLang();
  useEffect(() => {
    if (!item) return; // only lock scroll while a work is actually open
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;
  return (
    <div className='ow-modal' onClick={onClose} role='dialog' aria-modal='true' aria-label={item.title}>
      <div className='ow-modal__panel' onClick={(e) => e.stopPropagation()}>
        <button className='ow-modal__close' onClick={onClose} aria-label={t.close}>
          ×
        </button>
        <h3 className='ow-modal__title'>{item.title}</h3>
        {item.meta && <p className='ow-modal__meta'>{item.meta}</p>}
        {item.description && <p className='ow-modal__desc'>{item.description}</p>}
        {/* only real shots render — empty slots in content.js stay invisible.
            A shot is a plain path, or { src, title, text } for a captioned one.
            .mp4/.webm shots play inline with controls (muted, so no surprise audio) */}
        <div className='ow-modal__shots'>
          {(item.shots || [])
            .filter(Boolean)
            .map((shot, i) => {
              const s = typeof shot === 'string' ? { src: shot } : shot;
              if (!s.src) return null;
              return (
                <figure className='ow-shot' key={s.src}>
                  {(s.title || s.text) && (
                    <figcaption className='ow-shot__head'>
                      {s.title && <span className='ow-shot__title'>{s.title}</span>}
                      {s.text && <span className='ow-shot__text'>{s.text}</span>}
                    </figcaption>
                  )}
                  <ShotMedia src={s.src} alt={s.title || t.shot(item.title, i + 1)} />
                </figure>
              );
            })}
        </div>
      </div>
    </div>
  );
}

function OtherWorks() {
  const { otherWorks } = useContent();
  const { t } = useLang();
  const [open, setOpen] = useState(null);
  if (!otherWorks?.items?.length) return null;
  return (
    <section className='ow' aria-label={otherWorks.heading}>
      <h2 className='ow__title'>{otherWorks.heading}</h2>
      {otherWorks.intro && (
        <p className='ow__intro'>
          {otherWorks.intro.replace(/ — more on.*$/, '')} —{' '}
          <a href='https://dribbble.com/CreativeDannies' target='_blank' rel='noreferrer'>
            Dribbble
          </a>{' '}
          {t.archiveIntroAnd}{' '}
          <a href='https://www.behance.net/CreativeDannies' target='_blank' rel='noreferrer'>
            Behance
          </a>{' '}
          {t.archiveIntroMore}
        </p>
      )}
      <div className='ow__grid'>
        {otherWorks.items.map((item) => (
          <button
            className='ow-card'
            key={item.title}
            onClick={() => setOpen(item)}
            onPointerMove={trackPointer}
            onPointerLeave={resetPointer}
          >
            <span className='ow-card__frame'>
              {item.thumb ? (
                <img src={item.thumb} alt='' loading='lazy' />
              ) : (
                <span className='ow-card__empty' aria-hidden='true' />
              )}
            </span>
            <span className='ow-card__label'>
              <span className='ow-card__name'>{item.title}</span>
              {item.meta && <span className='ow-card__meta'>{item.meta.split('•')[0].trim()}</span>}
            </span>
          </button>
        ))}
      </div>
      <WorkModal item={open} onClose={() => setOpen(null)} />
    </section>
  );
}

// Cards reveal once as they scroll into view.
function useInView() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-in');
          obs.disconnect();
        }
      },
      // reveal the moment any sliver of a card enters the viewport —
      // a stricter margin left below-the-fold cards invisible, hiding
      // the fact that there are more projects
      { rootMargin: '0px', threshold: 0 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// Cards track the pointer: --mx/--my (0..1) feed the CSS sheen
// and parallax, so the artwork answers the cursor's position.
function trackPointer(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', ((e.clientX - r.left) / r.width).toFixed(3));
  e.currentTarget.style.setProperty('--my', ((e.clientY - r.top) / r.height).toFixed(3));
}
function resetPointer(e) {
  e.currentTarget.style.setProperty('--mx', '0.5');
  e.currentTarget.style.setProperty('--my', '0.5');
}

// Thumbnail videos play while visible.
function DoorVideo({ src }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <video ref={ref} src={src} loop muted playsInline preload='metadata' />;
}

// One door = one project, painted in that project's own world.
// Uses the dedicated `thumb` (your designed thumbnail) — never
// the case study's own images. Without a thumb, the door is a
// clean color field.
function Door({ project, index }) {
  const { t } = useLang();
  const ref = useInView();
  const company = project.subtitle?.split('•')[0]?.trim() || project.title;
  const isVideo = /\.(mp4|webm)$/i.test(project.thumb || '');
  // cardTheme paints the home card only (the case study keeps its own
  // theme); inline vars beat CSS class overrides, so this is the one
  // place a card's color can actually be changed.
  const th = project.cardTheme || project.theme;
  const paint = th
    ? {
        '--door-bg': th['--bg'],
        '--door-ink': th['--ink'],
        '--door-ink-soft': th['--ink-soft'],
        '--door-accent': th['--accent'],
      }
    : undefined;

  if (project.thumb) {
    return (
      <Link
        ref={ref}
        to={`/projects/${project.slug}`}
        className={`door door--img door--${project.slug}`}
        style={{ ...paint, '--door-delay': `${(index % 2) * 110}ms` }}
        aria-label={t.readCaseStudy(company)}
        onPointerMove={trackPointer}
        onPointerLeave={resetPointer}
      >
        <span className='door__frame'>
          {isVideo ? (
            <DoorVideo src={project.thumb} />
          ) : (
            // Art-directed banner: `thumbMobile` in content.js is a
            // separate composition for small screens (text above the
            // shot, taller ratio). The browser downloads only the one
            // it shows.
            <picture>
              {project.thumbMobile && <source media='(max-width: 860px)' srcSet={project.thumbMobile} />}
              <img src={project.thumb} alt='' loading='lazy' />
            </picture>
          )}
        </span>
      </Link>
    );
  }

  // No thumbnail yet: a clean, empty color field in the project's
  // palette — a placeholder for the banner you'll design.
  return (
    <Link
      ref={ref}
      to={`/projects/${project.slug}`}
      className={`door door--${project.slug}`}
      style={{ ...paint, '--door-delay': `${(index % 2) * 110}ms` }}
      aria-label={t.readCaseStudy(company)}
    />
  );
}

export default function Home() {
  const { profile, projects, experience, otherWorks } = useContent();
  const { t } = useLang();
  const [tab, setTab] = useState('work');

  const links = [
    profile.email && { label: t.linkEmail, url: `mailto:${profile.email}` },
    ...(profile.social || []),
    profile.resumeUrl && { label: t.linkResume, url: profile.resumeUrl },
  ].filter(Boolean);

  const tabs = [
    { id: 'work', label: t.tabWork, count: projects.length },
    { id: 'experience', label: t.tabExperience, count: experience.length },
    { id: 'archive', label: t.tabArchive, count: otherWorks?.items?.length },
  ];

  // the blue underline slides to whichever tab is active
  const tabsRef = useRef(null);
  const [pill, setPill] = useState(null);
  useEffect(() => {
    const place = () => {
      const el = tabsRef.current?.querySelector('.is-active');
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth });
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [tab, t]);

  return (
    <div className='page page--wide home'>
      {/* ── Hero: a short, signed hello ── */}
      {profile.homeNote && (
        <section className='hero-n'>
          <h1 className='hero-n__title'>
            <RiseText text={`${greeting(profile.homeNote.hello)} — ${profile.homeNote.title}`} step={60} />
          </h1>
          <p className='hero-n__body intro__in' style={{ '--d': '650ms' }}>
            <Rich text={profile.homeNote.body} />
          </p>
          <p className='hero-n__sign intro__in' style={{ '--d': '850ms' }}>
            {profile.avatar && (
              <span className='hero-n__face' aria-hidden='true'>
                <img src={profile.avatar} alt='' />
              </span>
            )}
            — {profile.homeNote.sign}
          </p>
          <ul className='intro__links intro__in' style={{ '--d': '950ms' }} aria-label={t.findMe}>
            <li className='intro__links-label' aria-hidden='true'>
              {t.findMe}
            </li>
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.url} target={l.url.startsWith('mailto') ? undefined : '_blank'} rel='noreferrer'>
                  {l.label}
                  <span className='intro__arrow' aria-hidden='true'>
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Tabs: work / experience / archive ── */}
      <div className='tabs intro__in' role='tablist' style={{ '--d': '1000ms' }} id='work' ref={tabsRef}>
        {pill && (
          <span className='tabs__pill' aria-hidden='true' style={{ width: pill.w, transform: `translateX(${pill.x}px)` }} />
        )}
        {tabs.map((x) => (
          <button
            key={x.id}
            role='tab'
            id={`tab-${x.id}`}
            aria-selected={tab === x.id}
            aria-controls={`panel-${x.id}`}
            className={`tabs__tab${tab === x.id ? ' is-active' : ''}`}
            onClick={() => setTab(x.id)}
          >
            {x.label}
            {x.count ? <span className='tabs__count'>{x.count}</span> : null}
          </button>
        ))}
      </div>

      {/* ── The work: each project is a door into its own world ── */}
      {tab === 'work' && (
        <section className='doors tabs__panel' id='panel-work' role='tabpanel' aria-labelledby='tab-work'>
          {projects.map((p, i) => (
            <Door project={p} index={i} key={p.slug} />
          ))}
        </section>
      )}

      {/* ── Experience: a compact ledger — year, place, role ── */}
      {/* ── Archive: everything else, one grid, popups on click ── */}
      {tab === 'archive' && (
        <div className='tabs__panel' id='panel-archive' role='tabpanel' aria-labelledby='tab-archive'>
          <OtherWorks />
        </div>
      )}

      {tab === 'experience' && (
      <section className='xp tabs__panel' id='panel-experience' role='tabpanel' aria-labelledby='tab-experience'>
        <h2 className='xp__title'>{t.experience}</h2>
        <ol className='xp__list'>
          {experience.map((e) => {
            const body = (
              <>
                <span className='xp__year'>{e.year}</span>
                <span className='xp__what'>
                  <span className='xp__company'>{e.company}</span>
                  <span className='xp__role'>{e.role}</span>
                </span>
                {e.note && <span className='xp__note'>{e.note}</span>}
              </>
            );
            return (
              <li className='xp__row' key={e.year + e.company}>
                {e.url ? (
                  <a className='xp__link' href={e.url} target='_blank' rel='noreferrer'>
                    {body}
                  </a>
                ) : (
                  <span className='xp__link'>{body}</span>
                )}
              </li>
            );
          })}
        </ol>
      </section>
      )}
    </div>
  );
}
