import { Pathnames } from 'next-intl/navigation';

export const locales = ['en', 'fa', 'ar'] as const;

export const pathnames = {
    '/': '/',
    '/services': {
        en: '/services',
        fa: '/services',
        ar: '/services',
    },
    '/cheap-website-design-services': {
        en: '/cheap-website-design-services',
        fa: '/cheap-website-design-services',
        ar: '/cheap-website-design-services',
    },
    '/contact-us': {
        en: '/contact-us',
        fa: '/contact-us',
        ar: '/contact-us',
    },
} satisfies Pathnames<typeof locales>;

// Use the default: `always`
export const localePrefix = undefined;

export type AppPathnames = keyof typeof pathnames;
