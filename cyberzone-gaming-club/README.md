# CyberZone — O'yin Klubi Veb-Sayti

Bu loyiha zamonaviy **CyberZone** o'yin klubi uchun React (Vite) yordamida yaratilgan.

## 1. Sahifalar ro'yxati
1. **Bosh sahifa (`/`)** — Klub haqida umumiy ma'lumot, o'yinlar va tariflar.
2. **O'yinlar (`/games`)** — Klubdagi barcha kompyuter va PS5 o'yinlari katalogi.
3. **Tariflar (`/pricing`)** — Soatlik, kunduzgi, tungi va VIP tarif paketlari.
4. **Turnirlar (`/tournaments`)** — Yaqinlashib kelayotgan kibersport musobaqalari jadvali.
5. **Aloqa (`/contact`)** — Manzil, xarita, telefon raqamlari va bron qilish formasi.

## 2. Bosh sahifaning bo'limlari
1. **Header (Navbar)** — Logo, menyu havolalari va "Joy band qilish" tugmasi.
2. **Hero Section** — Klubning asosiy shiori, fon rasmi va tezkor harakat tugmasi.
3. **Ommabop o'yinlar (1-qurilgan bo'lim)** — Eng ko'p o'ynaladigan o'yinlar kartochkalari (`GameCard` komponenti, `map` + `props`).
4. **Tariflar va narxlar (2-qurilgan bo'lim)** — Turli xonalar uchun soatlik va tungi paketlar (`TariffCard` komponenti, `map` + `props`).
5. **Bizning ustunliklarimiz** — Kuchli PC (RTX 4090), tezkor internet, qulay kreslolar.
6. **Footer** — Ijtimoiy tarmoqlar, ish vaqti va manzil.

---

## 3. Ikki bo'lim uchun aniq promptlar

### 1-bo'lim: Ommabop o'yinlar (Games Section)
- **Kontekst / Rol:** Sen tajribali React frontend dasturchisisan. Zamonaviy kibersport o'yin klubi (CyberZone) saytining "Ommabop o'yinlar" bo'limini yaratishing kerak.
- **Vazifa / Talablar:** `src/components/GameCard.jsx` nomli alohida komponent yarat. U `title`, `genre`, `players`, `rating`, `image` va `onSelect` propslarini qabul qilsin. `src/data/mockData.js` faylidagi kamida 4 ta o'yin massivini `.map()` metodi yordamida render qil. Har bir kartochkada "O'yinni tanlash" tugmasi bo'lsin.
- **Format / Dizayn:** Qorong'u (dark mode) kibersport uslubida, neon binafsha (`#8b5cf6`) va havorang (`#06b6d4`) aksentlar bilan, responsive CSS Grid (`grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))`) ko'rinishida bo'lsin.

### 2-bo'lim: Tariflar va Narxlar (Pricing Section)
- **Kontekst / Rol:** Sen UI/UX va React dasturchisisan. O'yin klubi saytining "Tariflar va narxlar" bo'limini qurishing kerak.
- **Vazifa / Talablar:** `src/components/TariffCard.jsx` nomli alohida komponent yarat. U `name`, `price`, `duration`, `features` (massiv), `isPopular` (boolean) va `onBook` propslarini qabul qilsin. Ma'lumotlarni `.map()` yordamida chiqar. Agar `isPopular` true bo'lsa, kartochkada "Eng ommabop" belgisi (badge) ko'rinsin. "Band qilish" tugmasi bosilganda foydalanuvchiga tanlangan tarif haqida xabar (bildirishnoma) chiqsin.
- **Format / Dizayn:** Toza, zamonaviy kartochkalar, o'rtadagi (mashhur) tarif neon ramka bilan ajralib tursin, mobil va kompyuter ekranlariga moslashuvchan bo'lsin.

---

## 4. Tuzatuvchi prompt (AI biror narsani unutgan bo'lsa)
> "Yuqoridagi kodda `.map()` ichida har bir `GameCard` va `TariffCard` komponentiga unikal `key={item.id}` prop berilishini tekshir va qo'sh. Shuningdek, 'Band qilish' tugmasi bosilganda brauzerning oddiy `alert()` oynasi o'rniga saytning o'zida chiroyli toast-bildirishnoma chiqadigan qilib `useState` bilan yangila."

---

## 5. Loyihani ishga tushirish
```bash
npm install
npm run dev
```

## 6. GitHub havolasi
- GitHub Repository: `https://github.com/USERNAME/cyberzone-gaming-club` (o'zingizning profilingiz havolasini qo'ying)
