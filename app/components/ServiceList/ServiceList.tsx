import Image from 'next/image';
import styles from './ServiceList.module.css';
import ServiceItem from '../ServiceItem/ServiceItem';
import Link from 'next/link';

export default function ServiceList() {
    const items = [
        {
            id: 1,
            title: 'مالی',
            iconAddress: '/services/finance.jpg',
        },
        {
            id: 2,
            title: 'ERP',
            iconAddress: '/services/erp.jpg',
        },
        {
            id: 3,
            title: 'فروشگاهی',
            iconAddress: '/services/eccomerc.jpg',
        },
        {
            id: 4,
            title: 'نمایشگاه آنلاین',
            iconAddress: '/services/online-gallery.jpg',
        },
        {
            id: 5,
            title: 'نوبت‌دهی',
            iconAddress: '/services/queue.jpg',
        },
        {
            id: 6,
            title: 'آزمون',
            iconAddress: '/services/testing.jpg',
        },
        {
            id: 7,
            title: 'آموزشی',
            iconAddress: '/services/education.jpg',
        },
        {
            id: 8,
            title: 'سامانه ابری',
            iconAddress: '/services/cloud.jpg',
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
