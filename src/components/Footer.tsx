import { copy, t } from '../data/copy';
import { site } from '../data/site';
import type { Lang } from '../data/types';
import { Logo } from './Logo';

export function Footer({ lang, other }: { lang: Lang; other: { lang: Lang; href: string } }) {
  const c = copy.footer;
  return (
    <footer className="footer">
      <h2 className="sr-only">{t(c.title, lang)}</h2>
      <div className="footer__contacts">
        <a className="footer__contact" href={`https://wa.me/${site.whatsapp}`} data-reveal>
          <span>{t(c.whatsapp, lang)}</span>
          {site.whatsappLabel}
        </a>
        <a className="footer__contact" href={`mailto:${site.email}`} data-reveal>
          <span>{t(c.email, lang)}</span>
          {site.email.split('@')[0]}
          <wbr />@{site.email.split('@')[1]}
        </a>
        <a className="footer__contact" href={site.instagram} data-reveal>
          <span>{t(c.follow, lang)}</span>
          @stageindo
        </a>
      </div>
      <Logo className="footer__logo" />
      <div className="footer__meta">
        <p>© 2026 Senyum Indonesia Creative, Yogyakarta</p>
        <p>
          {t(c.family, lang)}: <a className="link" href={site.adsFilming}>Ads Filming</a>,{' '}
          <a className="link" href={site.senyumLabs}>Senyum Labs</a>
        </p>
        <a className="link" href={other.href} hrefLang={other.lang} lang={other.lang}>
          {t(copy.nav.switch, lang)}
        </a>
      </div>
    </footer>
  );
}
