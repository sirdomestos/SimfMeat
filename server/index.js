// Сервер сайта: отдаёт собранный сайт (dist), API для админки и загруженные фото.
// Никаких внешних сервисов: данные лежат в папке server-data/ (JSON-файлы и фото).
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultContent } from '../src/data/defaults.js';
import { normalizeContent } from './content.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'server-data');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const DIST = path.join(ROOT, 'dist');
const PORT = Number(process.env.PORT) || 3000;
const SESSION_HOURS = 12;

await fs.mkdir(UPLOAD_DIR, { recursive: true });

/* ───────── Данные ───────── */

const contentFile = path.join(DATA_DIR, 'content.json');
let content;
try {
    const saved = JSON.parse(await fs.readFile(contentFile, 'utf8'));
    // Миграция: у уже сохранённых категорий нет полей cooking/description — берём стартовые.
    // Если ключ есть (даже пустой), значит его правили в админке, и мы его не трогаем.
    let migrated = false;
    for (const def of defaultContent.products.categories) {
        const cat = saved.products?.categories?.find((c) => c.id === def.id);
        if (!cat) continue;
        for (const key of ['cooking', 'description']) {
            if (!(key in cat)) { cat[key] = def[key]; migrated = true; }
        }
    }
    // Миграция: тестовые подробности для товаров, у которых ничего не заполнено.
    // Ключ demo есть у всех уже сохранённых после этой версии товаров — их не трогаем.
    const DETAILS = ['weight', 'composition', 'kcal', 'protein', 'fat', 'carbs', 'cooking', 'price', 'description'];
    for (const def of defaultContent.products.categories) {
        const cat = saved.products?.categories?.find((c) => c.id === def.id);
        for (const defItem of def.items) {
            const item = cat?.items?.find((x) => String(x.id) === String(defItem.id));
            if (!item || 'demo' in item || DETAILS.some((key) => item[key])) continue;
            for (const key of [...DETAILS, 'demo']) item[key] = defItem[key];
            migrated = true;
        }
    }
    content = normalizeContent(saved);
    if (migrated) await fs.writeFile(contentFile, JSON.stringify(content, null, 2));
} catch {
    content = normalizeContent(defaultContent);
    await fs.writeFile(contentFile, JSON.stringify(content, null, 2));
}

// Запись «через временный файл», чтобы при сбое не получить половину файла
async function writeJson(file, data) {
    const tmp = `${file}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(data, null, 2));
    await fs.rename(tmp, file);
}

/* ───────── Пароль и сессии ───────── */

const hashPassword = (password, saltHex) =>
    crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), 64).toString('hex');

const adminFile = path.join(DATA_DIR, 'admin.json');
let admin;
try {
    admin = JSON.parse(await fs.readFile(adminFile, 'utf8'));
} catch {
    const username = process.env.ADMIN_USER || 'admin';
    const generated = !process.env.ADMIN_PASSWORD;
    const password = process.env.ADMIN_PASSWORD || crypto.randomBytes(9).toString('base64url');
    const salt = crypto.randomBytes(16).toString('hex');
    admin = { username, salt, hash: hashPassword(password, salt) };
    await writeJson(adminFile, admin);
    console.log('\n──────────────── Доступ в админку ────────────────');
    console.log(`  Логин:  ${username}`);
    console.log(`  Пароль: ${generated ? password : '(из переменной ADMIN_PASSWORD)'}`);
    if (generated) console.log('  Запишите пароль: он показан один раз. Сменить можно в админке.');
    console.log('───────────────────────────────────────────────────\n');
}

const secretFile = path.join(DATA_DIR, 'secret.key');
let secret;
try {
    secret = await fs.readFile(secretFile, 'utf8');
} catch {
    secret = crypto.randomBytes(32).toString('hex');
    await fs.writeFile(secretFile, secret, { mode: 0o600 });
}

const sign = (payload) => crypto.createHmac('sha256', secret).update(payload).digest('base64url');

// Метка пароля в токене: после смены пароля все старые сессии перестают работать
const passwordStamp = () => admin.hash.slice(0, 12);

function makeToken() {
    const payload = Buffer.from(JSON.stringify({
        u: admin.username,
        v: passwordStamp(),
        exp: Date.now() + SESSION_HOURS * 3600 * 1000,
    })).toString('base64url');
    return `${payload}.${sign(payload)}`;
}

function readToken(token) {
    if (typeof token !== 'string') return null;
    const [payload, sig] = token.split('.');
    if (!payload || !sig) return null;
    const expected = Buffer.from(sign(payload));
    const given = Buffer.from(sig);
    if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) return null;
    try {
        const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
        if (data.exp < Date.now() || data.u !== admin.username || data.v !== passwordStamp()) return null;
        return data;
    } catch {
        return null;
    }
}

function getCookie(req, name) {
    const header = req.headers.cookie || '';
    for (const part of header.split(';')) {
        const [k, ...v] = part.trim().split('=');
        if (k === name) return decodeURIComponent(v.join('='));
    }
    return null;
}

function setSession(req, res, token, maxAgeSec) {
    const secure = req.secure || req.headers['x-forwarded-proto'] === 'https';
    res.setHeader('Set-Cookie',
        `sid=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAgeSec}${secure ? '; Secure' : ''}`);
}

function requireAuth(req, res, next) {
    if (!readToken(getCookie(req, 'sid'))) return res.status(401).json({ error: 'Требуется вход' });
    // Доп. защита от CSRF к SameSite=Strict: изменяющие запросы только со своим заголовком
    if (req.method !== 'GET' && req.headers['x-requested-with'] !== 'admin') {
        return res.status(403).json({ error: 'Запрещено' });
    }
    next();
}

// Защита от подбора пароля: 5 неудач с одного адреса — блокировка на 15 минут
const attempts = new Map();
const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;

/* ───────── Приложение ───────── */

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 'loopback');

app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'same-origin');
    if (req.path.startsWith('/admin') || req.path.startsWith('/api')) {
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    }
    next();
});

const json = express.json({ limit: '1mb' });

// Публичное содержимое сайта
app.get('/api/content', (req, res) => {
    res.setHeader('Cache-Control', 'no-cache');
    res.json(content);
});

app.post('/api/login', json, async (req, res) => {
    const ip = req.ip;
    const entry = attempts.get(ip) || { count: 0, until: 0 };
    if (entry.until > Date.now()) {
        return res.status(429).json({ error: 'Слишком много попыток. Попробуйте через 15 минут.' });
    }

    const { username, password } = req.body || {};
    let ok = false;
    if (typeof username === 'string' && typeof password === 'string' && password.length < 200) {
        const given = Buffer.from(hashPassword(password, admin.salt));
        const real = Buffer.from(admin.hash);
        ok = given.length === real.length && crypto.timingSafeEqual(given, real) && username === admin.username;
    }

    if (!ok) {
        entry.count += 1;
        if (entry.count >= MAX_ATTEMPTS) { entry.until = Date.now() + LOCK_MS; entry.count = 0; }
        attempts.set(ip, entry);
        await new Promise((r) => setTimeout(r, 500));
        return res.status(401).json({ error: 'Неверный логин или пароль' });
    }

    attempts.delete(ip);
    setSession(req, res, makeToken(), SESSION_HOURS * 3600);
    res.json({ ok: true, username: admin.username });
});

app.post('/api/logout', (req, res) => {
    setSession(req, res, '', 0);
    res.json({ ok: true });
});

app.get('/api/me', requireAuth, (req, res) => res.json({ username: admin.username }));

app.put('/api/content', requireAuth, json, async (req, res) => {
    let next;
    try {
        next = normalizeContent(req.body);
    } catch (e) {
        return res.status(400).json({ error: e.message });
    }
    // Предыдущая версия сохраняется как резервная копия
    try { await fs.copyFile(contentFile, path.join(DATA_DIR, 'content.prev.json')); } catch { /* первой копии нет */ }
    await writeJson(contentFile, next);
    content = next;
    res.json(content);
});

app.post('/api/password', requireAuth, json, async (req, res) => {
    const { current, next } = req.body || {};
    if (typeof current !== 'string' || typeof next !== 'string') {
        return res.status(400).json({ error: 'Неверный запрос' });
    }
    if (next.length < 8 || next.length > 200) {
        return res.status(400).json({ error: 'Новый пароль: от 8 символов' });
    }
    const given = Buffer.from(hashPassword(current, admin.salt));
    const real = Buffer.from(admin.hash);
    if (given.length !== real.length || !crypto.timingSafeEqual(given, real)) {
        return res.status(401).json({ error: 'Текущий пароль неверен' });
    }
    const salt = crypto.randomBytes(16).toString('hex');
    admin = { ...admin, salt, hash: hashPassword(next, salt) };
    await writeJson(adminFile, admin);
    setSession(req, res, makeToken(), SESSION_HOURS * 3600); // текущая сессия остаётся
    res.json({ ok: true });
});

// Загрузка фото: тело запроса — сам файл. Тип проверяется по первым байтам, а не по заголовку.
function detectImage(buf) {
    if (buf.length > 12 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
    if (buf.length > 12 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
    if (buf.length > 12 && buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP') return 'webp';
    return null;
}

app.post('/api/upload', requireAuth,
    express.raw({ type: ['image/jpeg', 'image/png', 'image/webp'], limit: '10mb' }),
    async (req, res) => {
        const ext = Buffer.isBuffer(req.body) ? detectImage(req.body) : null;
        if (!ext) return res.status(400).json({ error: 'Нужен файл JPG, PNG или WEBP до 10 МБ' });
        const name = `${crypto.randomBytes(10).toString('hex')}.${ext}`;
        await fs.writeFile(path.join(UPLOAD_DIR, name), req.body);
        res.json({ path: `/uploads/${name}` });
    });

app.use('/api', (req, res) => res.status(404).json({ error: 'Не найдено' }));

// Фото и сам сайт
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '30d', immutable: true }));

if (existsSync(DIST)) {
    // Страницы собраны как папки (products/index.html): /products → /products/
    app.use(express.static(DIST, { maxAge: '1h' }));
    // Хэшированные файлы сборки можно кэшировать надолго
    app.use('/assets', express.static(path.join(DIST, 'assets'), { maxAge: '365d', immutable: true }));
    // Остальное — пустая оболочка приложения (404.html): для клиентских страниц это 200,
    // для несуществующих адресов — честный 404, а не «главная под видом любой страницы»
    const CLIENT_ONLY = /^\/(admin|business|skeleton)(\/|$)/;
    app.get(/.*/, (req, res) =>
        res.status(CLIENT_ONLY.test(req.path) ? 200 : 404).sendFile(path.join(DIST, '404.html')));
} else {
    app.get('/', (req, res) =>
        res.status(503).send('Сайт ещё не собран. Выполните: npm run build'));
}

// Ошибки не должны выдавать подробности наружу
app.use((err, req, res, next) => {
    void next;
    if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Слишком большой запрос' });
    console.error(err);
    res.status(500).json({ error: 'Ошибка сервера' });
});

app.listen(PORT, () => console.log(`Сайт:    http://localhost:${PORT}\nАдминка: http://localhost:${PORT}/admin`));
