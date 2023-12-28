import styles from './AutoPlaySlider.module.css';
import ang from '../../../public/auto-play-slider/ang.webp';
import js from '../../../public/auto-play-slider/js.webp';
import dj from '../../../public/auto-play-slider/dj.webp';
import elas from '../../../public/auto-play-slider/elas.webp';
import ex from '../../../public/auto-play-slider/ex.webp';
import nd from '../../../public/auto-play-slider/nd.webp';
import fb from '../../../public/auto-play-slider/fb.webp';
import fg from '../../../public/auto-play-slider/fg.webp';
import gul from '../../../public/auto-play-slider/gul.webp';
import ja from '../../../public/auto-play-slider/ja.webp';
import ku from '../../../public/auto-play-slider/ku.webp';
import md from '../../../public/auto-play-slider/md.webp';
import qr from '../../../public/auto-play-slider/qr.webp';
import net from '../../../public/auto-play-slider/net.webp';
import nx from '../../../public/auto-play-slider/nx.webp';
import rct from '../../../public/auto-play-slider/rct.webp';
import rd from '../../../public/auto-play-slider/rd.webp';
import rdux from '../../../public/auto-play-slider/rdux.webp';
import rq from '../../../public/auto-play-slider/rq.webp';
import sass from '../../../public/auto-play-slider/sass.webp';
import sw from '../../../public/auto-play-slider/sw.webp';
import tai from '../../../public/auto-play-slider/tai.webp';
import ts from '../../../public/auto-play-slider/ts.webp';
import zep from '../../../public/auto-play-slider/zep.webp';
import php from '../../../public/auto-play-slider/php.webp';
import html from '../../../public/auto-play-slider/html.webp';
import css from '../../../public/auto-play-slider/css.webp';
import pg from '../../../public/auto-play-slider/pg.webp';
import mon from '../../../public/auto-play-slider/mon.webp';
import vu from '../../../public/auto-play-slider/vu.webp';
import jn from '../../../public/auto-play-slider/jn.webp';
import ans from '../../../public/auto-play-slider/ans.webp';
import spr from '../../../public/auto-play-slider/spr.webp';
import grd from '../../../public/auto-play-slider/grd.webp';
import sel from '../../../public/auto-play-slider/sel.webp';
import kt from '../../../public/auto-play-slider/kt.webp';
import fa from '../../../public/auto-play-slider/fa.webp';
import pup from '../../../public/auto-play-slider/pup.webp';
import dk from '../../../public/auto-play-slider/dk.webp';
import azu from '../../../public/auto-play-slider/azu.webp';
import ms from '../../../public/auto-play-slider/ms.webp';
import Link from 'next/link';

export default function AutoPlaySlider() {
    return (
        <section className={styles.autoPlaySlider}>
            <div className={styles.wrapper}>
                <div className={styles.wrapperImages}>
                    <div className={styles.imagesLine}>
                        <Link href="https://angular.io/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${ang.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${ang.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://www.javascript.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${js.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${js.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://tanstack.com/query/latest" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${rq.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${rq.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://www.djangoproject.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${dj.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${dj.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://sass-lang.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${sass.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${sass.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://nodejs.org/en" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${nd.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${nd.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://firebase.google.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${fb.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${fb.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://gradle.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${grd.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${grd.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://dotnet.microsoft.com/en-us/apps/aspnet" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${net.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${net.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://nextjs.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${nx.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${nx.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://www.puppet.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${pup.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${pup.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://redux.js.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${rdux.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${rdux.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://www.swift.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${sw.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${sw.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://expressjs.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${ex.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${ex.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://spring.io/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${spr.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${spr.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://tailwindcss.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${tai.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${tai.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://www.selenium.dev/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${sel.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${sel.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://www.typescriptlang.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${ts.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${ts.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://www.djangoproject.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${dj.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${dj.src})` }}></div>
                            </div>
                        </Link>
                    </div>

                    {/* -------------------line2------------------------- */}

                    <div className={styles.imagesLine}>
                        <Link href="https://www.java.com/en/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${ja.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${ja.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://react.dev/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${rct.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${rct.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://www.elastic.co/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${elas.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${elas.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://www.docker.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${dk.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${dk.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://sass-lang.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${sass.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${sass.src})` }}></div>
                            </div>
                        </Link>
                        <Link
                            href="https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics"
                            passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${html.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${html.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://kubernetes.io/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${ku.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${ku.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://www.figma.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${fg.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${fg.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://www.postgresql.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${pg.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${pg.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://mmonit.com/monit/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${mon.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${mon.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://www.mongodb.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${md.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${md.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://angular.io/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${ang.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${ang.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://microservices.io/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${ms.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${ms.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://www.javascript.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${js.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${js.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://www.jenkins.io/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${jn.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${jn.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://vuejs.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${vu.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${vu.src})` }}></div>
                            </div>
                        </Link>
                        <Link
                            href="https://developer.mozilla.org/en-US/docs/Web/CSS"
                            passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${css.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${css.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://www.ansible.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${ans.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${ans.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://www.elastic.co/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${elas.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${elas.src})` }}></div>
                            </div>
                        </Link>
                    </div>

                    {/* -------------------line3------------------------- */}

                    <div className={styles.imagesLine}>
                        <Link href="https://nextjs.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${nx.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${nx.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://redux.js.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${rdux.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${rdux.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://expressjs.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${ex.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${ex.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://www.swift.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${sw.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${sw.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://tailwindcss.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${tai.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${tai.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://zeplin.io/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${zep.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${zep.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://azure.microsoft.com/en-gb/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${azu.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${azu.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://www.java.com/en/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${ja.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${ja.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://gulpjs.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${gul.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${gul.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://fastapi.tiangolo.com/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${fa.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${fa.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://www.php.net/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${php.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${php.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://react.dev/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${rct.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${rct.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://redis.io/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${rd.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${rd.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://kubernetes.io/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${ku.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${ku.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://tanstack.com/query/latest" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${rq.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${rq.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://graphql.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${qr.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${qr.src})` }}></div>
                            </div>
                        </Link>
                        <Link href="https://kotlinlang.org/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${kt.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${kt.src})` }}></div>
                            </div>
                        </Link>

                        <Link href="https://zeplin.io/" passHref={true}>
                            <div
                                className={styles.line}
                                style={{ backgroundImage: `url(${zep.src})` }}>
                                <div
                                    className={styles.img}
                                    style={{ backgroundImage: `url(${zep.src})` }}></div>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
