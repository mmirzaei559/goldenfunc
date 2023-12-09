import type { Metadata } from 'next';
import { Vazirmatn } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

const vazirmatn = Vazirmatn({ subsets: ['arabic', 'latin'], weight: ['400', '700', '900'] });
export const metadata: Metadata = {
    title: 'Web Design Agency - GoldenFunc',
    description:
        'Website Development Company. Full-stack Web Agency With Highly Experienced React.js Developers, java Developers, Coders, SEO experts &amp; Designers',
    category: 'technology',
    robots: {
        index: false,
        follow: true,
        nocache: true,
        googleBot: {
            index: true,
            follow: false,
            noimageindex: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Web Design Agency - GoldenFunc',
        site: '@goldenfunc1',
        description: 'Web Design Agency',
        creator: '@goldenfunc1',
        images: ['https://twitter.com/goldenfunc1/photo'],
    },
    openGraph: {
        title: 'GoldenFunc',
        description:
            'Website Development Company. Full-stack Web Agency With Highly Experienced React.js Developers, java Developers, Coders, SEO experts &amp; Designers',
        url: 'https://GoldenFunc.com',
        siteName: 'GoldenFunc : Professional Web Design Agency',
        locale: 'fa_IR',
        type: 'website',
    },
    alternates: {
        canonical: 'https://GoldenFunc.com',
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className={vazirmatn.className}>
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
