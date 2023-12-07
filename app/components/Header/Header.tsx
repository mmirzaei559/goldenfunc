import Image from 'next/image';
import styles from './Header.module.css';
import HeaderTitle from '../HeaderTitle/HeaderTitle';
import BackgroundSlideshow from '../BackgroundSlideshow/BackgroundSlideshow';

export default function Header() {
    return (
        <div className={styles.header}>
            <div id="headerContainer">
                <header className={styles.wrapper}>
                    <HeaderTitle />
                    <BackgroundSlideshow />
                </header>
            </div>
        </div>
    );
}
