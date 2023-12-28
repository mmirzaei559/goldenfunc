import Image from 'next/image';
import styles from './ServiceItemDetail.module.css';
interface IServiceItemProp {
    item: {
        id: number;
        title: string;
        iconAddress: string;
        description: string;
    };
}

export default function ServiceItemDetail({ item }: IServiceItemProp) {
    return (
        <article className={styles.serviceItemDetail}>
            <div className={styles.detailsBox}>
                <details className={styles.detail}>
                    <summary className={styles.summary}>{item.title}</summary>
                    {item.description}
                </details>
            </div>
            <figure className={styles.figure}>
                <Image
                    loading="lazy"
                    className={styles.img}
                    src={item.iconAddress}
                    alt={item.title}
                    width={200}
                    height={200}
                />
            </figure>
        </article>
    );
}
