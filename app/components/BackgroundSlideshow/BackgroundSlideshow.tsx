import styles from './BackgroundSlideshow.module.css';

export default function BackgroundSlideshow() {
    return (
        <div className={styles.backgroundSlideshow}>
            <ul className={styles.slideshow}>
                <li className={styles.li}>
                    <span
                        role="img"
                        aria-label="photo by Visky on pngtree.com"
                        className={styles.span}></span>
                </li>
            </ul>
        </div>
    );
}
