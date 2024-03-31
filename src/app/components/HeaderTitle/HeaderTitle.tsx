import { useTranslations } from 'next-intl';
import styles from './HeaderTitle.module.css';

export default function HeaderTitle() {
    const t = useTranslations('HeaderTitle');

    return (
        <section className={styles.title}>
            <bdi>
                <hgroup
                    className={styles.titleWrapp}
                    style={{ direction: t('p1').includes('Deliver') ? 'ltr' : 'rtl' }}>
                    <h1 className={styles.box}>&nbsp;{t('p1')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p2')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p3')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p4')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p5')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p6')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p7')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p8')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p9')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p10')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p11')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p12')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p13')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p14')}</h1>
                    <h1 className={`${styles.box} ${styles.attentionBox}`}>&nbsp;{t('p15')}</h1>
                    <h1 className={styles.box}>&nbsp;{t('p16')}</h1>
                </hgroup>
            </bdi>
        </section>
    );
}
