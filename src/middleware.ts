import createMiddleware from 'next-intl/middleware';
import { type NextRequest, type NextResponse } from 'next/server';

const nextIntlMiddleware = createMiddleware({
    locales: ['en', 'fa', 'ar'],
    defaultLocale: 'en',
    localePrefix: 'never',
});

export default function (req: NextRequest): NextResponse {
    return nextIntlMiddleware(req);
}

export const config = {
    // match only internationalized pathnames
    matcher: [
        // Match all pathnames except for
        // - … if they start with `/api`, `/_next` or `/_vercel`
        // - … the ones containing a dot (e.g. `favicon.ico`)
        '/((?!api|_next|_vercel|.*\\..*).*)',
        '/',
        '/en',
        '/fa',
        '/ar',
        '/(fa|en|ar)/:path*',
        '/services',
        '/cheap-website-design-services',
        '/contact-us',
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
//         '/(fa|en|ar)/:path*',
//         '/services',
//         '/cheap-website-design-services',
//         '/contact-us',
//     ],
// };
