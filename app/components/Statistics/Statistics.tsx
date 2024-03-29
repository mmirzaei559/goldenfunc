import styles from './Statistics.module.css';

export default function Statistics() {
    return (
        <section className={styles.statistics}>
            <div id="statisticsContainer">
                <article className={styles.wrapper}>
                    <div className={styles.superEminenceWidget}>
                        <h3>18</h3>
                        <p>HAPPY CLIENTS</p>
                    </div>
                    <div className={styles.superEminenceWidget}>
                        <h3>13</h3>
                        <p>EMPLOYEES</p>
                    </div>
                    <div className={styles.superEminenceWidget}>
                        <h3>50+</h3>
                        <p>CONSULTING</p>
                    </div>
                    <div className={styles.superEminenceWidget}>
                        <h3>4</h3>
                        <p>COUNTRIES</p>
                    </div>
                </article>
            </div>
        </section>
    );
}
