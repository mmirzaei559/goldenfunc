import styles from './TopParallax.module.css';

export default function TopParallax() {
    return (
        <section
            role="img"
            aria-label="photo by Trevor Bobyk on unsplash.com"
            className={styles.topParallax}>
            <div className={styles.wrapper}>
                <article className={styles.article}>
                    <hgroup className={styles.hgroup}>
                        <h3 className={styles.header}>جایی که چشم انداز شما محقق می شود</h3>
                        <bdi className={styles.boxContent}>
                            <div className={styles.logo}></div>
                            GoldenFunc یک تیم‌ با‌تجربه در توسعه نرم افزار و طراحی وب است. ما بهترین
                            راه حل های فناوری اطلاعات را برای مشاغل و شرکتها ارائه می دهیم. ما به
                            کسب‌وکارها کمک میکنیم تا وب‌سایت‌ها و برنامه‌های عالی را برای نیازهای
                            داخلی و مشتریان خود برنامه‌ریزی، توسعه و مدیریت کنند. ما به عنوان یک تیم
                            حرفه‌ای توسعه نرم افزار، روی طیف گسترده ای از فناوری از منبع باز تا راه
                            حل های اختصاصی و سفارشی کار می کنیم. با سال‌ها تجربه، فرآیند، سیستم و
                            فناوری‌هایی را که ما را قادر می‌سازد تا راه‌حل‌های وب و موبایلی با کیفیت
                            بالا ایجاد کنیم را به کمال رسانده‌ایم. با بیش از یک دهه فعالیت در صنعت
                            خلاق و فناوری اطلاعات، تمرکز ما بر درک نیازهای خاص مشتریانمان است. ادغام
                            این درک با تخصص فنی ما و ایجاد راه حلی که نزدیک به چشم انداز آنها باشد
                            بهترین کاری است که ما انجام می دهیم.
                        </bdi>
                    </hgroup>
                </article>
            </div>
        </section>
    );
}
