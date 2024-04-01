import { useTranslations } from 'next-intl';
import styles from './Footer.module.css';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
    const t = useTranslations('Navigation');
    return (
        <footer className={styles.footer}>
            <div id="footerContainer">
                <section className={styles.wrapper}>
                    <article className={styles.article} title="GoldenFunc Web Design Agency">
                        <Image
                            loading="lazy"
                            className={styles.logo}
                            src="/logo/logo.svg"
                            alt="goldenfunc"
                            width={60}
                            height={60}
                        />
                        <h1 className={styles.title}>Creating professional websites accessible</h1>
                        <small title="copyright" className={styles.copyright}>
                            &copy;<time>2024</time> GoldenFunc and our respective clients.
                        </small>
                    </article>
                    <article>
                        <ul className={styles.linkBox}>
                            <li className={styles.li}>
                                <Link
                                    id="footer-link-contactUs"
                                    href={'/contact-us'}
                                    className={styles.link}>
                                    {t('contacts')}{' '}
                                </Link>
                            </li>
                            <li className={styles.li}>
                                <Link
                                    id="footer-link-pricing"
                                    href={'/cheap-website-design-services'}
                                    className={styles.link}>
                                    {t('pricing')}
                                </Link>
                            </li>
                            <li className={styles.li}>
                                <Link
                                    id="footer-link-services"
                                    href={'/services'}
                                    className={styles.link}>
                                    {t('services')}
                                </Link>
                            </li>
                            <li className={styles.li}>
                                <Link id="footer-link-home" href={'/'} className={styles.link}>
                                    {t('home')}
                                </Link>
                            </li>
                        </ul>
                    </article>
                </section>
            </div>
        </footer>
    );
}
