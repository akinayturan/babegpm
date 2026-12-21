import React from 'react';

const SERVICES = [
    {
        title: 'Kaş Kontur · Gerçek Kıl Atım',
        text: 'Kıl kıl işlenen doğal kıl atım tekniğiyle yüz hatlarınıza uygun, simetrik ve dolgun görünümlü kaşlar.',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 13c3.5-5.5 14.5-5.5 18 0"/>
                <path d="M6 11.5l1.5-2M10 9.8L11 7.5M14 9.8l1 2.3M18 11.5l-1-2.3"/>
            </svg>
        ),
    },
    {
        title: 'Dipliner',
        text: 'Kirpik diplerine uygulanan ince hatlarla, makyajsız bile bakışlarınıza doğal bir belirginlik kazandırır.',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 12s3.5-6 10-6 10 6 10 6"/>
                <path d="M2 12s3.5 6 10 6c2 0 3.8-.6 5.3-1.5"/>
                <circle cx="12" cy="12" r="2.6"/>
            </svg>
        ),
    },
    {
        title: 'Eyeliner',
        text: 'Günlük eyeliner alışkanlığına son; gözlerinizi daha çekici ve ifade dolu gösteren kalıcı eyeliner uygulaması.',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 16c4-7 12-9 18-9"/>
                <path d="M17 5l4 2-2 3"/>
                <path d="M5 19c2-1 4-1.5 6-1.5"/>
            </svg>
        ),
    },
    {
        title: 'Dudak Kontur',
        text: 'Dudaklarınıza simetri ve belirginlik kazandıran, kendi dudak renginizle uyumlu doğal renk ve kontur uygulaması.',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 12c3-4.5 6.5-4.5 9-2.5 2.5-2 6-2 9 2.5-2.8 4.5-6.2 6.5-9 6.5s-6.2-2-9-6.5z"/>
                <path d="M3 12h18"/>
            </svg>
        ),
    },
    {
        title: 'İpek Kirpik',
        text: 'Takma kirpik ağırlığı olmadan uzun, kıvrık ve gür kirpikler; bakışlarınıza günlük makyaj sürenizden kazandırır.',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 15c2-4 14-4 16 0"/>
                <path d="M6 12.5l-1.5-3M9.5 10.8L9 7.5M14.5 10.8l.5-3.3M18 12.5l1.5-3"/>
                <path d="M4 18.5c4 1.6 12 1.6 16 0"/>
            </svg>
        ),
    },
    {
        title: 'Şehir Dışı Grup Uygulamaları',
        text: '4 kişilik bir grup oluşturursanız, bulunduğunuz şehirde de hizmet verebilirim. Detaylar için bana yazın.',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z"/>
                <circle cx="12" cy="10" r="2.6"/>
            </svg>
        ),
    },
];

export default function Services() {
    return (
        <section id="hizmetler" className="section section--alt">
            <div className="container">
                <div className="section-head">
                    <span className="section-head__eyebrow">Uygulamalar</span>
                    <h2 className="section-head__title">Kalıcı makyaja dair her şey</h2>
                    <p className="section-head__text">
                        Her uygulama; ücretsiz ön görüşme, renk analizi ve kişiye özel şekil
                        planlaması ile başlar.
                    </p>
                </div>

                <div className="services-grid">
                    {SERVICES.map((service) => (
                        <article className="service-card" key={service.title}>
                            <div className="service-card__icon">{service.icon}</div>
                            <h3 className="service-card__title">{service.title}</h3>
                            <p className="service-card__text">{service.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
