import Link from 'next/link';
import styles from './cheapWebsiteDesignServices.module.css';

export default function cheapWebsiteDesignServices() {
    return (
        <section className={styles.cheapWebsiteDesignServices}>
            <div id="cheapWebsiteDesignServicesContainer">
                <header className={styles.header}>
                    <h1 className={styles.h1}> طراحی وب سایت فقط با 45 میلیون تومن</h1>
                    <h3 className={styles.h3}>
                        بدون استفاده از قالب آماده و توسعه یونیک و اختصاصی تمام طرح‌ها
                    </h3>
                    <h5 className={styles.h5}>
                        Mobile Friendly | Edge of Knowledge | SEO Friendly
                    </h5>
                </header>
                <div className={styles.cards}>
                    <div className={styles.card}>
                        <h3 className={styles.cardHeader}>طرح پایه</h3>
                        <div className={styles.price}>
                            45,000,000
                            <sup className={styles.sup}>T</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>
                                حداکثر <strong>3</strong> صفحه
                            </li>
                            <li className={styles.option}>
                                <strong>واکنش گرا موبایل تبلت</strong>
                            </li>
                            <li className={styles.option}>
                                میزبان وب <strong>1</strong> سال
                            </li>
                            <li className={styles.option}>
                                (.com/.ir) دامنه <strong>2 </strong> عدد
                            </li>
                            <li className={styles.option}>
                                <strong>SSL</strong> گواهی
                            </li>
                            <li className={styles.option}>
                                ایمیل تجاری <strong>3</strong> عدد
                            </li>
                            <li className={styles.option}>
                                <strong>ایجاد صفحه در رسانه‌های اجتماعی</strong>
                            </li>
                            <li className={styles.option}>
                                <strong>SEO</strong> رعایت اصول
                            </li>
                            <li className={styles.option}>
                                <strong>PWA</strong> قابلیت
                            </li>
                            <li className={styles.option}>
                                پشتیبانی فنی <strong>6</strong> ماه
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
                        <h3 className={styles.cardHeader}>طرح تجاری کوچک</h3>
                        <div className={styles.price}>
                            75,000,000
                            <sup className={styles.sup}>T</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>
                                حداکثر <strong>6</strong> صفحه
                            </li>
                            <li className={styles.option}>
                                <strong>واکنش گرا موبایل تبلت</strong>
                            </li>
                            <li className={styles.option}>
                                میزبان وب <strong>1</strong> سال
                            </li>
                            <li className={styles.option}>
                                (.com/.ir) دامنه <strong>2 </strong> عدد
                            </li>
                            <li className={styles.option}>
                                <strong>SSL</strong> گواهی
                            </li>
                            <li className={styles.option}>
                                ایمیل تجاری <strong>6</strong> عدد
                            </li>
                            <li className={styles.option}>
                                <strong>ایجاد صفحه در رسانه‌های اجتماعی</strong>
                            </li>
                            <li className={styles.option}>
                                <strong>SEO</strong> رعایت اصول
                            </li>
                            <li className={styles.option}>
                                <strong>PWA</strong> قابلیت
                            </li>
                            <li className={styles.option}>
                                پشتیبانی فنی <strong>1</strong> سال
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
                        <h3 className={styles.cardHeader}>طرح تجاری متوسط</h3>
                        <div className={styles.price}>
                            95,000,000
                            <sup className={styles.sup}>T</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>
                                حداکثر <strong>9</strong> صفحه
                            </li>
                            <li className={styles.option}>
                                <strong>واکنش گرا موبایل تبلت</strong>
                            </li>
                            <li className={styles.option}>
                                میزبان وب <strong>2</strong> سال
                            </li>
                            <li className={styles.option}>
                                (.com/.net/.ir) دامنه <strong>3 </strong> عدد
                            </li>
                            <li className={styles.option}>
                                <strong>SSL</strong> گواهی
                            </li>
                            <li className={styles.option}>
                                ایمیل تجاری <strong>9</strong> عدد
                            </li>
                            <li className={styles.option}>
                                <strong>ایجاد صفحه در رسانه‌های اجتماعی</strong>
                            </li>
                            <li className={styles.option}>
                                <strong>SEO</strong> رعایت اصول
                            </li>
                            <li className={styles.option}>
                                <strong>PWA</strong> قابلیت
                            </li>
                            <li className={styles.option}>
                                پشتیبانی فنی <strong>1</strong> سال
                            </li>
                            <li className={styles.option}>
                                <strong>Google Analytics</strong> قابلیت
                            </li>
                            <li className={styles.option}>
                                قابلیت <strong>چت با مشتری </strong>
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
                        <h3 className={styles.cardHeader}>طرح تجاری بزرگ</h3>
                        <div className={styles.price}>
                            125,000,000
                            <sup className={styles.sup}>T</sup>
                        </div>
                        <ul>
                            <li className={styles.option}>
                                حداکثر <strong>12</strong> صفحه
                            </li>
                            <li className={styles.option}>
                                <strong>واکنش گرا موبایل تبلت</strong>
                            </li>
                            <li className={styles.option}>
                                میزبان وب <strong>3</strong> سال
                            </li>
                            <li className={styles.option}>
                                (.com/.net/.org/.ir) دامنه <strong>4 </strong> عدد
                            </li>
                            <li className={styles.option}>
                                <strong>SSL</strong> گواهی
                            </li>
                            <li className={styles.option}>
                                ایمیل تجاری <strong>12</strong> عدد
                            </li>
                            <li className={styles.option}>
                                <strong>ایجاد صفحه در رسانه‌های اجتماعی</strong>
                            </li>
                            <li className={styles.option}>
                                <strong>SEO</strong> رعایت اصول
                            </li>
                            <li className={styles.option}>
                                <strong>PWA</strong> قابلیت
                            </li>
                            <li className={styles.option}>
                                پشتیبانی فنی <strong>2</strong> سال
                            </li>
                            <li className={styles.option}>
                                <strong>Google Analytics</strong> قابلیت
                            </li>
                            <li className={styles.option}>
                                قابلیت <strong>چت با مشتری </strong>
                            </li>
                            <li className={styles.option}>
                                <strong>sms پنل ارسال </strong>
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
