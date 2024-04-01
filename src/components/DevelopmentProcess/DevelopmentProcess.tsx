import Image from 'next/image';
import styles from './DevelopmentProcess.module.css';
import { useTranslations } from 'next-intl';

export default function DevelopmentProcess() {
    const t = useTranslations('DevelopmentProcess');
    return (
        <section className={styles.developmentProcess}>
            <div id="developmentProcessContainer">
                <div className={styles.wrapper}>
                    <hgroup className={styles.textwrapper}>
                        <h1 className={styles.title}>{t('title')}</h1>
                        <h2 className={styles.header}>{t('header')}</h2>
                        <p
                            className={styles.description}
                            style={{
                                direction: t('description').includes('Our') ? 'ltr' : 'rtl',
                            }}>
                            {t('description')}
                        </p>
                    </hgroup>

                    <section
                        className={styles.stepsWrapper}
                        style={{
                            flexDirection: t('description').includes('Our') ? 'row' : 'row-reverse',
                        }}>
                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/choice.svg"
                                    alt="choice icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>{t('plan')}</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/tech-talking.svg"
                                    alt="talking icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>{t('meeting')}</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/contract.svg"
                                    alt="contract icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>{t('contract')}</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/research.svg"
                                    alt="research icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>{t('research')}</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/design.svg"
                                    alt="design icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>{t('design')}</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/programing.svg"
                                    alt="programing icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>{t('build')}</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/testing.svg"
                                    alt="QA icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>{t('qa')}</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/launch.svg"
                                    alt="launch icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>{t('launch')}</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/support.svg"
                                    alt="support icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>{t('support')}</p>
                            </div>
                        </article>
                    </section>
                </div>
            </div>
        </section>
    );
}
