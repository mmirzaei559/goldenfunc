import { useTranslations } from 'next-intl';
import styles from './TopParallax.module.css';

export default function TopParallax() {
    const t = useTranslations('TopParallax');

    return (
        <section aria-label="photo by Trevor Bobyk on unsplash.com" className={styles.topParallax}>
            <div className={styles.wrapper}>
                <article className={styles.article}>
                    <hgroup className={styles.hgroup}>
                        <h1 className={styles.header}>{t('header')}</h1>
                        <bdi
                            className={styles.boxContent}
                            style={{ direction: t('content').includes('Since') ? 'ltr' : 'rtl' }}>
                            <div className={styles.logo}></div>
                            {t('content')}
                        </bdi>
                    </hgroup>
                </article>
            </div>
        </section>
    );
}
