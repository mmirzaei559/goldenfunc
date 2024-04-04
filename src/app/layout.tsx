import { unstable_setRequestLocale } from "next-intl/server";
import "./globals.css";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  params: { locale: string };
};

function RootLayout({ children, params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  return children;
}
export default RootLayout;
