import styles from './Footer.module.css';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div id="footerContainer">
                <section className={styles.wrapper}>
                    <article className={styles.article}>
                        <Image
                            className={styles.logo}
                            src="/logo/logo.svg"
                            alt="logo"
                            width={60}
                            height={60}
                        />
                        <h1 className={styles.title}>Creating professional websites accessible</h1>
                        <small className={styles.copywrite}>
                            &copy;<time>2023</time> GoldenFunc and our respective clients.
                        </small>
                    </article>
                    <article>
                        <ul className={styles.linkBox}>
                            <Link id="contactUs" href={'/contact-us'} className={styles.link}>
                                تماس‌با‌ما
                            </Link>
                            <Link
                                id="pricing"
                                href={'/cheap-website-design-services'}
                                className={styles.link}>
                                تعرفه‌ها
                            </Link>
                            <Link id="services" href={'/services'} className={styles.link}>
                                خدمات
                            </Link>
                            <Link id="home" href={'/'} className={styles.link}>
                                صفحه‌نخست
                            </Link>
                        </ul>
                    </article>
                </section>
            </div>
        </footer>
    );
}
