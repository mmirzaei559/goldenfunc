import Image from 'next/image';
import styles from './DevelopmentProcess.module.css';

export default function DevelopmentProcess2() {
    return (
        <section className={styles.developmentProcess}>
            <div id="developmentProcessContainer">
                <div className={styles.wrapper}>
                    <hgroup className={styles.textwrapper}>
                        <h3 className={styles.title}>روند توسعه نرم‌افزار</h3>
                        <h1 className={styles.header}>فرآیند اجرایی سریع و آسان </h1>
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
                                    className={styles.icon}
                                    src="/development-process/choice.svg"
                                    alt="choice icon"
                                    width={60}
                                    height={60}
                                />
                                <h3 className={styles.title}>انتخاب طرح</h3>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    className={styles.icon}
                                    src="/development-process/tech-talking.svg"
                                    alt="talking icon"
                                    width={60}
                                    height={60}
                                />
                                <h3 className={styles.title}>مشاوره فنی</h3>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    className={styles.icon}
                                    src="/development-process/contract.svg"
                                    alt="contract icon"
                                    width={60}
                                    height={60}
                                />
                                <h3 className={styles.title}>قرارداد</h3>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    className={styles.icon}
                                    src="/development-process/research.svg"
                                    alt="research icon"
                                    width={60}
                                    height={60}
                                />
                                <h3 className={styles.title}>جمع آوری داده</h3>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    className={styles.icon}
                                    src="/development-process/design.svg"
                                    alt="design icon"
                                    width={60}
                                    height={60}
                                />
                                <h3 className={styles.title}>طراحی گرافیکی</h3>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    className={styles.icon}
                                    src="/development-process/programing.svg"
                                    alt="programing icon"
                                    width={60}
                                    height={60}
                                />
                                <h3 className={styles.title}>توسعه نرم‌افزار</h3>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    className={styles.icon}
                                    src="/development-process/testing.svg"
                                    alt="QA icon"
                                    width={60}
                                    height={60}
                                />
                                <h3 className={styles.title}>تضمین کیفیت</h3>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    className={styles.icon}
                                    src="/development-process/launch.svg"
                                    alt="launch icon"
                                    width={60}
                                    height={60}
                                />
                                <h3 className={styles.title}>انتشار</h3>
                            </div>
                        </article>

                        <article className={styles.steps}>
                            <div className={styles.firstBox}>
                                <Image
                                    className={styles.icon}
                                    src="/development-process/support.svg"
                                    alt="support icon"
                                    width={60}
                                    height={60}
                                />
                                <h3 className={styles.title}>پشتیبانی</h3>
                            </div>
                        </article>
                    </section>
                </div>
            </div>
        </section>
    );
}
