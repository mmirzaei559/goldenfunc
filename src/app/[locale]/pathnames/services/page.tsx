import { Metadata } from 'next';
import styles from './services.module.css';
import SquareBox from '../../../../components/SquareBox/SquareBox';
import ServiceItemDetail from '../../../../components/ServiceItemDetail/ServiceItemDetail';
import { useTranslations } from 'next-intl';

export const metadata: Metadata = {
    title: 'خدمات - GoldenFunc Web Design Agency - آژانس طراحی سایت گلدن فانک',
    alternates: {
        canonical: 'https://www.goldenfunc.com/services',
    },
};

export default function Services() {
    const t = useTranslations('Services');
    const items = [
        {
            id: 1,
            title: 'Financial Solution',
            iconAddress: '/services/finance.webp',
            description:
                'Financial solution is the generic term commonly used to reference financial productsand services. More specifically, the concept encompasses all services related to moving money, thus optimizing management of finance and business, such as: payments, receipts, generation of payment vouchers, transfers, loans, etc',
        },
        {
            id: 2,
            title: 'ERP',
            iconAddress: '/services/erp.webp',
            description:
                'Enterprise resource planning (ERP) is a software system that helps you run your entire business, supporting automation and processes in finance, human resources, manufacturing, supply chain, services, procurement, and more.',
        },
        {
            id: 3,
            title: 'Ecommerce',
            iconAddress: '/services/e-commerce.webp',
            description:
                'Ecommerce or electronic commerce is the trading of goods and services on the internet. It is your bustling city center or brick-and-mortar shop translated into zeroes and ones on the internet superhighway.',
        },
        {
            id: 4,
            title: 'Online Gallery',
            iconAddress: '/services/online-gallery.webp',
            description:
                'An online art gallery is a website that display artworks. Usually, the online gallery is run as a business, with the purpose of displaying the artwork being to promote it to potential buyers. Other variations include: An online art market for collectors also known as an online secondary market.',
        },
        {
            id: 5,
            title: 'Virtual Queue',
            iconAddress: '/services/queue.webp',
            description:
                'A virtual queue—also known as an online queue, digital queue, digital line, or virtual line— is a queue of website or app visitors that exists within a virtual waiting room. Website managers use virtual queuing to control the flow of visitors arriving to a web page or website.',
        },
        {
            id: 6,
            title: 'Online Exams',
            iconAddress: '/services/testing.webp',
            description:
                'Online exams, also known as virtual exams, enables examiners to conduct exams using the internet for remote candidates. In an online examination, candidates are expected to answer the questions on their systems. The test window closes once the exam is over.',
        },
        {
            id: 7,
            title: 'Cloud-Based Solutions',
            iconAddress: '/services/cloud.webp',
            description:
                "Cloud-based solutions (or 'cloud' for short) stands for on-demand delivery of computing resources over the Internet. On a pay-for-use-basis, you can get access to as many resources as you need such as storage space, software and applications, networks, and other on-demand services.",
        },
        {
            id: 8,
            title: 'Online Education',
            iconAddress: '/services/education.webp',
            description:
                "Online learning means that you study remotely. It's also referred to as called Distance Learning or E-learning. It's an alternative way to study at university, and instead of going to classrooms, you study at home, or wherever you choose, via the internet.",
        },
        {
            id: 9,
            title: 'Maintain Legacy Projects',
            iconAddress: '/services/completing.webp',
            description:
                'Many companies depend on legacy software for some of their most business-critical processing. But useful as they are, those applications can hold companies back from being able to keep pace with rapidly changing marketplace demands. The culprit is the technical debt of their legacy apps. ',
        },
        {
            id: 10,
            title: 'Virtual Meeting Platforms',
            iconAddress: '/services/meeting.webp',
            description:
                'Virtual meeting platforms are video applications and software that bring people together over the internet. Usually, this software includes a form of video conferencing, as well as tools like chat, reactions and screen sharing. Examples of this software include Zoom, Webex, Google Meet, Lifesize and Jami',
        },
        {
            id: 11,
            title: 'Reservation System',
            iconAddress: '/services/reservation.webp',
            description:
                'A reservation system, also known as an online booking system, allows you to accept bookings online directly. Your customer can not only see what tours are available for what dates, but also proceed to book on the spot and even make payment—all handled online and instantly.',
        },
        {
            id: 12,
            title: 'Consulting',
            iconAddress: '/services/consulting.webp',
            description:
                'Technology consulting is the process of advising businesses on how to best use technology and software to benefit their business. It can refer to the design and development, implementation, or management of new technology.',
        },
    ];

    return (
        <section className={styles.services}>
            <div id="servicesContainer">
                <div className={styles.wrapper}>
                    <SquareBox />
                    <header className={styles.header}>
                        <h1 className={styles.h1}>{t('titleTop')}</h1>
                        <h2 className={styles.h3}>{t('titleMiddle')} </h2>
                        <h3 className={styles.h5}>{t('titleBottom')} </h3>
                    </header>
                    <div className={styles.itemBox}>
                        {items.map((item) => {
                            return <ServiceItemDetail key={item.id} item={item} />;
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
