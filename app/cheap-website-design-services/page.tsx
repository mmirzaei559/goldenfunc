import { Metadata } from 'next';
import Link from 'next/link';
import styles from './cheapWebsiteDesignServices.module.css';

export const metadata: Metadata = {
    title: 'تعرفه‌ها - GoldenFunc Web Design Agency - آژانس طراحی سایت گلدن فانک',
    alternates: {
        canonical: 'https://www.goldenfunc.com/cheap-website-design-services',
    },
};

export default function cheapWebsiteDesignServices() {
    return (
        <section className={styles.cheapWebsiteDesignServices}>
            <div id="cheapWebsiteDesignServicesContainer">
                <header className={styles.header}>
                    <h1 className={styles.h1}> طراحی وب سایت فقط با 45 میلیون تومن</h1>
                    <h2 className={styles.h3}>
                        بدون استفاده از قالب آماده و توسعه یونیک و اختصاصی تمام طرح‌ها
                    </h2>
                    <h3 className={styles.h5}>
                        Mobile Friendly | Edge of Knowledge | SEO Friendly
                    </h3>
                </header>
                <div className={styles.cards}>
                    <div className={styles.card}>
                        <h1 className={styles.cardHeader}>طرح پایه</h1>
                        <div className={styles.price}>
                            45,000,000
                            <sup className={styles.sup}>T</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>
                                حداکثر <span>3</span> صفحه
                            </li>
                            <li className={styles.option}>
                                <span>واکنش گرا موبایل تبلت</span>
                            </li>
                            <li className={styles.option}>
                                میزبان وب <span>1</span> سال
                            </li>
                            <li className={styles.option}>
                                (.com/.ir) دامنه <span>2 </span> عدد
                            </li>
                            <li className={styles.option}>
                                <span>SSL</span> گواهی
                            </li>
                            <li className={styles.option}>
                                ایمیل تجاری <span>3</span> عدد
                            </li>
                            <li className={styles.option}>
                                <span>ایجاد صفحه در رسانه‌های اجتماعی</span>
                            </li>
                            <li className={styles.option}>
                                <span>SEO</span> رعایت اصول
                            </li>
                            <li className={styles.option}>
                                <span>PWA</span> قابلیت
                            </li>
                            <li className={styles.option}>
                                پشتیبانی فنی <span>6</span> ماه
                            </li>
                        </ul>
                        <Link
                            href={{
                                pathname: '/contact-us',
                                query: {
                                    packageSelected: 'basic',
                                },
                            }}
                            className={styles.ordering}>
                            ثبت سفارش
                        </Link>
                    </div>

                    <div className={styles.card}>
                        <h1 className={styles.cardHeader}>طرح تجاری کوچک</h1>
                        <div className={styles.price}>
                            75,000,000
                            <sup className={styles.sup}>T</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>
                                حداکثر <span>6</span> صفحه
                            </li>
                            <li className={styles.option}>
                                <span>واکنش گرا موبایل تبلت</span>
                            </li>
                            <li className={styles.option}>
                                میزبان وب <span>1</span> سال
                            </li>
                            <li className={styles.option}>
                                (.com/.ir) دامنه <span>2 </span> عدد
                            </li>
                            <li className={styles.option}>
                                <span>SSL</span> گواهی
                            </li>
                            <li className={styles.option}>
                                ایمیل تجاری <span>6</span> عدد
                            </li>
                            <li className={styles.option}>
                                <span>ایجاد صفحه در رسانه‌های اجتماعی</span>
                            </li>
                            <li className={styles.option}>
                                <span>SEO</span> رعایت اصول
                            </li>
                            <li className={styles.option}>
                                <span>PWA</span> قابلیت
                            </li>
                            <li className={styles.option}>
                                پشتیبانی فنی <span>1</span> سال
                            </li>
                        </ul>
                        <Link
                            href={{
                                pathname: '/contact-us',
                                query: {
                                    packageSelected: 'small-business',
                                },
                            }}
                            className={styles.ordering}>
                            ثبت سفارش
                        </Link>
                    </div>
                    <div className={styles.card}>
                        <h1 className={styles.cardHeader}>طرح تجاری متوسط</h1>
                        <div className={styles.price}>
                            95,000,000
                            <sup className={styles.sup}>T</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>
                                حداکثر <span>9</span> صفحه
                            </li>
                            <li className={styles.option}>
                                <span>واکنش گرا موبایل تبلت</span>
                            </li>
                            <li className={styles.option}>
                                میزبان وب <span>2</span> سال
                            </li>
                            <li className={styles.option}>
                                (.com/.net/.ir) دامنه <span>3 </span> عدد
                            </li>
                            <li className={styles.option}>
                                <span>SSL</span> گواهی
                            </li>
                            <li className={styles.option}>
                                ایمیل تجاری <span>9</span> عدد
                            </li>
                            <li className={styles.option}>
                                <span>ایجاد صفحه در رسانه‌های اجتماعی</span>
                            </li>
                            <li className={styles.option}>
                                <span>SEO</span> رعایت اصول
                            </li>
                            <li className={styles.option}>
                                <span>PWA</span> قابلیت
                            </li>
                            <li className={styles.option}>
                                پشتیبانی فنی <span>1</span> سال
                            </li>
                            <li className={styles.option}>
                                <span>Google Analytics</span> قابلیت
                            </li>
                            <li className={styles.option}>
                                قابلیت <span>چت با مشتری </span>
                            </li>
                        </ul>
                        <Link
                            href={{
                                pathname: '/contact-us',
                                query: {
                                    packageSelected: 'midsize-business',
                                },
                            }}
                            className={styles.ordering}>
                            ثبت سفارش
                        </Link>
                    </div>
                    <div className={styles.card}>
                        <h1 className={styles.cardHeader}>طرح تجاری بزرگ</h1>
                        <div className={styles.price}>
                            125,000,000
                            <sup className={styles.sup}>T</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>
                                حداکثر <span>12</span> صفحه
                            </li>
                            <li className={styles.option}>
                                <span>واکنش گرا موبایل تبلت</span>
                            </li>
                            <li className={styles.option}>
                                میزبان وب <span>3</span> سال
                            </li>
                            <li className={styles.option}>
                                (.com/.net/.org/.ir) دامنه <span>4 </span> عدد
                            </li>
                            <li className={styles.option}>
                                <span>SSL</span> گواهی
                            </li>
                            <li className={styles.option}>
                                ایمیل تجاری <span>12</span> عدد
                            </li>
                            <li className={styles.option}>
                                <span>ایجاد صفحه در رسانه‌های اجتماعی</span>
                            </li>
                            <li className={styles.option}>
                                <span>SEO</span> رعایت اصول
                            </li>
                            <li className={styles.option}>
                                <span>PWA</span> قابلیت
                            </li>
                            <li className={styles.option}>
                                پشتیبانی فنی <span>2</span> سال
                            </li>
                            <li className={styles.option}>
                                <span>Google Analytics</span> قابلیت
                            </li>
                            <li className={styles.option}>
                                قابلیت <span>چت با مشتری </span>
                            </li>
                            <li className={styles.option}>
                                <span>sms پنل ارسال </span>
                            </li>
                        </ul>
                        <Link
                            href={{
                                pathname: '/contact-us',
                                query: {
                                    packageSelected: 'large-business',
                                },
                            }}
                            className={styles.ordering}>
                            ثبت سفارش
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
