import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navBar}>
            <div id="navContainer">
                <section className={styles.wrapper}>
                    <Link className={styles.logo} href={'/'}>
                        <Image
                            loading="lazy"
                            className={styles.img}
                            src="/logo/logo.svg"
                            alt="goldenfunc"
                            width={60}
                            height={60}
                        />
                    </Link>

                    <ul className={styles.navBarLinkBox}>
                        <li>
                            <Link id="contactUs" href={'/contact-us'} className={styles.link}>
                                تماس‌با‌ما
                            </Link>
                        </li>
                        <li>
                            <Link
                                id="pricing"
                                href={'/cheap-website-design-services'}
                                className={styles.link}>
                                تعرفه‌ها
                            </Link>
                        </li>
                        <li>
                            <Link id="services" href={'/services'} className={styles.link}>
                                خدمات
                            </Link>
                        </li>
                        <li>
                            <Link id="home" href={'/'} className={styles.link}>
                                صفحه‌نخست
                            </Link>
                        </li>
                    </ul>
                </section>
            </div>
        </nav>
    );
}
