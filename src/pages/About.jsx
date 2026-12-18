import { useState } from 'react';
import { useContent } from '../i18n/LangContext.jsx';
import './Prose.css';

// "**bold**" → <strong>; everything else stays plain text
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  );
}

// same loading shimmer as everywhere else (.media-ld)
function AboutPhoto({ photo }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <figure className='about-photo'>
      <span className={`media-ld${loaded ? ' is-loaded' : ''}`}>
        <img src={photo.src} alt={photo.alt || ''} loading='lazy' onLoad={() => setLoaded(true)} />
      </span>
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  );
}

export default function About() {
  const { about, fun, aboutPhotos } = useContent();
  return (
    <div className='page prose about'>
      {/* heading + one sentence that says who I am, my photo beside it */}
      <header className={`about-head${about.photo ? ' about-head--photo' : ''}`}>
        <div className='about-head__text'>
          <h1 className='prose__heading'>{about.heading}</h1>
          {about.lead && (
            <p className='about-lead'>
              <Rich text={about.lead} />
            </p>
          )}
        </div>
        {about.photo && (
          <figure className='about-head__photo'>
            <img src={about.photo} alt={about.photoAlt || ''} />
          </figure>
        )}
      </header>

      {/* four quick facts */}
      {about.facts?.length > 0 && (
        <dl className='about-facts'>
          {about.facts.map((f) => (
            <div className='about-facts__item' key={f.value}>
              <dt>{f.value}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* the story, in short labelled pieces */}
      {(about.sections || []).map((sec) => (
        <section className='about-sec' key={sec.label}>
          <h2 className='about-sec__label'>{sec.label}</h2>
          <div className='about-sec__body'>
            {sec.paragraphs.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
            {sec.quote && <blockquote className='about-quote'>{sec.quote}</blockquote>}
          </div>
        </section>
      ))}

      {/* casual photos — see aboutPhotos in content.js */}
      {aboutPhotos?.length > 0 && (
        <div className={`about-photos${aboutPhotos.length === 1 ? ' about-photos--single' : ''}`}>
          {aboutPhotos.map((photo) => (
            <AboutPhoto photo={photo} key={photo.src} />
          ))}
        </div>
      )}

      {fun?.items?.length > 0 && (
        <>
          <h2 className='prose__heading prose__heading--sub'>{fun.heading}</h2>
          {fun.intro && <p>{fun.intro}</p>}
          <ul className='fun-list'>
            {fun.items.map((item) => (
              <li key={item.title}>
                <span className='fun-list__title'>{item.title}</span>
                {item.description && <span className='fun-list__desc'>{item.description}</span>}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
