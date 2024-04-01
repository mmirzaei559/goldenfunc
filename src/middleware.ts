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
    matcher: [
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
