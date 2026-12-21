import React from 'react';
import {FACEBOOK_URL, INSTAGRAM_URL, NAV_LINKS, WHATSAPP_URL} from '@/lib/site';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="site-footer__grid">
                    <div>
                        <div className="brand" style={{marginBottom: 16}}>
                            <span className="brand__name">Gülnur</span>
                            <span className="brand__tag">Kalıcı Makyaj</span>
                        </div>
                        <p className="site-footer__about">
                            Kaş kontur, dipliner, eyeliner, dudak kontur ve ipek kirpik uygulamalarında
                            sertifikalı eğitimli, 80’in üzerinde uygulama deneyimiyle yanınızdayım.
                        </p>
                    </div>

                    <div>
                        <h3 className="site-footer__title">Keşfet</h3>
                        <ul className="site-footer__links">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}><a href={link.href}>{link.label}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="site-footer__title">İletişim</h3>
                        <ul className="site-footer__links">
                            <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp ile randevu</a></li>
                            <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a></li>
                            <li><a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Facebook</a></li>
                            <li style={{color: 'var(--muted)'}}>Ankara · gruplarda şehir dışı uygulama</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="site-footer__bottom">
                <div className="container">
                    <p className="site-footer__copy">© {new Date().getFullYear()} Gülnur Kalıcı Makyaj · Tüm hakları saklıdır.</p>
                    <div className="site-footer__social">
                        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="2" y="2" width="20" height="20" rx="5"/>
                                <circle cx="12" cy="12" r="4.5"/>
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                            </svg>
                        </a>
                        <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V11H8v3h2.5v7h3z"/>
                            </svg>
                        </a>
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.03c-.25.7-1.45 1.34-2.02 1.42-.52.08-1.17.11-1.89-.12-.43-.14-.99-.32-1.71-.63-3-1.3-4.96-4.32-5.11-4.52-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.84 2.06.91 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.37 1.46.3.15.47.12.64-.07.17-.2.74-.86.93-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.18 1.42z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
