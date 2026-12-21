# Gülnur Kalıcı Makyaj — babegpm

[https://babegpm.sub.fyi](https://babegpm.sub.fyi) adresinde yayınlanan, Next.js 14 (App Router) tabanlı tanıtım sitesi.

## Geliştirme

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # üretim derlemesi
bun run start    # derlenmiş siteyi 7423 portunda çalıştırır
```

## Yapı

- `app/` — App Router sayfaları, kök layout ve tema (`globals.scss`)
- `components/` — Sayfa bölümleri (Hero, Services, About, Process, Faq, Contact)
- `layout/` — Header ve Footer
- `lib/site.ts` — WhatsApp / Instagram / Facebook ve menü linkleri (iletişim bilgilerini buradan güncelleyebilirsiniz)
- `assets/favi/` — Favicon'lar

## Notlar

- Tipografi: `next/font` ile Poppins (metin) + Playfair Display (başlıklar)
- Site tamamen statik üretilir; harici API bağımlılığı yoktur
