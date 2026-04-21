# Soliq huquqi — Imtihon mashqi

React + Vite ilova. 300 ta savoldan tasodifiy 25 tasi bilan test yechish.

## Lokalda ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:5173` ochiladi.

Build qilish:
```bash
npm run build     # dist/ papkasiga chiqaradi
npm run preview   # build qilingan versiyani tekshirish
```

---

## Vercel-ga deploy qilish (2 xil yo'l)

### 1-yo'l — GitHub orqali (tavsiya etiladi)

```bash
# GitHub-da yangi repo yaratib oling (masalan: soliq-test)
# Keyin shu papkada:

git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SIZNING-USERNAME/soliq-test.git
git push -u origin main
```

So'ng:
1. https://vercel.com/new ga kiring
2. GitHub hisobingizni ulang
3. `soliq-test` repozitoriyasini tanlang
4. **"Deploy"** tugmasini bosing — boshqa sozlash shart emas, Vercel Vite-ni avtomatik aniqlaydi

30-60 soniyadan so'ng URL beriladi: `https://soliq-test-xxxx.vercel.app`

Har git push qilganingizda sayt avtomatik yangilanadi.

### 2-yo'l — Vercel CLI orqali

```bash
npm i -g vercel

# Shu papkada:
vercel              # preview deploy
vercel --prod       # production
```

Birinchi safar login va sozlash so'raladi (hisoblar, loyiha nomi, va h.k.).

---

## Custom domen ulash

Vercel dashboard → loyihangiz → **Settings → Domains** → qo'shing.
DNS yozuvlarini sozlash kerak bo'ladi (Vercel o'zi yo'l-yo'riq beradi).

---

## Savolni yangilash

Savollar `src/App.jsx` faylining boshida `QUESTION_BANK` konstantasida (3-qator). Yangi savol qo'shmoqchi bo'lsangiz — shu massivga yangi obyekt qo'shasiz:

```js
{
  "q": "Savol matni?",
  "c": "To'g'ri javob",
  "w": ["Xato 1", "Xato 2", "Xato 3"]
}
```

Tahrirdan so'ng git-ga push qiling — Vercel o'zi yangilaydi.
