import createMiddleware from 'next-intl/middleware';
import { pathnames, locales, localePrefix } from './config';

export default createMiddleware({
    defaultLocale: 'en',
    locales,
    pathnames,
    localePrefix,
});

export const config = {
    matcher: [
        // Enable a redirect to a matching locale at the root
        '/',

        // Set a cookie to remember the previous locale for
        // all requests that have a locale prefix
        '/(en|fa|ar)/:path*',

        // Enable redirects that add missing locales
        // (e.g. `/pathnames` -> `/en/pathnames`)
        '/((?!_next|_vercel|.*\\..*).*)',
    ],
};

// import createMiddleware from 'next-intl/middleware';

// export default createMiddleware({
//     // A list of all locales that are supported
//     locales: ['en', 'fa', 'ar'],

//     // Used when no locale matches
//     defaultLocale: 'en',
// });

// export const config = {
//     // Match only internationalized pathnames
//     matcher: [
//         '/',
//         '/en',
//         '/fa',
//         '/ar',
//         '/(fa|en|ar)/:path*',
//         '/services',
//         '/cheap-website-design-services',
//         '/contact-us',
//     ],
// };
