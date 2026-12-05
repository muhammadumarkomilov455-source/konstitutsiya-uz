# KONSTITUTSIYA — Hybrid Edition 2.0

Premium, institutional va zamonaviy editorial dizayndagi O‘zbekiston Konstitutsiyasi ta’lim platformasi.

## Ishga tushirish

1. Node.js LTS o‘rnating: https://nodejs.org
2. Papkani VS Code'da oching.
3. Terminalda:

```bash
npm install
npm run dev
```

4. http://localhost:3000 manziliga kiring.

## Muhim huquqiy eslatma

Katalogda 155 ta modda raqami mavjud. Bu boshlang‘ich versiyada faqat tanlangan moddalar uchun matn va izoh kiritilgan. Qolgan moddalar uchun to‘liq matn to‘qib chiqarilmagan. Saytni ommaga chiqarishdan oldin har bir moddaning matnini amaldagi rasmiy manbadan tekshirib, izohlarni huquqshunos bilan ko‘rib chiqing.

Rasmiy manbalar:
- https://constitution.gov.uz/oz
- https://lex.uz/docs/-6445145

## Fayllar

- `app/page.tsx` — bosh sahifa va navigatsiya
- `app/globals.css` — to‘liq dizayn
- `components/ArticleLibrary.tsx` — modda qidiruvi va o‘qish paneli
- `components/KnowledgeCheck.tsx` — bilim testi
- `data/constitution.ts` — bo‘limlar, modda ma’lumotlari va testlar
