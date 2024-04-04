import { Pathnames } from 'next-intl/navigation';

export const locales = ['en', 'ar', 'fa'] as const;

export const pathnames = {
    '/': '/',
    '/pathnames': {
        en: '/',
        ar: '/ar',
        fa: '/fa',
    },
    '/cheap-website-design-services': {
        en: '/cheap-website-design-services',
        ar: '/cheap-website-design-services',
        fa: '/cheap-website-design-services',
    },
    '/contact-us': {
        en: '/contact-us',
        ar: '/contact-us',
        fa: '/contact-us',
    },
    '/services': {
        en: '/services',
        ar: '/services',
        fa: '/services',
    },
} satisfies Pathnames<typeof locales>;

// Use the default: `always`
export const localePrefix = 'as-needed';

export type AppPathnames = keyof typeof pathnames;
