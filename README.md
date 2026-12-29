# WebDars

## Ishga tushirish
1. Node.js 20.11+ va MongoDB o‘rnating (yoki MongoDB Atlas’da bepul klaster oching).
2. `npm install`
3. `cp .env.example .env` (Windows: `copy .env.example .env`)
4. Maxfiy kalit yarating: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` va uni `.env` dagi `JWT_SECRET` ga yozing. Atlas bo‘lsa, `MONGO_URI` ni ham almashtiring.
5. `npm run dev`, so‘ng http://localhost:3000 ni oching.

SCSS o‘zgarsa, boshqa terminalda `npm run css` ni ishga tushiring.

## Fayllar
| Fayl | Vazifasi |
|---|---|
| `package.json` | Kutubxonalar va buyruqlar |
| `.env.example` | Sozlamalar namunasi |
| `server/index.js` | Server, baza ulanishi, xatolar |
| `server/models/User.js` | Foydalanuvchi va o‘qish jarayoni |
| `server/middleware/auth.js` | JWT tekshiruvi |
| `server/routes/auth.js` | Ro‘yxatdan o‘tish va kirish |
| `server/routes/users.js` | Profilni ko‘rish, o‘zgartirish, o‘chirish |
| `server/routes/courses.js` | Darslar, test tekshiruvi |
| `server/data/courses.js` | Dars va test matnlari |
| `public/index.html` | Sahifa tuzilmasi |
| `public/js/api.js` | fetch va token |
| `public/js/app.js` | DOM va hodisalar |
| `scss/_variables.scss` | Ranglar |
| `scss/_mixins.scss` | Responsive mixin |
| `scss/main.scss` | Asosiy uslublar |
| `REJA.md` | O‘quv rejasi |

## API
| Metod | Manzil | Token |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | yo‘q |
| GET, PATCH, DELETE | `/api/users/me` | ha |
| GET | `/api/courses` | yo‘q |
| POST | `/api/courses/:id/quiz` | ha |

## Kengaytirish
Yangi dars uchun `courses.js` ga noyob `id` li obyekt qo‘shing. Darslar ko‘paysa, ularni bazaga ko‘chirib, admin roli qo‘shing.
