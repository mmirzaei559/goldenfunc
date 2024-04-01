import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';
import { useTranslations } from 'next-intl';
import LocalSwitcher from '../LocaleSwitcher/LocaleSwitcher';

export default function Navbar() {
    const t = useTranslations('Navigation');

    return (
        <nav className={styles.navBar}>
            <div id="navContainer">
                <section className={styles.wrapper}>
                    <Link className={styles.logo} href={'/'}>
                        <Image
                            loading="lazy"
                            className={styles.img}
                            src="/logo/logo.svg"
                            alt="GoldenFunc Web Design Agency"
                            width={60}
                            height={60}
                        />
                    </Link>
                    <ul className={styles.navBarLinkBox}>
                        <li>
                            <Link id="contactUs" href={'/contact-us'} className={styles.link}>
                                {t('contacts')}
                            </Link>
                        </li>
                        <li>
                            <Link
                                id="pricing"
                                href={'/cheap-website-design-services'}
                                className={styles.link}>
                                {t('pricing')}
                            </Link>
                        </li>
                        <li>
                            <Link id="services" href={'/services'} className={styles.link}>
                                {t('services')}
                            </Link>
                        </li>
                        <li>
                            <Link id="home" href={'/'} className={styles.link}>
                                {t('home')}
                            </Link>
                        </li>
                    </ul>
                    <LocalSwitcher />
                </section>
            </div>
        </nav>
    );
}
