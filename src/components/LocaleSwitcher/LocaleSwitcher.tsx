'use client';

import { useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { ChangeEvent, useTransition } from 'react';
import Image from 'next/image';
import styles from './LocaleSwitcher.module.css';

export default function LocalSwitcher() {
    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const localActive = useLocale();

    const onSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const nextLocale = e.target.value;
        startTransition(() => {
            router.replace(`/${nextLocale}`);
        });
    };
    return (
        <section className={styles.localSwitcher}>
            <select
                defaultValue={localActive}
                className={styles.selectBox}
                onChange={onSelectChange}
                disabled={isPending}>
                <option value="en">English</option>
                <option value="ar">العربية</option>
                <option value="fa">پارسی</option>
            </select>
            <Image
                loading="lazy"
                className={styles.img}
                src="/navbar/language.svg"
                alt="languages"
                width={60}
                height={60}
            />
        </section>
    );
}
