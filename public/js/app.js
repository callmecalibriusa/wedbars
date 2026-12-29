import { api, token } from './api.js';

const $ = (selector) => document.querySelector(selector);
// textContent ishlatiladi, shuning uchun XSS xavfi yo‘q
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
let courses = [], user = null, current = 0;
const done = (id) => user?.completed.includes(id);
const say = (text) => { $('#message').textContent = text; };

function renderPath() {
  $('#path').replaceChildren(...courses.map((c, i) => el('li', { className: done(c.id) ? 'done' : '' },
    el('button', { textContent: c.title, ariaCurrent: String(i === current), onclick: () => { current = i; render(); } }))));
  const count = courses.filter((c) => done(c.id)).length;
  $('#bar').style.width = (count / courses.length) * 100 + '%';
  $('#status').textContent = user ? user.name + ': ' + count + '/' + courses.length + ' dars tugatildi' : 'Natijani saqlash uchun tizimga kiring';
  $('#auth').hidden = Boolean(user);
  $('#logout').hidden = !user;
}

function renderLesson() {
  const c = courses[current];
  const result = el('p', { className: 'mt-2', role: 'status' });
  const quiz = el('form', {}, ...c.quiz.map((q, i) => el('fieldset', { className: 'mb-3' },
    el('legend', { className: 'fs-6', textContent: q.question }),
    ...q.options.map((option, j) => el('label', { className: 'd-block' },
      el('input', { type: 'radio', name: 'q' + i, value: j, required: true, className: 'form-check-input me-2' }), option)))),
    el('button', { className: 'btn btn-primary', textContent: 'Javoblarni tekshirish' }), result);
  quiz.onsubmit = async (event) => {
    event.preventDefault();
    const form = new FormData(quiz);
    try {
      const r = await api('/courses/' + c.id + '/quiz', { answers: c.quiz.map((_, i) => Number(form.get('q' + i))) });
      result.textContent = r.score + '/' + r.total + (r.passed ? '. Dars tugatildi!' : '. Nazariyani qayta o‘qib, yana urinib ko‘ring.');
      if (r.passed) { user = await api('/users/me'); renderPath(); }
    } catch (error) { result.textContent = error.message; }
  };
  const h = (text) => el('h3', { textContent: text });
  $('#lesson').replaceChildren(
    el('h2', { textContent: c.title }), el('p', { textContent: c.theory }),
    h('Kod namunasi'), el('pre', {}, el('code', { textContent: c.code })),
    h('Amaliy vazifa'), el('p', { textContent: c.task }),
    h('Test'), quiz,
    h('Blok mavzulari'), el('ul', {}, ...c.topics.map((t) => el('li', { textContent: t }))),
    h('Blok loyihasi'), el('p', { textContent: c.project }));
}
const render = () => { renderPath(); renderLesson(); };

async function loadUser() {
  if (!token.get()) return;
  try { user = await api('/users/me'); }
  catch (error) { if (error.status === 401) token.clear(); else throw error; }
}

$('#auth').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const data = Object.fromEntries(new FormData(event.target));
    token.set((await api('/auth/' + event.submitter.value, data)).token);
    await loadUser();
    event.target.reset();
    say('');
    render();
  } catch (error) { say(error.message); }
});
$('#logout').addEventListener('click', () => { token.clear(); user = null; render(); });

try {
  courses = await api('/courses');
  await loadUser();
  render();
} catch (error) { say(error.message); }
