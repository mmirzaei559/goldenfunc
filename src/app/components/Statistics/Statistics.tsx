import { useTranslations } from 'next-intl';
import styles from './Statistics.module.css';

export default function Statistics() {
    const t = useTranslations('Statistics');

    return (
        <section className={styles.statistics}>
            <div id="statisticsContainer">
                <article className={styles.wrapper}>
                    <div className={styles.superEminenceWidget}>
                        <h3>21</h3>
                        <p>{t('happyClients')}</p>
                    </div>
                    <div className={styles.superEminenceWidget}>
                        <h3>17</h3>
                        <p>{t('employees')}</p>
                    </div>
                    <div className={styles.superEminenceWidget}>
                        <h3>50+</h3>
                        <p>{t('consulting')}</p>
                    </div>
                    <div className={styles.superEminenceWidget}>
                        <h3>4</h3>
                        <p>{t('countries')}</p>
                    </div>
                </article>
            </div>
        </section>
    );
}
