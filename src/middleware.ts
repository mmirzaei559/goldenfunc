import createMiddleware from "next-intl/middleware";
import { pathnames, locales, localePrefix } from "./config";

export default createMiddleware({
  defaultLocale: "en",
  locales,
  pathnames,
  localePrefix,
  localeDetection: false,
});

export const config = {
  matcher: [
    "/",
    "/en",
    "/ar",
    "/fa",
    "/en/cheap-website-design-services",
    "/ar/cheap-website-design-services",
    "/fa/cheap-website-design-services",
    "/en/services",
    "/ar/services",
    "/fa/services",
    "/en/contact-us",
    "/ar/contact-us",
    "/fa/contact-us",
    "/(en|ar|fa)/:path*",
  ],
};

// export default createMiddleware({
//   defaultLocale: "en",
//   locales,
//   pathnames,
//   localePrefix,
//   localeDetection: false,
// });

// export const config = {
//   matcher: [
//     // Enable a redirect to a matching locale at the root
//     "/",

//     // Set a cookie to remember the previous locale for
//     // all requests that have a locale prefix
//     "/(en|ar|fa)/:path*",

//     // Enable redirects that add missing locales
//     // (e.g. `/pathnames` -> `/en/pathnames`)
//     "/((?!_next|_vercel|.*\\..*).*)",
//   ],
// };
