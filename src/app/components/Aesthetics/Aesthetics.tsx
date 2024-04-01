import styles from './Aesthetics.module.css';
import AestheticsSlider from '../AestheticsSlider/AestheticsSlider';
import { useTranslations } from 'next-intl';

export default function Aesthetics() {
    const t = useTranslations('Aesthetics');
    return (
        <section className={styles.aesthetics}>
            <div id="aestheticsContainer">
                <article className={styles.wrapper}>
                    <hgroup className={styles.textwrapper}>
                        <h1 className={styles.title}>{t('title')}</h1>
                        <h2 className={styles.header}>{t('header')}</h2>
                        <p
                            className={styles.description}
                            style={{
                                direction: t('descriptionPartOne').includes('Aesthetics')
                                    ? 'ltr'
                                    : 'rtl',
                            }}>
                            <bdi>{t('descriptionPartOne')}</bdi>
                        </p>
                        <br />
                        <p
                            className={`${styles.description} ${styles.second}`}
                            style={{
                                direction: t('descriptionPartTwo').includes('Design')
                                    ? 'ltr'
                                    : 'rtl',
                            }}>
                            <bdi>{t('descriptionPartTwo')}</bdi>
                        </p>
                    </hgroup>
                    <AestheticsSlider />
                </article>
            </div>
        </section>
    );
}
