import Image from 'next/image';
import styles from './ServiceItem.module.css';
interface IServiceItemProp {
    item: {
        id: number;
        title: string;
        iconAddress: string;
    };
}

export default function ServiceItem({ item }: IServiceItemProp) {
    return (
        <figure className={styles.ServiceItem}>
            <Image
                loading="lazy"
                className={styles.img}
                src={item.iconAddress}
                alt={item.title}
                width={200}
                height={200}
            />
            <figcaption className={styles.title}>{item.title}</figcaption>
        </figure>
    );
}
