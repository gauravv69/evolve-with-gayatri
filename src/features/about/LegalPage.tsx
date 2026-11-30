import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

/** Placeholder legal pages. Real policy text must come from the client or their legal adviser. */
export default function LegalPage() {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const isPrivacy = pathname.includes('privacy');
  return (
    <section className="section">
      <div className="container-page max-w-3xl">
        <h1 className="text-4xl">{isPrivacy ? t('footer.privacy') : t('footer.terms')}</h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">{t('meta.sample')}</p>
        <p className="mt-4 leading-relaxed text-muted">This page is a placeholder. The final {isPrivacy ? 'privacy policy' : 'terms and conditions'} should be written or reviewed by the client before launch.</p>
      </div>
    </section>
  );
}
