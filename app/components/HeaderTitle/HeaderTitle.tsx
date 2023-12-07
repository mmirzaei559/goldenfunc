import Link from 'next/link';
import Image from 'next/image';
import styles from './HeaderTitle.module.css';

export default function HeaderTitle() {
    return (
        <section className={styles.title}>
            <bdi>
                <hgroup className={styles.titleWrapp}>
                    <h1 className={styles.box}>&nbsp;طراحی و توسعه&nbsp;</h1>
                    <h1 className={styles.box}>حرفه‌ای وب سایت</h1>
                    <h1 className={styles.box}> شما تخصص تیم ما</h1>
                    <h1 className={styles.box}> </h1>
                    <h1 className={styles.box}>&nbsp;است،&nbsp;</h1>
                    <h1 className={styles.box}>
                        تیمی
                        <span className={styles.quote}>"</span>
                        خلاق و باتجربه
                        <span className={styles.quote}>"</span>
                    </h1>
                    <h1 className={styles.box}>&nbsp;در طراحی&nbsp;</h1>
                    <h1 className={styles.box}>&nbsp;وب اپلیکیشن های&nbsp;</h1>
                    <h1 className={styles.box}>مدیریتی، حسابداری،</h1>
                    <h1 className={styles.box}> </h1>
                    <h1 className={styles.box}>&nbsp;خرید بلیط آنلاین،&nbsp;</h1>
                    <h1 className={styles.box}> فروشگاهی، </h1>
                    <h1 className={styles.box}>&nbsp;خدمات آنلاین،&nbsp;</h1>
                    <h1 className={styles.box}>وبلاگ</h1>
                    <h1 className={styles.box}>&nbsp;و&nbsp;هرآنچه&nbsp;</h1>
                    <h1 className={styles.box}>&nbsp;در دنیای توسعه نرم‌افزارهای تحت وب &nbsp;</h1>

                    <h1 className={styles.box}> </h1>
                    <h1 className={styles.box}>امکان پذیر است</h1>
                </hgroup>
            </bdi>
        </section>
    );
}
