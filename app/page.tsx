import React from 'react';
import Header from './components/Header/Header';
import AutoPlaySlider from './components/AutoPlaySlider/AutoPlaySlider';
import ServiceList from './components/ServiceList/ServiceList';
import TopParallax from './components/TopParallax/TopParallax';
import DevelopmentProcess from './components/DevelopmentProcess/DevelopmentProcess';
import SepratorLines from './components/SepratorLines/SepratorLines';
import Aesthetics from './components/Aesthetics/Aesthetics';
import Why from './components/Why/Why';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'GoldenFunc Web Design Agency - آژانس طراحی سایت گلدن فانک',
    alternates: {
        canonical: 'https://www.goldenfunc.com',
    },
};

export default function Home() {
    return (
        <section>
            <Header />
            <AutoPlaySlider />
            <TopParallax />
            <Aesthetics />
            <Why />
            <ServiceList />
            <DevelopmentProcess />
            <SepratorLines />
        </section>
    );
}
