import Image from 'next/image';
import styles from './Why.module.css';
import { useTranslations } from 'next-intl';

export default function Why() {
    const t = useTranslations('Why');

    return (
        <section className={styles.why}>
            <div id="whyContainer">
                <article className={styles.wrapper}>
                    <hgroup className={styles.textWrapper}>
                        <h1 className={styles.title}>{t('title')}</h1>
                        <h2 className={styles.header}>{t('because')}</h2>
                        <div className={styles.principles}>
                            <h3>
                                <span className={styles.point}>{t('titleOne')}</span> {t('descOne')}
                            </h3>
                            <h3>
                                <span className={styles.point}>{t('titleTwo')}</span> {t('descTwo')}{' '}
                            </h3>
                            <h3>
                                <span className={styles.point}>{t('titleThree')}</span>{' '}
                                {t('descThree')}{' '}
                            </h3>
                            <h3>
                                <span className={styles.point}>{t('titleFour')}</span>{' '}
                                {t('descFour')}{' '}
                            </h3>
                        </div>
                    </hgroup>
                    <div className={styles.imgsWrapper}>
                        <Image
                            loading="lazy"
                            className={styles.img}
                            src="/why/quality.svg"
                            alt="quality image"
                            width={300}
                            height={300}
                        />
                        <Image
                            loading="lazy"
                            className={styles.img}
                            src="/why/schedule.svg"
                            alt="schedule image"
                            width={300}
                            height={300}
                        />
                        <Image
                            loading="lazy"
                            className={styles.img}
                            src="/why/customer.svg"
                            alt="customer image"
                            width={300}
                            height={300}
                        />

                        <Image
                            loading="lazy"
                            className={styles.img}
                            src="/why/responsibility.svg"
                            alt="responsibility image"
                            width={300}
                            height={300}
                        />
                    </div>
                </article>
            </div>
        </section>
    );
}
