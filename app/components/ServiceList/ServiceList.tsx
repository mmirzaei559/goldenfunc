import Image from 'next/image';
import styles from './ServiceList.module.css';
import ServiceItem from '../ServiceItem/ServiceItem';
import Link from 'next/link';

export default function ServiceList() {
    const items = [
        {
            id: 1,
            title: 'مالی',
            iconAddress: '/services/finance.webp',
        },
        {
            id: 2,
            title: 'ERP',
            iconAddress: '/services/erp.webp',
        },
        {
            id: 3,
            title: 'فروشگاهی',
            iconAddress: '/services/eccomerc.webp',
        },
        {
            id: 4,
            title: 'نمایشگاه آنلاین',
            iconAddress: '/services/online-gallery.webp',
        },
        {
            id: 5,
            title: 'نوبت‌دهی',
            iconAddress: '/services/queue.webp',
        },
        {
            id: 6,
            title: 'آزمون',
            iconAddress: '/services/testing.webp',
        },
        {
            id: 7,
            title: 'آموزشی',
            iconAddress: '/services/education.webp',
        },
        {
            id: 8,
            title: 'سامانه ابری',
            iconAddress: '/services/cloud.webp',
        },
    ];

    return (
        <section className={styles.serviceList}>
            <div id="serviceListContainer">
                <div className={styles.wrapper}>
                    <div>
                        <h1 className={styles.header}>
                            ما راه‌حل‌ های هوشمندانه‌ای برای نیازهای تجاری شما ارائه می دهیم
                        </h1>
                    </div>

                    <div id="serviceListItemsWrapper" className={styles.itemsWrapper}>
                        {items.map((i) => {
                            return <ServiceItem key={i.id} item={i} />;
                        })}
                    </div>

                    <div className={styles.showMore}>
                        <div className={styles.wrapper}>
                            <Link className={styles.logo} href={'/services'}>
                                <Image
                                    loading="lazy"
                                    className={styles.img}
                                    src={'/services/show-more.svg'}
                                    alt="show more"
                                    width={50}
                                    height={50}
                                />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
