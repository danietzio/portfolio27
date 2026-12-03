import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LangContext.jsx';
import './Prose.css';

export default function NotFound() {
  const { t } = useLang();
  return (
    <div className='page prose about'>
      <h1 className='prose__heading'>{t.notFound}</h1>
      <p>
        <Link to='/' className='link-underline'>
          {t.backHome}
        </Link>
      </p>
    </div>
  );
}
