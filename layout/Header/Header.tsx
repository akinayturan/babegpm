'use client';

import React, {useEffect, useState} from 'react';
import Link from 'next/link';
import {NAV_LINKS, WHATSAPP_URL} from '@/lib/site';

function WhatsAppIcon({size = 18}: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
                d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.03c-.25.7-1.45 1.34-2.02 1.42-.52.08-1.17.11-1.89-.12-.43-.14-.99-.32-1.71-.63-3-1.3-4.96-4.32-5.11-4.52-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.84 2.06.91 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.37 1.46.3.15.47.12.64-.07.17-.2.74-.86.93-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.18 1.42z"/>
        </svg>
    );
}

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        handleScroll();
        window.addEventListener('scroll', handleScroll, {passive: true});
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
            <div className="container site-header__inner">
                <Link href="/" className="brand" onClick={() => setOpen(false)}>
                    <span className="brand__name">Gülnur</span>
                    <span className="brand__tag">Kalıcı Makyaj</span>
                </Link>

                <nav className="site-nav" aria-label="Ana menü">
                    <ul className={`site-nav__links ${open ? 'is-open' : ''}`}>
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
                            </li>
                        ))}
                    </ul>

                    <a className="btn btn--whatsapp site-nav__cta" href={WHATSAPP_URL} target="_blank"
                       rel="noopener noreferrer">
                        <WhatsAppIcon/> Randevu Al
                    </a>

                    <button className="site-nav__toggler" onClick={() => setOpen(!open)}
                            aria-expanded={open} aria-label="Menüyü aç/kapat">
                        <span className={open ? 'is-open' : ''}>{open ? '✕' : '☰'}</span>
                    </button>
                </nav>
            </div>
        </header>
    );
}
