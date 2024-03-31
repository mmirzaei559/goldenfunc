import styles from './AestheticsSlider.module.css';
import Image from 'next/image';

export default function AestheticsSlider() {
    return (
        <section className={styles.aestheticsSlider}>
            <div className={styles.wrapper}>
                <div className={styles.lines}>
                    <div className={styles.imagesLine}>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/shapes.svg"
                                alt="shapes icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Shapes</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/line.svg"
                                alt="line icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Line</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/unity.svg"
                                alt="unity icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Unity</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/variety.svg"
                                alt="variety icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Variety</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/movement.svg"
                                alt="movement icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Movement</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/flexibility.svg"
                                alt="flexibility icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Flexibility</small>
                        </div>
                    </div>
                    <div className={styles.imagesLine}>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/pattern.svg"
                                alt="pattern icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Pattern</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/rhythm.svg"
                                alt="rhythm icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Rhythm</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/proportion.svg"
                                alt="proportion icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Proportion</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/emphasis.svg"
                                alt="emphasis icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Emphasis</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/spacing.svg"
                                alt="spacing icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Spacing</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/color.svg"
                                alt="color icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Color</small>
                        </div>
                    </div>
                    <div className={styles.imagesLine}>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/balance.svg"
                                alt="balance icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Balance</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/proximity.svg"
                                alt="proximity icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Proximity</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/repetition.svg"
                                alt="repetition icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Repetition</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/contrast.svg"
                                alt="contrast icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Contrast</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/visual_hierarchy.svg"
                                alt="visual hierarchy icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Visual Hierarchy</small>
                        </div>
                        <div className={styles.box}>
                            <Image
                                loading="lazy"
                                className={styles.icon}
                                src="/aestheticsSlider/alignment.svg"
                                alt="alignment icon"
                                width={100}
                                height={50}
                            />
                            <small className={styles.sml}>Alignment</small>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
