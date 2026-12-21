import React from 'react';

export default function About() {
    return (
        <section id="hakkimda" className="section">
            <div className="container about-grid">
                <div>
                    <p className="about__eyebrow">Hakkımda</p>
                    <h2 className="about__title">Merhaba, ben Gülnur</h2>
                    <p className="about__text">
                        Kaş kontur (gerçek kıl atım tekniği), dipliner, eyeliner, dudak kontur ve
                        ipek kirpik alanlarında sertifikalı eğitim aldım ve bugün itibarıyla 80’in
                        üzerinde uygulama gerçekleştirdim.
                    </p>
                    <p className="about__text">
                        Her misafirimin yüz hatlarına, cilt tonuna ve beklentisine özel bir plan
                        çıkarıyorum. Amacım; “yaptırılmış” gibi durmayan, tamamen size ait gibi
                        görünen doğal bir sonuç bırakmak.
                    </p>

                    <div className="about__stats">
                        <div className="stat">
                            <div className="stat__value">80+</div>
                            <div className="stat__label">Uygulama</div>
                        </div>
                        <div className="stat">
                            <div className="stat__value">5</div>
                            <div className="stat__label">Uygulama Alanı</div>
                        </div>
                        <div className="stat">
                            <div className="stat__value">Sertifika</div>
                            <div className="stat__label">Uzmanlık Eğitimi</div>
                        </div>
                    </div>
                </div>

                <aside className="about__card">
                    <div className="about__monogram">G</div>
                    <div className="about__card-name">Gülnur</div>
                    <div className="about__card-role">Kalıcı Makyaj Uzmanı</div>
                    <p className="about__card-quote">
                        “Güzellik, kişinin kendine ait olandır. Benim işim, o güzelliği her sabah
                        aynaya baktığınızda görebilir hale getirmek.”
                    </p>
                </aside>
            </div>
        </section>
    );
}
