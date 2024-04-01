import { Metadata } from 'next';
import Link from 'next/link';
import styles from './cheapWebsiteDesignServices.module.css';
import { useTranslations } from 'next-intl';

export const metadata: Metadata = {
    title: 'تعرفه‌ها - GoldenFunc Web Design Agency - آژانس طراحی سایت گلدن فانک',
    alternates: {
        canonical: 'https://www.goldenfunc.com/cheap-website-design-services',
    },
};

export default function CheapWebsiteDesignServices() {
    const t = useTranslations('CheapWebsiteDesignServices');

    return (
        <section className={styles.cheapWebsiteDesignServices}>
            <div id="cheapWebsiteDesignServicesContainer">
                <header className={styles.header}>
                    <h2 className={styles.h3}>{t('title')}</h2>
                    <h1 className={styles.h1}>{t('header')} </h1>
                    <br />
                    <h3>{t('descriptionOne')} </h3>
                    <h3 className={styles.desc}>{t('descriptionTwo')} </h3>
                    <hr className={styles.hr} />
                    <h3 className={styles.h5}>
                        Mobile Friendly | Edge of Knowledge | SEO Friendly
                    </h3>
                </header>
                <div className={styles.cards}>
                    <div className={styles.card}>
                        <h1 className={styles.cardHeader}>Silver Plan</h1>
                        <div className={styles.price}>
                            <sup className={styles.sup}>$945</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>Bespoke Design</li>
                            <li className={styles.option}>1 Domain Name ( 1Yr)</li>
                            <li className={styles.option}>Managed Hosting( 1Yr)</li>
                            <li className={styles.option}>4 Email Accounts</li>
                            <li className={styles.option}>Mobile Responsive</li>
                            <li className={styles.option}>4 Custom Pages</li>
                            <li className={styles.option}>Content Management System</li>
                            <li className={styles.option}>Search Engine Optimised</li>
                            <li className={styles.option}>Social Media Integration</li>
                            <li className={styles.option}>Visitor Analytics System</li>
                            <li className={styles.option}>customer support ( 1Yr)</li>
                        </ul>
                        <Link
                            href={{
                                pathname: '/contact-us',
                                query: {
                                    packageSelected: 'power',
                                },
                            }}
                            className={styles.ordering}>
                            Get A Quote
                        </Link>
                    </div>

                    <div className={styles.card}>
                        <h1 className={styles.cardHeader}>Platinum Plan</h1>
                        <div className={styles.price}>
                            <sup className={styles.sup}>$1,260</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>Bespoke Design</li>
                            <li className={styles.option}>2 Domains Name ( 1Yr)</li>
                            <li className={styles.option}>Managed Hosting( 1Yr)</li>
                            <li className={styles.option}>8 Email Accounts</li>
                            <li className={styles.option}>Mobile Responsive</li>
                            <li className={styles.option}>8 Custom Pages</li>
                            <li className={styles.option}>Content Management System</li>
                            <li className={styles.option}>Search Engine Optimised</li>
                            <li className={styles.option}>Social Media Integration</li>
                            <li className={styles.option}>Visitor Analytics System</li>
                            <li className={styles.option}>PWA</li>
                            <li className={styles.option}>customer support ( 1Yr)</li>
                        </ul>
                        <Link
                            href={{
                                pathname: '/contact-us',
                                query: {
                                    packageSelected: 'platinum',
                                },
                            }}
                            className={styles.ordering}>
                            Get A Quote
                        </Link>
                    </div>
                    <div className={styles.card}>
                        <h1 className={styles.cardHeader}>Gold Plan</h1>
                        <div className={styles.price}>
                            <sup className={styles.sup}>$1,575</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>Bespoke Design</li>
                            <li className={styles.option}>3 Domains Name ( 1Yr)</li>
                            <li className={styles.option}>Managed Hosting( 1Yr)</li>
                            <li className={styles.option}>10 Email Accounts</li>
                            <li className={styles.option}>Mobile Responsive</li>
                            <li className={styles.option}>10 Custom Pages</li>
                            <li className={styles.option}>Content Management System</li>
                            <li className={styles.option}>Search Engine Optimised</li>
                            <li className={styles.option}>Social Media Integration</li>
                            <li className={styles.option}>Visitor Analytics System</li>
                            <li className={styles.option}>PWA</li>
                            <li className={styles.option}>Android & iOS Application</li>
                            <li className={styles.option}>customer support ( 1Yr)</li>
                        </ul>
                        <Link
                            href={{
                                pathname: '/contact-us',
                                query: {
                                    packageSelected: 'gold',
                                },
                            }}
                            className={styles.ordering}>
                            Get A Quote
                        </Link>
                    </div>
                    <div className={styles.card}>
                        <h1 className={styles.cardHeader}>Californium Plan</h1>
                        <div className={styles.price}>
                            <sup className={styles.sup}>$2,250</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>Bespoke Design</li>
                            <li className={styles.option}>4 Domains Name ( 1Yr)</li>
                            <li className={styles.option}>Managed Hosting( 1Yr)</li>
                            <li className={styles.option}>15 Email Accounts</li>
                            <li className={styles.option}>Mobile Responsive</li>
                            <li className={styles.option}>15 Custom Pages</li>
                            <li className={styles.option}>Content Management System</li>
                            <li className={styles.option}>Search Engine Optimised</li>
                            <li className={styles.option}>Social Media Integration</li>
                            <li className={styles.option}>Visitor Analytics System</li>
                            <li className={styles.option}>PWA</li>
                            <li className={styles.option}>Android & iOS Application</li>
                            <li className={styles.option}>Customisable Pages</li>
                            <li className={styles.option}>SMS Panel</li>
                            <li className={styles.option}>customer support ( 1Yr)</li>
                        </ul>
                        <Link
                            href={{
                                pathname: '/contact-us',
                                query: {
                                    packageSelected: 'californium',
                                },
                            }}
                            className={styles.ordering}>
                            Get A Quote
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
