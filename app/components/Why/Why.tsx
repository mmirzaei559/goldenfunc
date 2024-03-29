import Image from 'next/image';
import styles from './Why.module.css';

export default function Why() {
    return (
        <section className={styles.why}>
            <div id="whyContainer">
                <article className={styles.wrapper}>
                    <hgroup className={styles.textwrapper}>
                        <h1 className={styles.title}>
                            چرا مشتریان ما بیش از یکبار ما را انتخاب می کنند؟
                        </h1>
                        <h2 className={styles.header}>
                            بخاطر چهار اصل مهم که GoldenFunc بر آنها استوار است
                        </h2>
                        <div className={styles.principles}>
                            <h1>
                                <span className={styles.point}>کیفیت</span> همان تبلیغ است
                            </h1>
                            <h1>
                                <span className={styles.point}>زمان‌بندی</span> همان نظم است
                            </h1>
                            <h1>
                                <span className={styles.point}>رضایت‌مشتری</span> همان ثروت است
                            </h1>
                            <h1>
                                <span className={styles.point}>مسئولیت‌پذیری</span> همان اعتبار است
                            </h1>
                        </div>
                    </hgroup>
                    <div className={styles.imgsWrapper}>
                        <Image
                            loading="lazy"
                            className={styles.img}
                            src="/why/quality.svg"
                            alt="quality image"
                            width={300}
                            height={300}
                        />
                        <Image
                            loading="lazy"
                            className={styles.img}
                            src="/why/schedule.svg"
                            alt="schedule image"
                            width={300}
                            height={300}
                        />
                        <Image
                            loading="lazy"
                            className={styles.img}
                            src="/why/customer.svg"
                            alt="customer image"
                            width={300}
                            height={300}
                        />

                        <Image
                            loading="lazy"
                            className={styles.img}
                            src="/why/responsibility.svg"
                            alt="responsibility image"
                            width={300}
                            height={300}
                        />
                    </div>
                </article>
            </div>
        </section>
    );
}
