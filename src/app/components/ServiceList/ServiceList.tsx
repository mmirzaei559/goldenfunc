import Image from 'next/image';
import styles from './ServiceList.module.css';
import Link from 'next/link';
import ServiceCard from '../ServiceCard/ServiceCard';
import { useTranslations } from 'next-intl';

export default function ServiceList() {
    const t = useTranslations('ServiceList');

    const items = [
        {
            id: 1,
            title: 'FINANCE SOLUTIONS',
            iconAddress: '/services/accounting.jpg',
            color: '#1c90ef',
            description:
                'Financial solution is the generic term commonly used to reference financial products and services. More specifically, the concept encompasses all services related to moving money, thus optimizing management of finance and business.',
            famousName1: 'XERO',
            famousLink1: 'https://www.xero.com/us/',
            famousName2: 'ZOHO',
            famousLink2: 'https://www.zoho.com/uk/financeplus/',
        },
        {
            id: 2,
            title: 'ERP',
            iconAddress: '/services/erp-system.jpg',
            color: '#5565f4',
            description:
                'Enterprise resource planning (ERP) is a software system that helps you run your entire business, supporting automation and processes in finance, human resources, manufacturing, supply chain, services, procurement, and more.',
            famousName1: 'ODOO',
            famousLink1: 'https://www.odoo.com/',
            famousName2: 'SAP',
            famousLink2: 'https://www.sap.com/',
        },
        {
            id: 3,
            title: 'E-COMMERCE SOLUTIONS',
            iconAddress: '/services/e-commerce.jpg',
            color: '#26d3ba',
            description:
                'E-commerce solutions refer to a set of software and technology tools that help businesses sell products and services online. These solutions typically include a website or online storefront, a shopping cart, payment processing systems, and inventory management tools',
            famousName1: 'SHOPIFY',
            famousLink1: 'https://www.shopify.com/',
            famousName2: 'WIX',
            famousLink2: 'https://www.wix.com/ecommerce/website',
        },
        {
            id: 4,
            title: 'ONLINE-GALLERY',
            iconAddress: '/services/online-gallery.jpg',
            color: '#52d78b',
            description:
                'An online art gallery is a website that display artworks. Usually, the online gallery is run as a business, with the purpose of displaying the artwork being to promote it to potential buyers. Other variations include: An online art market for collectors also known as an online secondary market.',
            famousName1: 'BLUE THUMB',
            famousLink1: 'https://bluethumb.com.au/',
            famousName2: 'U GALLERY',
            famousLink2: 'https://www.ugallery.com/',
        },
        {
            id: 5,
            title: 'QUEUE',
            iconAddress: '/services/virtual-queuing.jpg',
            color: '#3bd3cb',
            description:
                'A virtual queue is a customer journey management solution that lets businesses digitally alter their lineups. This technology also allows them to control the whole process from end to end. It also allows customers to wait to receive products and services on their phones rather than in long, arduous lineups.',
            famousName1: 'Q LESS',
            famousLink1: 'https://qless.com/',
            famousName2: 'Q MATIC',
            famousLink2: 'https://www.qmatic.com/solutions/virtual-queuing-system',
        },
        {
            id: 6,
            title: 'TESTING',
            iconAddress: '/services/online-testing.jpg',
            color: '#ecdb59',
            description:
                'Online tests can be used for diagnostic, formative or summative purposes, providing a wide variety of question types, including multiple-choice, gap-fill, interactive and short-answer questions.',
            famousName1: 'EXAM ONLINE',
            famousLink1: 'https://examonline.in',
            famousName2: 'SMOWL',
            famousLink2: 'https://smowl.net/en/',
        },
    ];

    return (
        <section className={styles.serviceList}>
            <div id="serviceListContainer">
                <div className={styles.wrapper}>
                    <div>
                        <h1 className={styles.header}>{t('title')}</h1>
                    </div>
                    <div
                        style={{
                            direction: t('description').includes('business') ? 'ltr' : 'rtl',
                        }}>
                        <p className={styles.description}>{t('description')}</p>
                    </div>

                    <div id="serviceListItemsWrapper" className={styles.itemsWrapper}>
                        {items.map((i) => {
                            return <ServiceCard key={i.id} item={i} />;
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
