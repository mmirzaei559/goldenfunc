import type { Metadata } from "next";
import { ReactNode } from "react";
import { Vazirmatn } from "next/font/google";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "../globals.css";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider, useMessages } from "next-intl";

type Props = {
  children: ReactNode;
  params: { locale: string };
};
const locales = ["en", "ar", "fa"];
export async function generateMetadata({
  params: { locale },
}: Omit<Props, "children">) {
  const t = await getTranslations({ locale, namespace: "metadata" });
  const baseUrl = "https://www.goldenfunc.com";
  const locales = ["en", "ar", "fa"];
  if (locale === "en") locale = "";
  const languages = locales.reduce(
    (acc, locale) => {
      acc[locale as keyof typeof acc] = `${baseUrl}/${locale}`;
      return acc;
    },
    {} as Record<string, string>,
  );
  languages["x-default"] = `${baseUrl}`;

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: languages,
    },
  };
}
const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "700", "900"],
});

const MainLayout = ({ children, params: { locale } }: Props) => {
  const messages = useMessages();
  unstable_setRequestLocale(locale);
  return (
    <html lang="en">
      <body className={vazirmatn.className}>
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default MainLayout;

// export const metadata: Metadata = {
//   title:
//     "تماس‌ با ما- GoldenFunc Web Design Agency - آژانس طراحی سایت گلدن فانک",
//   alternates: {
//     canonical: "https://www.goldenfunc.com/contact-us",
//     languages: {
//       "en-US": "/en-US",
//       "fa-FA": "/fa-FA",
//       "ar-AR": "/ar-AE",
//     },
//   },
//   description:
//     "Web Design and Development Agency. Full-stack Web Agency With Highly Experienced React.js Developers, java Developers, Coders, SEO experts &amp; Designers, شرکت طراحی سایت طراحی وب اپلیکیشن طراحی فرم ساز طراحی فروشگاه طراحی وب سایت ، طراحی وب سایت ارزان، طراحی سایت ارزان ، طراحی سایت فوری ، طراحی سایت حرفه ای",
//   openGraph: {
//     title: "Web Design Agency - goldenfunc - آژانس طراحی سایت گلدن فانک",
//     description:
//       "Web Design and Development Agency. Full-stack Web Agency With Highly Experienced React.js Developers, java Developers, Coders, SEO experts &amp; Designers, شرکت طراحی سایت طراحی وب اپلیکیشن طراحی فرم ساز طراحی فروشگاه طراحی وب سایت ، طراحی وب سایت ارزان، طراحی سایت ارزان ، طراحی سایت فوری ، طراحی سایت حرفه ای",
//     siteName: "GoldenFunc Agency",
//     url: "https://www.goldenfunc.com",
//     images: [
//       {
//         url: "https://www.goldenfunc.com/logo/logo.svg",
//         width: 800,
//         height: 600,
//         alt: "GoldenFunc Agency",
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Web Design Agency - GoldenFunc Agency",
//     description: "Web Design Agency - شرکت طراحی سایت",
//     creator: "@goldenfunc1",
//     images: ["https://www.goldenfunc.com/logo/logo.svg"],
//   },
//   category: "technology",
// };
// type Props = {
//   children: ReactNode;
//   params: { locale: string };
// };
// const vazirmatn = Vazirmatn({
//   subsets: ["arabic", "latin"],
//   weight: ["400", "700", "900"],
// });

// export function generateStaticParams() {
//   return locales.map((locale) => ({ locale }));
// }
// export default async function LocaleLayout({
//   children,
//   params: { locale },
// }: Props) {
//   const messages = useMessages();
//   unstable_setRequestLocale(locale);
//   return (
//     <html lang="en">
//       <body className={vazirmatn.className}>
//         <NextIntlClientProvider messages={messages}>
//           <Navbar />
//           <main>{children}</main>
//           <Footer />
//         </NextIntlClientProvider>
//       </body>
//     </html>
//   );
// }
