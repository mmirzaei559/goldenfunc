import Image from 'next/image';
import styles from './ServiceCard.module.css';
interface IServiceCardProp {
    item: {
        id: number;
        title: string;
        iconAddress: string;
        color: string;
        description: string;
        famousName1: string;
        famousLink1: string;
        famousName2: string;
        famousLink2: string;
    };
}

export default function ServiceCard({ item }: IServiceCardProp) {
    return (
        <section className={styles.wrapper}>
            <div className={styles.serviceCard} style={{ background: item.color }}>
                <div className={styles.image}>
                    <div className={styles.imgBox}>
                        <h2 className={styles.title}>{item.title}</h2>
                        <Image
                            loading="lazy"
                            className={styles.img}
                            src={item.iconAddress}
                            alt={item.title}
                            width={200}
                            height={200}
                        />
                    </div>
                </div>
                <div className={styles.details}>
                    <div className={styles.center}>
                        <p>{item.description}</p>
                        <h1>
                            Someone Famous:<br></br>
                        </h1>
                        <ul>
                            <li>
                                <a href={item.famousLink1}>{item.famousName1}</a>
                            </li>
                            <li>
                                <a href={item.famousLink2}>{item.famousName2}</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
