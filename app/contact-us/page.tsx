'use client';

import React, { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import styles from './contactUs.module.css';

export default function ContactUs() {
    const searchParams = useSearchParams()!;
    const planSelected = searchParams.get('packageSelected');
    const [captchas, setcaptchas] = useState([
        {
            value: 907430,
            pic: 'awq1pd',
        },
        {
            value: 365248,
            pic: 'bkseof',
        },
        {
            value: 126388,
            pic: 'pskdnxj',
        },
        {
            value: 920653,
            pic: 'bchoed',
        },
        {
            value: 761148,
            pic: 'eirdhf',
        },
        {
            value: 348200,
            pic: 'egkoip',
        },
        {
            value: 445731,
            pic: 'jsocmf',
        },
        {
            value: 365023,
            pic: 'dlcnfk',
        },
        {
            value: 152896,
            pic: 'kkdccbh',
        },
        {
            value: 756095,
            pic: 'djcnfk',
        },
        {
            value: 856980,
            pic: 'erfhjk',
        },
        {
            value: 174622,
            pic: 'zerdfc',
        },
        {
            value: 632061,
            pic: 'xciwpl',
        },
        {
            value: 351593,
            pic: 'dclapx',
        },
        {
            value: 802011,
            pic: 'nckdwq',
        },
        {
            value: 253093,
            pic: 'cowsxp',
        },
        {
            value: 775481,
            pic: 'dsciko',
        },
        {
            value: 751083,
            pic: 'szqykm',
        },
        {
            value: 254069,
            pic: 'aztgqw',
        },
        {
            value: 563786,
            pic: 'hjklqa',
        },
        {
            value: 949911,
            pic: 'erhgvq',
        },
        {
            value: 201238,
            pic: 'ryqazx',
        },
        {
            value: 732369,
            pic: 'fkjiot',
        },
        {
            value: 876705,
            pic: 'wsuykl',
        },
        {
            value: 305763,
            pic: 'xtyuop',
        },
        {
            value: 513649,
            pic: 'rewsdj',
        },
        {
            value: 279868,
            pic: 'dcqoik',
        },
        {
            value: 284168,
            pic: 'ertghj',
        },
        {
            value: 294488,
            pic: 'faqhbn',
        },
        {
            value: 303099,
            pic: 'rtgfsx',
        },
    ]);
    const [captchasCount, setCaptchasCount] = useState([
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30,
    ]);

    const [randomCaptcha, setRandomCaptcha] = useState<any>();
    const [nameInput, setNameInput] = useState('');
    const [emailInput, setEmailInput] = useState('');
    const [phoneInput, setPhoneInput] = useState('');
    const [messageInput, setMessageInput] = useState('');
    const [langs, setLangs] = useState('');
    const [captchaCode, setCaptchaCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [messageSentSuccess, setMessageSentSuccess] = useState(false);
    const [messageSentFaild, setMessageSentFaild] = useState(false);
    const [apiError, setapiError] = useState([]);
    const emailRegex = /^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/i;
    const enPhoneRegex = /^[0-9\b]+$/;
    const faPhoneRegex = /^[\u06F0-\u06F90-9]+$/;

    const handleFormSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (
            nameInput &&
            emailInput &&
            phoneInput &&
            messageInput &&
            captchaCode == randomCaptcha?.value
        ) {
            setLoading(true);
            const res = await fetch('api/contact', {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json;charset=UTF-8',
                },
                body: JSON.stringify({
                    name: checkXSS(nameInput),
                    email: checkXSS(emailInput),
                    phone: checkXSS(phoneInput),
                    message: checkXSS(messageInput),
                    languages: langs,
                    timeZone: new Date().toTimeString(),
                    planSelected,
                }),
            });

            const { msg, success } = await res.json();
            setapiError(msg);

            if (success) {
                setLoading(false);
                setMessageSentSuccess(true);
                setNameInput('');
                setEmailInput('');
                setPhoneInput('');
                setMessageInput('');
                shuffle(captchasCount);
            } else {
                setLoading(false);
                setMessageSentFaild(true);
                console.log(apiError[0]);
            }
        } else {
            alert('فرم به درستی تکمیل نشده است');
        }
    };

    function checkXSS(v: any) {
        return v
            .replace(/www/g, 'MMM')
            .replace(/location/g, 'NOCATION')
            .replace(/replace/g, 'FIPLACE')
            .replace(/href /g, 'KREF')
            .replace(/http/g, 'kvvp')
            .replace(/HTTP/g, 'KVVP')
            .replace(/HTTPS/g, 'KVVPS')
            .replace(/https/g, 'kvvps')
            .replace(/script/g, 'sexcript')
            .replace(/post/g, 'poCRUD')
            .replace(/POST/g, 'POCRUD')
            .replace(/put/g, 'puCRUD')
            .replace(/PUT/g, 'PUCRUD')
            .replace(/PATCH /g, 'PACRUD')
            .replace(/patch /g, 'paCRUD')
            .replace(/get/g, 'gCRUD')
            .replace(/GET/g, 'GCRUD')
            .replace(/delete/g, 'dCRUD')
            .replace(/DELETE/g, 'DCRUD')
            .replace(/INSERT/g, 'ICRUD')
            .replace(/insert/g, 'iDCRUD')
            .replace(/SELECT/g, 'SCRUD')
            .replace(/select/g, 'sCRUD')
            .replace(/</g, 'BAZ')
            .replace(/>/g, 'BASTEH')
            .replace(/\u003c/g, '-u003c-')
            .replace(/&lt/g, 'LT')
            .replace(/:/g, '2POINT')
            .replace(/\\/g, 'KAJKAJ');
    }

    function shuffle(numbers: number[]) {
        for (
            let j, x, i = numbers.length;
            i;
            j = Math.floor(Math.random() * i),
                x = numbers[--i],
                numbers[i] = numbers[j],
                numbers[j] = x
        );
        setRandomCaptcha(captchas && captchas[numbers && numbers[0]]);
    }

    // const callAPI = async () => {
    //     try {
    //         const res = await fetch(`https://api.ipify.org/?format=json`, {
    //             method: 'GET',
    //             headers: {
    //                 'Content-type': 'application/json;charset=UTF-8',
    //             },
    //         });
    //         const data = await res.json();
    //         console.log(data);
    //     } catch (err) {
    //         console.log(err);
    //     }
    // };

    useEffect(() => {
        setLangs(window.navigator.languages.toString());
        shuffle(captchasCount);
    }, []);
    return (
        <section className={styles.contactUs}>
            <div id="contactUsContainer">
                <section className={styles.contactUsWrapper}>
                    <header className={styles.header}>
                        <h1 className={styles.h1}>
                            ارتباط با شما افتخار ماست و خوشحالیم که ما را انتخاب نموده‌اید
                        </h1>
                        <h2 className={styles.h3}>
                            لطفا فرم زیر را تکمیل فرمایید و منتظر تماس ما باشید
                        </h2>
                    </header>
                    {(planSelected === 'basic' ||
                        planSelected === 'small-business' ||
                        planSelected === 'midsize-business' ||
                        planSelected === 'large-business') && (
                        <article className={styles.article}>
                            <div className={styles.articleWrapper}>
                                <div className={styles.plan}>
                                    {planSelected === 'basic'
                                        ? 'طرح پایه'
                                        : planSelected === 'small-business'
                                        ? 'طرح تجاری کوچک'
                                        : planSelected === 'midsize-business'
                                        ? 'طرح تجاری متوسط'
                                        : planSelected === 'large-business'
                                        ? 'طرح تجاری بزرگ'
                                        : ''}
                                </div>
                                <div className={styles.title}> :طرح انتخاب شده </div>

                                <Image
                                    loading="lazy"
                                    src="/contact-us/plan.svg"
                                    alt="plan image"
                                    width={50}
                                    height={50}
                                />
                            </div>
                        </article>
                    )}

                    <form
                        className={`${loading && styles.formBlur} ${styles.form}`}
                        onSubmit={handleFormSubmit}>
                        <div className={styles.formWrapper}>
                            <div className={styles.formItem}>
                                <input
                                    value={nameInput}
                                    onChange={(e) => setNameInput(e.target.value)}
                                    className={styles.input}
                                    type="text"
                                    id="name"
                                    minLength={3}
                                    maxLength={100}
                                    required
                                />
                                <label className={styles.label} htmlFor="name">
                                    <span
                                        className={`${styles.contentName} ${
                                            nameInput.length > 0 ? styles.notEmpty : ''
                                        }`}>
                                        نام
                                    </span>
                                </label>
                            </div>
                            <div className={styles.formItem}>
                                <input
                                    value={emailInput}
                                    required
                                    onChange={(e) => setEmailInput(e.target.value)}
                                    className={styles.input}
                                    type="email"
                                    id="email"
                                    maxLength={100}
                                />
                                <label className={styles.label} htmlFor="email">
                                    <span
                                        className={`${styles.contentName} ${
                                            emailInput.length > 0 ? styles.notEmpty : ''
                                        }`}>
                                        ایمیل
                                    </span>
                                </label>
                            </div>
                            <div className={styles.formItem}>
                                <input
                                    value={phoneInput}
                                    onChange={(e) => setPhoneInput(e.target.value)}
                                    minLength={8}
                                    maxLength={20}
                                    className={styles.input}
                                    type="tel"
                                    id="phone"
                                    required
                                />
                                <label className={styles.label} htmlFor="phone">
                                    <span
                                        className={`${styles.contentName} ${
                                            phoneInput.length > 0 ? styles.notEmpty : ''
                                        }`}>
                                        شماره تماس
                                    </span>
                                </label>
                            </div>
                            <div className={styles.formItem}>
                                <input
                                    value={messageInput}
                                    onChange={(e) => setMessageInput(e.target.value)}
                                    className={styles.input}
                                    type="text"
                                    id="description"
                                    required
                                    minLength={3}
                                    maxLength={200}
                                />
                                <label className={styles.label} htmlFor="description">
                                    <span
                                        className={`${styles.contentName} ${
                                            messageInput.length > 0 ? styles.notEmpty : ''
                                        }`}>
                                        پیام
                                    </span>
                                </label>
                            </div>

                            <div className={styles.validationWrapper}>
                                <ul className={styles.validationList}>
                                    <li
                                        className={`
                                          ${
                                              nameInput.length >= 3
                                                  ? styles.validValue
                                                  : styles.invalidValue
                                          }
                                        `}>
                                        نام باید حداقل ۳ حرفی باشد
                                    </li>
                                    <li
                                        className={`
                                          ${
                                              emailRegex.test(emailInput)
                                                  ? styles.validValue
                                                  : styles.invalidValue
                                          }
                                        `}>
                                        فرمت ایمیل صحیح باشد
                                    </li>
                                    <li
                                        className={`
                                          ${
                                              phoneInput.length >= 8 &&
                                              (faPhoneRegex.test(phoneInput) ||
                                                  enPhoneRegex.test(phoneInput))
                                                  ? styles.validValue
                                                  : styles.invalidValue
                                          }
                                        `}>
                                        شماره تماس باید حداقل ۸ شماره باشد
                                    </li>
                                    <li
                                        className={`
                                          ${
                                              messageInput.length >= 3
                                                  ? styles.validValue
                                                  : styles.invalidValue
                                          }
                                        `}>
                                        پیغام باید حداقل ۳ حرفی باشد
                                    </li>
                                    <li
                                        className={`
                                          ${
                                              captchaCode && captchaCode == randomCaptcha?.value
                                                  ? styles.validValue
                                                  : styles.invalidValue
                                          }
                                        `}>
                                        اعداد قسمت <span className={styles.validPart}>سبز</span>
                                        تصویر را به انگلیسی وارد کپچا نمایید
                                    </li>
                                </ul>
                            </div>

                            <div className={styles.captchaBox}>
                                <div className={styles.wrapper}>
                                    <div className={styles.top}>
                                        <div className={styles.item}>
                                            {randomCaptcha && (
                                                <Image
                                                    loading="lazy"
                                                    className={styles.img}
                                                    src={`/captcha/${randomCaptcha?.pic}.JPG`}
                                                    alt="captcha code"
                                                    width={100}
                                                    height={100}
                                                />
                                            )}
                                        </div>
                                        <div className={styles.refreshBox}>
                                            <button
                                                aria-label="refresh"
                                                aria-labelledby="captcha"
                                                disabled={loading ? true : false}>
                                                <Image
                                                    loading="lazy"
                                                    onClick={() => shuffle(captchasCount)}
                                                    className={styles.refresh}
                                                    src={`/captcha/refresh.svg`}
                                                    alt="refresh captcha icon"
                                                    width={100}
                                                    height={100}
                                                />
                                            </button>
                                        </div>
                                    </div>
                                    <div className={styles.bottom}>
                                        <input
                                            onChange={(e) => setCaptchaCode(e.target.value)}
                                            className={styles.captchaInput}
                                            type="text"
                                            id="captcha"
                                            maxLength={6}
                                            placeholder="CAPTCHA"
                                            required
                                        />
                                    </div>
                                </div>
                                <div
                                    className={`${
                                        messageSentSuccess
                                            ? styles.successEndMessage
                                            : messageSentFaild
                                            ? styles.faildEndMessage
                                            : styles.hideEndMessage
                                    }`}>
                                    {messageSentSuccess
                                        ? 'پیام شما ارسال گردید'
                                        : 'خطایی در ارسال پیام رخ داده کمی بعد دوباره تلاش فرمایید'}
                                </div>
                                <div className={styles.buttonBox}>
                                    <button
                                        aria-label="submit"
                                        aria-labelledby="form submit"
                                        disabled={loading ? true : false}
                                        type="submit"
                                        className={styles.submitButton}>
                                        <div>ارسال</div>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                    {loading && (
                        <div className={styles.loadingBox}>
                            <Image
                                onClick={() => shuffle(captchasCount)}
                                className={styles.loading}
                                src={`/contact-us/loading.gif`}
                                alt="loading icon"
                                width={100}
                                height={100}
                            />
                        </div>
                    )}
                </section>
            </div>
        </section>
    );
}
