import Image from 'next/image';
import styles from './DevelopmentProcess.module.css';

export default function DevelopmentProcess2() {
    return (
        <section className={styles.developmentProcess}>
            <div id="developmentProcessContainer">
                <div className={styles.wrapper}>
                    <hgroup className={styles.textwrapper}>
                        <h1 className={styles.title}>روند توسعه نرم‌افزار</h1>
                        <h2 className={styles.header}>فرآیند اجرایی سریع و آسان </h2>
                        <p className={styles.description}>
                            هدف اصلی ما این است که با شناسایی فرصت‌های رشد و توسعه راه‌حل‌ها،
                            سیستم‌ها و ابزارهای دیجیتال سفارشی‌شده، برند شما را به جلو سوق دهیم.
                            کارشناسان ما تجزیه و تحلیل کاملی از نیازهای شما انجام می دهند و امکان
                            سنجی ایده های شما را ارزیابی می کنند و در عین حال انتظارات روشنی را از
                            همان ابتدا ارائه می دهند. این تیم در طراحی راه‌حل‌های منحصربه‌فردی که
                            برند شما را از رقبا متمایز می‌کند و تأثیری ماندگار بر مخاطبان هدف شما
                            می‌گذارد، تخصص دارد. ما اهمیت پیشروی در یک چشم‌انداز دیجیتالی که به سرعت
                            در حال تغییر است را درک می‌کنیم و به طور مداوم راه‌حل‌های خود را برای
                            اطمینان از اثربخشی آن‌ها نظارت و تطبیق خواهیم داد.
                        </p>
                    </hgroup>

                    <section className={styles.stepsWrapper}>
                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/choice.svg"
                                    alt="choice icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>انتخاب طرح</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/tech-talking.svg"
                                    alt="talking icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>مشاوره فنی</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/contract.svg"
                                    alt="contract icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>قرارداد</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/research.svg"
                                    alt="research icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>جمع آوری داده</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/design.svg"
                                    alt="design icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>طراحی گرافیکی</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/programing.svg"
                                    alt="programing icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>توسعه نرم‌افزار</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/testing.svg"
                                    alt="QA icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>تضمین کیفیت</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/launch.svg"
                                    alt="launch icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>انتشار</p>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    loading="lazy"
                                    className={styles.icon}
                                    src="/development-process/support.svg"
                                    alt="support icon"
                                    width={60}
                                    height={60}
                                />
                                <p className={styles.title}>پشتیبانی</p>
                            </div>
                        </article>
                    </section>
                </div>
            </div>
        </section>
    );
}
