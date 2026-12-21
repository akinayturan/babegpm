import React from 'react';
import {WHATSAPP_URL} from '@/lib/site';

const FAQS = [
    {
        q: 'Uygulama acır mı?',
        a: 'Hassasiyet kişiden kişiye değişmekle birlikte, uygulama öncesi bölge desteklenir ve çoğu misafirim seansı rahatlıkla tamamlar. İşlem sırasında hissettiğiniz en ufak rahatsızlığı hemen söyleyebilirsiniz.',
    },
    {
        q: 'Sonuç ne kadar kalıcı?',
        a: 'Cilt tipi, yaşam tarzı ve bakıma bağlı olarak uygulamalar genellikle 1–3 yıl arasında kalıcılığını korur. Yıllık tazeleme (renk yenileme) seanslarıyla sonucu ilk günkü canlılığında tutabilirsiniz.',
    },
    {
        q: 'Uygulama sonrası nelere dikkat etmeliyim?',
        a: 'İlk günler uygulama bölgesini su, ter ve güneşten korumanızı; kabukları koparmamanızı ve önerilen bakım ürünlerini düzenli kullanmanızı rica ediyorum. Tüm bakım önerilerini işlem sonunda yazılı olarak paylaşıyorum.',
    },
    {
        q: 'Kimler için uygun değildir?',
        a: 'Hamilelik ve emzirme dönemi ile bazı kronik hastalıklar ve ilaç kullanımları uygulamaya engel olabilir. Sağlık durumunuzu ön görüşmede paylaşmanız en doğru kararı birlikte vermemizi sağlar; gerekirse doktorunuza danışmanızı öneririm.',
    },
    {
        q: 'Şehir dışında nasıl hizmet alabilirim?',
        a: 'Ankara’da hizmet veriyorum; ancak 4 kişilik bir grup oluşturduğunuzda bulunduğunuz şehre geliyorum. Grubunuzu WhatsApp’tan haber vermeniz yeterli.',
    },
    {
        q: 'Randevu nasıl alabilirim?',
        a: 'WhatsApp’tan yazmanız yeterli. Size uygun tarih ve saat için birlikte planlama yapıyoruz.',
    },
];

export default function Faq() {
    return (
        <section id="sss" className="section">
            <div className="container">
                <div className="section-head">
                    <span className="section-head__eyebrow">Sık Sorulan Sorular</span>
                    <h2 className="section-head__title">Aklınıza takılanlar</h2>
                </div>

                <div className="faq">
                    {FAQS.map((faq) => (
                        <details className="faq__item" key={faq.q}>
                            <summary>{faq.q}</summary>
                            <p>{faq.a}</p>
                        </details>
                    ))}
                    <p style={{textAlign: 'center', color: 'var(--muted)', marginTop: 28}}>
                        Cevabını bulamadığınız bir soru mu var?{' '}
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{color: 'var(--accent)', fontWeight: 600}}>
                            Bana WhatsApp’tan yazın
                        </a>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
}
