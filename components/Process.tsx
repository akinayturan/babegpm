import React from 'react';

const STEPS = [
    {
        title: 'Ön Görüşme',
        text: 'WhatsApp’tan yazıyorsunuz; beklentilerinizi, beğendiğiniz örnekleri ve sağlık geçmişinizi konuşuyoruz.',
    },
    {
        title: 'Planlama',
        text: 'Yüz hatlarınıza uygun şekil ve cilt tonunuza uygun renk seçimi birlikte belirleniyor.',
    },
    {
        title: 'Uygulama',
        text: 'Tek kullanımlık, steril malzemelerle konforlu bir seans geçiyor; sonucu birlikte değerlendiriyoruz.',
    },
    {
        title: 'Sonraki Süreç',
        text: 'İyileşme süreci boyunca yanınızdayım; tazeleme gerektiğinde haberleşerek randevu planlıyoruz.',
    },
];

export default function Process() {
    return (
        <section id="surec" className="section section--alt">
            <div className="container">
                <div className="section-head">
                    <span className="section-head__eyebrow">Nasıl İlerliyoruz?</span>
                    <h2 className="section-head__title">Randevudan sonuca 4 adım</h2>
                </div>

                <div className="process-grid">
                    {STEPS.map((step, i) => (
                        <article className="step" key={step.title}>
                            <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
                            <h3 className="step__title">{step.title}</h3>
                            <p className="step__text">{step.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
