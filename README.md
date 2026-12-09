# UstaMarket — asbob-uskunalar internet do‘koni

HTML5 + CSS3 + Vanilla JavaScript. Buyurtmalar **Vercel Serverless Function** (`/api/order`) orqali **Telegram botingizga** keladi.
Framework yo‘q, build qadami yo‘q.

## Imkoniyatlar
- 70 ta mahsulot, 11 ta kategoriya, har bir rasm o‘z mahsuloti bilan bog‘langan
- O‘zbek / Русский / English (tanlov saqlanadi)
- Tun / Kun rejimi (saqlanadi)
- Qidiruv (real vaqt), kategoriya filtri, narx bo‘yicha saralash, yangi va sevimli mahsulotlar
- Savatcha (sonni o‘zgartirish, o‘chirish, umumiy narx), buyurtma formasi
- Telegram botga buyurtma yuborish (token faqat serverda)
- Ro‘yxatdan o‘tish — **faqat DEMO** (pastga qarang)

## Fayl tuzilmasi
```
UstaMarket/
├── index.html
├── css/        style.css, responsive.css
├── js/         app.js, products.js, cart.js, language.js, theme.js, telegram.js
├── api/        order.js (serverless), _catalog.json (server narxlari)
├── assets/     images/ (70 ta mahsulot rasmi + fallback.svg), icons/
├── scripts/    sync-catalog.js, test-api.js
├── vercel.json, package.json, .gitignore, .env.example
└── README.md
```

---

## Joylashtirish bosqichma-bosqich

### 1. GitHub'da yangi repository yaratish
1. https://github.com ga kiring → o‘ng yuqoridagi **+** → **New repository**.
2. Nomi: `ustamarket`. **Private** yoki Public — o‘zingiz tanlang.
3. “Add a README” kabi katakchalarni **belgilamang** → **Create repository**.

### 2. ZIP faylni ochish
`UstaMarket.zip` ni kompyuteringizda **Extract / Распаковать** qiling. Ichida `UstaMarket` papkasi chiqadi (ichida `index.html`, `api`, `css`, ... bor).

### 3. Loyihani GitHub'ga yuklash
**Oson yo‘l (brauzer orqali):**
1. Yangi repository sahifasida **uploading an existing file** havolasini bosing.
2. `UstaMarket` papkasi **ichidagi barcha fayl va papkalarni** (papkaning o‘zini emas) sudrab tashlang. `index.html` repository ildizida turishi kerak.
3. **Commit changes** tugmasini bosing.

> Ba’zan brauzer ko‘p fayllarni bir martada yuklamaydi. Unda terminal usulidan foydalaning.

**Terminal orqali:**
```bash
cd UstaMarket
git init
git add .
git commit -m "UstaMarket"
git branch -M main
git remote add origin https://github.com/SIZNING_LOGIN/ustamarket.git
git push -u origin main
```

### 4. Vercel hisobiga kirish
https://vercel.com → **Sign Up / Log In** → **Continue with GitHub**.

### 5. GitHub repository'ni Vercel'ga ulash
1. **Add New… → Project**.
2. `ustamarket` repository'sini toping → **Import** (ko‘rinmasa **Adjust GitHub App Permissions** orqali ruxsat bering).

### 6. Deploy qilish
- **Framework Preset:** `Other`
- **Build Command / Output Directory:** bo‘sh qoldiring
- **Deploy** tugmasini bosing.

1–2 daqiqadan so‘ng sayt `https://ustamarket-xxxx.vercel.app` manzilida ochiladi. Mahsulotlar va dizayn ishlaydi, lekin **buyurtma yuborish 7–10-bosqichlardan keyin ishlaydi**.

---

## Telegram botni ulash

### 7. Telegram bot yaratish va TOKEN olish
1. Telegram'da **@BotFather** ni oching → `/newbot`.
2. Bot uchun nom va `...bot` bilan tugaydigan username bering.
3. BotFather quyidagi ko‘rinishdagi **token** beradi:
   `123456789:AAExampleExampleExampleExample`
   Bu — `TELEGRAM_BOT_TOKEN`. **Hech kimga ko‘rsatmang**, GitHub'ga yozmang, rasmga olib tashlamang.

### 8. Telegram CHAT ID olish
1. O‘z botingizni toping va unga **/start** deb yozing (bu majburiy — bot sizga yoza olishi uchun).
2. Brauzerda quyidagi manzilni oching (TOKEN o‘rniga o‘z tokeningiz):
   `https://api.telegram.org/botTOKEN/getUpdates`
3. Javobdan `"chat":{"id":123456789,...}` ni toping. Shu raqam — `TELEGRAM_CHAT_ID`.
   (Alternativ: **@userinfobot** ga yozing — u sizning ID’ingizni aytadi.)
4. Buyurtmalar **guruhga** kelishini xohlasangiz: botni guruhga qo‘shing, guruhga xabar yozing va `getUpdates` dan guruh ID’sini oling (u minus bilan boshlanadi, masalan `-1001234567890`).

> `getUpdates` bo‘sh (`"result":[]`) chiqsa — botga yana bir marta xabar yozib, sahifani yangilang.

### 9. Vercel Environment Variables bo‘limiga token va ID kiritish
**Token va ID qayerga yoziladi: faqat shu yerga — kodga emas!**

1. Vercel Dashboard → loyihangiz (`ustamarket`) → **Settings** → **Environment Variables**.
2. Birinchi o‘zgaruvchi:
   - **Key:** `TELEGRAM_BOT_TOKEN`
   - **Value:** BotFather bergan token
   - **Environments:** Production, Preview, Development uchchalasini belgilang
   - **Save**
3. Ikkinchi o‘zgaruvchi:
   - **Key:** `TELEGRAM_CHAT_ID`
   - **Value:** 8-bosqichdagi chat ID
   - **Save**

### 10. Redeploy qilish
O‘zgaruvchilar faqat **yangi deploy** dan keyin kuchga kiradi:
**Deployments** → oxirgi deploy qatorining o‘ng tomonidagi **⋯** → **Redeploy** → **Redeploy**.

### 11. Test buyurtma yuborish
1. Saytni oching, mahsulotni savatchaga qo‘shing → **Buyurtma berish**.
2. Ism, telefon (masalan `+998 90 123 45 67`) va manzilni kiriting → **Buyurtmani yuborish**.
3. Saytda “Buyurtmangiz qabul qilindi” oynasi chiqadi va Telegram botingizga xabar keladi.

**Xatolik bo‘lsa:**
| Belgisi | Sabab |
|---|---|
| “Buyurtma xizmati hali sozlanmagan” | O‘zgaruvchilar kiritilmagan yoki Redeploy qilinmagan |
| “Buyurtmani yuborib bo‘lmadi” | Token/ID noto‘g‘ri yoki botga `/start` yozilmagan. Vercel → **Logs** da sababi ko‘rinadi |
| “Buyurtma xizmati topilmadi” | Sayt fayldan (`file://`) yoki oddiy serverdan ochilgan; `/api` faqat Vercel’da ishlaydi |

---

## Lokal sinov
```bash
npm i -g vercel        # bir marta
cp .env.example .env   # va ichiga token/ID ni yozing (.env GitHub'ga yuklanmaydi)
vercel dev             # http://localhost:3000
npm test               # backend tekshiruvi (Telegram'ga haqiqiy so‘rov yubormaydi)
```
Faqat dizaynni ko‘rish uchun `index.html` ni brauzerda ochish yetarli, lekin buyurtma yuborish ishlamaydi.

---

## Muhim: sizga tegishli sozlamalar

### Aloqa ma’lumotlari (almashtiring!)
`js/app.js` boshidagi `CONFIG`: telefon raqami, Telegram username, Instagram va Facebook havolalari hozir **vaqtinchalik qiymatlar**. Instagram/Facebook bo‘sh bo‘lsa, ularning belgisi yashiriladi.

### Narxlar va mavjudlik — NAMUNAVIY
Barcha narxlar va “mavjud / oz qolgan / qolmagan” holatlari **namunaviy**; ular tasdiqlangan narx emas. O‘zgartirish:
1. `js/products.js` da `price` (so‘mda) va `stock` (`in` | `low` | `out`) ni tahrirlang.
2. `npm run sync-catalog` ni ishga tushiring (u `api/_catalog.json` ni yangilaydi). Server narxlarni shu fayldan tekshiradi, shuning uchun **ikkalasi mos bo‘lishi shart** — aks holda buyurtma “narxlar yangilangan” xatosi bilan rad etiladi.
3. O‘zgarishlarni GitHub'ga yuklang — Vercel o‘zi qayta deploy qiladi.

Mahsulot nomi va tavsiflari rasmlarga qarab yozilgan; brend, texnik tavsif va o‘lchamlarni tekshirib, kerak bo‘lsa `js/products.js` da to‘g‘rilang.

### Mijozlar fikrlari — NAMUNAVIY
“Mijozlar fikrlari” bo‘limidagi matn va ismlar namunaviy (`js/language.js`, `rev.*` kalitlari). Haqiqiy fikrlar bilan almashtiring.

### Ro‘yxatdan o‘tish — faqat DEMO
Hozirgi ro‘yxatdan o‘tish **haqiqiy akkaunt tizimi emas**: forma tekshiriladi, lekin hech qanday serverga yuborilmaydi, **parol saqlanmaydi**; faqat ism va aloqa ma’lumoti shu brauzerning `localStorage` ida turadi. Oynada bu aniq yozib qo‘yilgan. Haqiqiy kirish tizimi kerak bo‘lsa, backend va ma’lumotlar bazasi (masalan Supabase/Firebase Auth) qo‘shish kerak.

### Xavfsizlik haqida
- Bot tokeni frontend kodida **yo‘q**; faqat `process.env` orqali serverda ishlatiladi.
- `/api/order`: faqat POST, majburiy maydonlarni tekshiradi, narx va sonni **serverdagi katalog** bilan solishtiradi, HTML’ni tozalab Telegram’ga yuboradi, oddiy tezlik cheklovi va spam-tuzoq (honeypot) bor.
- Tezlik cheklovi xotirada ishlaydi (best-effort). Jiddiy trafik bo‘lsa, Vercel Firewall yoki Upstash kabi xizmat qo‘shing.

## Rasmlar
`assets/images/` da 70 ta rasm kategoriya-raqam nomi bilan saqlangan (masalan `hammers-01.jpg`, `petrol-03.jpg`). Rasmlar kartochkada `object-fit: contain` bilan, cho‘zilmasdan va kesilmasdan ko‘rsatiladi; yuklanmasa `fallback.svg` chiqadi. Asl fayl nomlari bilan moslik jadvali `IMAGE_MAP.md` da.
