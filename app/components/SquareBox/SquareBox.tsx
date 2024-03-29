import styles from './SquareBox.module.css';
interface IServiceItemProp {
    item: {
        id: number;
        title: string;
        iconAddress: string;
    };
}

export default function SquareBox() {
    return (
        <section className={styles.squareBox}>
            <div className={styles.wrapper}>
                <div className={styles.box}>
                    <div className={styles.box__layer}>
                        <div className={styles.cube}>
                            <div className={`${styles.cube__side} ${styles.cube__top}`}>
                                <h1>Ecommerce</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__front}`}>
                                <h1>Business</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__right}`}>
                                <h1>SEO</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__back}`}>
                                <h1>Personal</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__left}`}>
                                <h1>News</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__bottom}`}>
                                <h1 className={styles.h1}>Portal</h1>
                            </div>
                        </div>
                        <div className={styles.cube}>
                            <div className={`${styles.cube__side} ${styles.cube__top}`}>
                                <h1>ERP</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__front}`}>
                                <h1>Educational</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__right}`}>
                                <h1>Queue</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__back}`}>
                                <h1>Entertainment</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__left}`}>
                                <h1>Finance</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__bottom}`}>
                                <h1 className={styles.h1}>online Gallery</h1>
                            </div>
                        </div>
                        <div className={styles.cube}>
                            <div className={`${styles.cube__side} ${styles.cube__top}`}>
                                <h1>Crowdfunding</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__front}`}>
                                <h1>Educational</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__right}`}>
                                <h1>JavaScript</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__back}`}>
                                <h1>Game</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__left}`}>
                                <h1>Entertainment</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__bottom}`}>
                                <h1 className={styles.h1}>Nonprofit</h1>
                            </div>
                        </div>
                        <div className={styles.cube}>
                            <div className={`${styles.cube__side} ${styles.cube__top}`}>
                                <h1>Brochure</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__front}`}>
                                <h1>Game</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__right}`}>
                                <h1>Membership</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__back}`}>
                                <h1>Entertainment</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__left}`}>
                                <h1>Nonprofit</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__bottom}`}>
                                <h1 className={styles.h1}>online Gallery</h1>
                            </div>
                        </div>
                    </div>
                    <div className={styles.box__layer}>
                        <div className={styles.cube}>
                            <div className={`${styles.cube__side} ${styles.cube__top}`}>
                                <h1>Accounting</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__front}`}>
                                <h1>Educational</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__right}`}>
                                <h1>JavaScript</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__back}`}>
                                <h1>Membership</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__left}`}>
                                <h1>ERP</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__bottom}`}>
                                <h1 className={styles.h1}>Nonprofit</h1>
                            </div>
                        </div>
                        <div className={styles.cube}>
                            <div className={`${styles.cube__side} ${styles.cube__top}`}>
                                <h1>Ecommerce</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__front}`}>
                                <h1>Business</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__right}`}>
                                <h1>SEO</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__back}`}>
                                <h1>Personal</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__left}`}>
                                <h1>News</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__bottom}`}>
                                <h1 className={styles.h1}>Portal</h1>
                            </div>
                        </div>
                        <div className={styles.cube}>
                            <div className={`${styles.cube__side} ${styles.cube__top}`}>
                                <h1>Rservation</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__front}`}>
                                <h1>Educational</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__right}`}>
                                <h1>Membership</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__back}`}>
                                <h1>Entertainment</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__left}`}>
                                <h1>Nonprofit</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__bottom}`}>
                                <h1 className={styles.h1}>Ecommerce</h1>
                            </div>
                        </div>
                        <div className={styles.cube}>
                            <div className={`${styles.cube__side} ${styles.cube__top}`}>
                                <h1>Brochure</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__front}`}>
                                <h1>Educational</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__right}`}>
                                <h1>Membership</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__back}`}>
                                <h1>Entertainment</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__left}`}>
                                <h1>Finance</h1>
                            </div>
                            <div className={`${styles.cube__side} ${styles.cube__bottom}`}>
                                <h1 className={styles.h1}>online Meeting</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
