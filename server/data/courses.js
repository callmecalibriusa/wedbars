// Har bir blok: mavzular rejasi, bitta to‘liq dars, test va loyiha
export default [
{ id: 'html', title: 'HTML5 asoslari',
  topics: ['Semantik teglar', 'Matn, havola va media', 'Jadvallar', 'Formalar va validatsiya', 'Accessibility', 'SEO va meta teglar'],
  theory: 'HTML sahifaning tuzilmasini belgilaydi. Semantik teglar (header, nav, main, article, footer) har bir qism nima ekanini brauzer, qidiruv tizimi va ekran o‘quvchiga tushuntiradi. Sahifada bitta asosiy h1 bo‘lsin, har bir input esa label bilan bog‘lansin.',
  code: `<main>
  <article>
    <h1>Mening blogim</h1>
    <form>
      <label for="email">Email</label>
      <input id="email" type="email" required>
      <button>Obuna bo‘lish</button>
    </form>
  </article>
</main>`,
  task: 'O‘zingiz haqingizda header, main va footer qismlari bor sahifa yarating. title va meta description qo‘shing.',
  quiz: [['Asosiy kontent uchun qaysi teg?', ['div', 'main', 'span'], 1], ['label inputga qaysi atribut orqali bog‘lanadi?', ['for', 'name', 'href'], 0]],
  project: 'SEO sozlangan shaxsiy portfolio sahifasi' },
{ id: 'css', title: 'CSS3 va Sass',
  topics: ['Selektorlar va kaskad', 'Box model', 'Flexbox', 'Grid', 'Responsive dizayn', 'Animatsiyalar', 'Sass: o‘zgaruvchi, mixin, nesting, modul'],
  theory: 'Flexbox elementlarni bir o‘q bo‘ylab, Grid esa satr va ustunlar bo‘ylab joylashtiradi. Responsive dizaynda avval kichik ekran uslubi yoziladi, keyin media query bilan kengaytiriladi. Sass o‘zgaruvchi va mixinlar orqali takrorlanishni kamaytiradi.',
  code: `$gap: 1rem;
.cards {
  display: grid;
  gap: $gap;
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
  .card:hover { transform: translateY(-4px); }
}`,
  task: 'Uchta kartani telefonda bir ustun, kompyuterda uch ustun qilib joylashtiring.',
  quiz: [['Ikki o‘lchamli joylashuv uchun nima qulay?', ['Flexbox', 'float', 'Grid'], 2], ['Sass o‘zgaruvchisi qaysi belgi bilan boshlanadi?', ['$', '@', '#'], 0]],
  project: 'Animatsiyali responsive landing sahifa' },
{ id: 'js', title: 'JavaScript (ES6+)',
  topics: ['O‘zgaruvchi va tiplar', 'Shart va sikllar', 'Funksiyalar', 'Massiv va obyektlar', 'Destructuring, spread, modullar', 'DOM va hodisalar', 'Promise, async/await', 'Fetch API'],
  theory: 'JavaScript sahifaga harakat qo‘shadi. const va let bilan o‘zgaruvchi e’lon qilinadi. async funksiya ichida await Promise natijasini kutadi. fetch 404 yoki 500 javobida xato tashlamaydi, shuning uchun res.ok ni tekshiring.',
  code: `const button = document.querySelector('#load');
button.addEventListener('click', async () => {
  try {
    const res = await fetch('/api/courses');
    if (!res.ok) throw new Error(res.status);
    const courses = await res.json();
    console.log(courses.map((c) => c.title));
  } catch (error) {
    console.error(error);
  }
});`,
  task: 'Tugma bosilganda kurslar nomini ro‘yxat (ul) ko‘rinishida chiqaring.',
  quiz: [['Qayta tayinlab bo‘lmaydigan e’lon?', ['let', 'const', 'var'], 1], ['await nimani kutadi?', ['Promise natijasini', 'CSS yuklanishini', 'Foydalanuvchini'], 0]],
  project: 'API bilan ishlaydigan ob-havo ilovasi' },
{ id: 'bootstrap', title: 'Bootstrap 5',
  topics: ['Container, row, col', 'Breakpointlar', 'Utility klasslar', 'Navbar va card', 'Modal va formalar', 'Sass orqali moslashtirish'],
  theory: 'Bootstrap 12 ustunli panjara va tayyor komponentlar beradi. col-md-4 o‘rta va katta ekranda qatorning uchdan birini egallaydi. mt-3, d-flex, text-center kabi utility klasslar alohida CSS yozishni kamaytiradi.',
  code: `<div class="container">
  <div class="row g-3">
    <div class="col-12 col-md-4">
      <div class="card p-3">Dars</div>
    </div>
  </div>
</div>`,
  task: 'Navbar va oltita kartali responsive katalog tuzing.',
  quiz: [['Bir qatorda nechta ustun bor?', ['10', '12', '16'], 1], ['col-md-6 katta ekranda qancha joy oladi?', ['Yarmini', 'Hammasini', 'Oltidan birini'], 0]],
  project: 'Responsive admin panel' },
{ id: 'node', title: 'Node.js, Express va REST API',
  topics: ['Node va npm', 'Modullar', 'Marshrutlar', 'Middleware', 'REST va CRUD', 'Validatsiya va xatolar'],
  theory: 'Node.js JavaScriptni serverda ishga tushiradi, Express esa so‘rovlarni marshrutlarga taqsimlaydi. REST APIda GET o‘qiydi, POST yaratadi, PATCH o‘zgartiradi, DELETE o‘chiradi. Foydalanuvchidan kelgan har bir ma’lumot serverda tekshiriladi.',
  code: `import express from 'express';
const app = express();
app.use(express.json());
const tasks = [];
app.get('/tasks', (req, res) => res.json(tasks));
app.post('/tasks', (req, res) => {
  const title = req.body?.title;
  if (!title) return res.status(400).json({ error: 'title kerak' });
  tasks.push({ id: tasks.length + 1, title });
  res.status(201).json(tasks.at(-1));
});
app.listen(4000);`,
  task: 'Shu APIga DELETE /tasks/:id marshrutini qo‘shing.',
  quiz: [['Yangi resurs yaratish metodi?', ['GET', 'POST', 'DELETE'], 1], ['Yaratildi degan status kodi?', ['201', '404', '500'], 0]],
  project: 'Vazifalar ro‘yxati uchun REST API' },
{ id: 'auth', title: 'Ma’lumotlar bazasi va JWT',
  topics: ['MongoDB asoslari', 'Mongoose sxema', 'CRUD va indekslar', 'Parolni xeshlash', 'JWT va himoyalangan marshrutlar', 'Xavfsizlik va deploy'],
  theory: 'Ma’lumotlar bazasi server o‘chsa ham ma’lumotni saqlaydi. Parol ochiq holda emas, bcrypt xeshi ko‘rinishida yoziladi. Kirishdan keyin server imzolangan JWT beradi, brauzer uni Authorization sarlavhasida yuboradi. JWT shifrlanmagan, shuning uchun unga maxfiy ma’lumot qo‘ymang.',
  code: `const hash = await bcrypt.hash(password, 12);
const user = await User.create({ name, email, passwordHash: hash });
const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET,
  { expiresIn: '7d' });`,
  task: 'Faqat token egasi o‘z vazifalarini ko‘ra oladigan marshrut yozing.',
  quiz: [['Parol bazada qanday saqlanadi?', ['Ochiq matn', 'Xesh', 'Base64'], 1], ['Token yaroqsiz bo‘lsa status?', ['401', '200', '201'], 0]],
  project: 'Ro‘yxatdan o‘tishli to‘liq full-stack blog' },
];
