import './globals.scss'
import Layout from '@/layout/Layout'
import React from 'react'
import {Poppins, Playfair_Display} from 'next/font/google'

import Favicon from '@/assets/favi/favicon.ico'
import Favicon192x192 from '@/assets/favi/android-icon-192x192.png'
import Favicon32x32 from '@/assets/favi/favicon-32x32.png'
import Favicon96x96 from '@/assets/favi/favicon-96x96.png'
import Favicon16x16 from '@/assets/favi/favicon-16x16.png'
import AppleIcon57x57 from '@/assets/favi/apple-icon-57x57.png'
import AppleIcon60x60 from '@/assets/favi/apple-icon-60x60.png'
import AppleIcon72x72 from '@/assets/favi/apple-icon-72x72.png'
import AppleIcon76x76 from '@/assets/favi/apple-icon-76x76.png'
import AppleIcon114x114 from '@/assets/favi/apple-icon-114x114.png'
import AppleIcon120x120 from '@/assets/favi/apple-icon-120x120.png'
import AppleIcon144x144 from '@/assets/favi/apple-icon-144x144.png'
import AppleIcon152x152 from '@/assets/favi/apple-icon-152x152.png'
import AppleIcon180x180 from '@/assets/favi/apple-icon-180x180.png'
import MsIcon144x144 from '@/assets/favi/ms-icon-144x144.png'

export const metadata = {
    metadataBase: new URL('https://babegpm.sub.fyi'),
    title: 'Gülnur Kalıcı Makyaj | Ankara Kaş Kontur, Dipliner, Dudak Kontur',
    description: 'Ankara’da kaş kontur (gerçek kıl atım tekniği), dipliner, eyeliner, dudak kontur ve ipek kirpik uygulamaları. Randevu için WhatsApp’tan ulaşın.',
    keywords: ['kalıcı makyaj', 'kaş kontur', 'dipliner', 'eyeliner', 'dudak kontur', 'ipek kirpik', 'Ankara'],
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        title: 'Gülnur Kalıcı Makyaj',
        description: 'Ankara’da kaş kontur, dipliner, eyeliner, dudak kontur ve ipek kirpik uygulamaları.',
        url: 'https://babegpm.sub.fyi/',
        siteName: 'Gülnur Kalıcı Makyaj',
        locale: 'tr-TR',
        type: 'website'
    },
}

const poppins = Poppins({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin', 'latin-ext'],
    variable: '--font-body',
    display: 'swap',
})

const playfair = Playfair_Display({
    weight: ['500', '600', '700'],
    subsets: ['latin', 'latin-ext'],
    variable: '--font-display',
    display: 'swap',
})

export default function RootLayout({children}: {
    children: React.ReactNode
}) {
    return (
        <html lang='tr'>
        <head>
            <meta charSet='UTF-8'/>
            <meta name='viewport' content='width=device-width, initial-scale=1.0'/>
            <meta httpEquiv='X-UA-Compatible' content='ie=edge'/>

            <link rel='icon' href={Favicon.src}/>

            <link rel='icon' type='image/png' sizes='192x192' href={Favicon192x192.src}/>
            <link rel='icon' type='image/png' sizes='32x32' href={Favicon32x32.src}/>
            <link rel='icon' type='image/png' sizes='96x96' href={Favicon96x96.src}/>
            <link rel='icon' type='image/png' sizes='16x16' href={Favicon16x16.src}/>

            <link rel='apple-touch-icon' sizes='57x57' href={AppleIcon57x57.src}/>
            <link rel='apple-touch-icon' sizes='60x60' href={AppleIcon60x60.src}/>
            <link rel='apple-touch-icon' sizes='72x72' href={AppleIcon72x72.src}/>
            <link rel='apple-touch-icon' sizes='76x76' href={AppleIcon76x76.src}/>
            <link rel='apple-touch-icon' sizes='114x114' href={AppleIcon114x114.src}/>
            <link rel='apple-touch-icon' sizes='120x120' href={AppleIcon120x120.src}/>
            <link rel='apple-touch-icon' sizes='144x144' href={AppleIcon144x144.src}/>
            <link rel='apple-touch-icon' sizes='152x152' href={AppleIcon152x152.src}/>
            <link rel='apple-touch-icon' sizes='180x180' href={AppleIcon180x180.src}/>

            <meta name='msapplication-TileColor' content='#faf6f1'/>
            <meta name='msapplication-TileImage' content={MsIcon144x144.src}/>
            <meta name='theme-color' content='#faf6f1'/>

        </head>
        <body className={`${poppins.variable} ${playfair.variable}`}>
        <Layout>
            {children}
        </Layout>
        </body>
        </html>
    )
}
