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
        <article className={styles.ServiceItemDetail}>
            <div className={styles.detailsBox}>
                <details className={styles.detail}>
                    <summary className={styles.summary}>{item.title}</summary>
                    {item.description}
                </details>
            </div>
            <figure className={styles.figure}>
                <Image
                    className={styles.img}
                    src={item.iconAddress}
                    alt="serviceIcon"
                    width={200}
                    height={200}
                />
            </figure>
        </article>
    );
}
