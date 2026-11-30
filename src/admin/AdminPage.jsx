import { useEffect, useState } from 'react';
import Seo from '../components/Seo';
import { api } from './api';
import ProductsEditor from './ProductsEditor';
import { NewsEditor, TextsEditor, ContactsEditor } from './TextEditors';
import { Field, Section } from './Controls';
import './admin.css';

const TABS = [
    ['products', 'Товары'],
    ['news', 'Новости'],
    ['texts', 'Тексты'],
    ['contacts', 'Контакты'],
    ['security', 'Пароль'],
];

function Login({ onDone, notice }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(notice || '');
    const [busy, setBusy] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
            await api.login(username, password);
            onDone();
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    };

    return (
        <form className="adm-login" onSubmit={submit}>
            <h1>Вход в админку</h1>
            <Field label="Логин">
                <input className="adm-input" value={username} autoComplete="username" autoFocus
                    onChange={(e) => setUsername(e.target.value)} />
            </Field>
            <Field label="Пароль">
                <input className="adm-input" type="password" value={password} autoComplete="current-password"
                    onChange={(e) => setPassword(e.target.value)} />
            </Field>
            {error && <p className="adm-error">{error}</p>}
            <button className="adm-btn adm-btn-primary" disabled={busy || !username || !password}>
                {busy ? 'Входим…' : 'Войти'}
            </button>
        </form>
    );
}

function PasswordForm() {
    const [current, setCurrent] = useState('');
    const [next, setNext] = useState('');
    const [repeat, setRepeat] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        if (next !== repeat) return setError('Новые пароли не совпадают');
        try {
            await api.changePassword(current, next);
            setMessage('Пароль изменён. На других устройствах потребуется войти заново.');
            setCurrent(''); setNext(''); setRepeat('');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <Section title="Смена пароля" hint="Не короче 8 символов.">
            <form className="adm-form" onSubmit={submit}>
                <Field label="Текущий пароль">
                    <input className="adm-input" type="password" autoComplete="current-password"
                        value={current} onChange={(e) => setCurrent(e.target.value)} />
                </Field>
                <Field label="Новый пароль">
                    <input className="adm-input" type="password" autoComplete="new-password"
                        value={next} onChange={(e) => setNext(e.target.value)} />
                </Field>
                <Field label="Повторите новый пароль">
                    <input className="adm-input" type="password" autoComplete="new-password"
                        value={repeat} onChange={(e) => setRepeat(e.target.value)} />
                </Field>
                {error && <p className="adm-error">{error}</p>}
                {message && <p className="adm-ok">{message}</p>}
                <button className="adm-btn adm-btn-primary" disabled={!current || !next || !repeat}>Сменить пароль</button>
            </form>
        </Section>
    );
}

export default function AdminPage() {
    const [status, setStatus] = useState('loading'); // loading | login | offline | ready
    const [loginNotice, setLoginNotice] = useState('');
    const [draft, setDraft] = useState(null);
    const [saved, setSaved] = useState('');
    const [tab, setTab] = useState('products');
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const load = async () => {
        setStatus('loading');
        try {
            await api.me();
            const content = await api.content();
            setDraft(content);
            setSaved(JSON.stringify(content));
            setStatus('ready');
        } catch (e) {
            // 401 — просто нужно войти; остальное — сервера нет или он недоступен
            setStatus(e.status === 401 ? 'login' : 'offline');
        }
    };

    useEffect(() => { load(); }, []);

    const dirty = draft !== null && JSON.stringify(draft) !== saved;

    // Предупреждаем, если закрывают вкладку с несохранёнными правками
    useEffect(() => {
        if (!dirty) return;
        const handler = (e) => { e.preventDefault(); e.returnValue = ''; };
        window.addEventListener('beforeunload', handler);
        return () => window.removeEventListener('beforeunload', handler);
    }, [dirty]);

    const change = (mutate) => setDraft((d) => {
        const copy = structuredClone(d);
        mutate(copy);
        return copy;
    });

    const save = async () => {
        setSaving(true);
        setMessage({ type: '', text: '' });
        try {
            const fresh = await api.save(draft);
            setDraft(fresh);
            setSaved(JSON.stringify(fresh));
            setMessage({ type: 'ok', text: 'Сохранено. Изменения уже на сайте.' });
        } catch (e) {
            if (e.status === 401) {
                setLoginNotice('Сессия истекла. Войдите снова, правки не потеряны.');
                setStatus('login');
            } else {
                setMessage({ type: 'error', text: e.message });
            }
        } finally {
            setSaving(false);
        }
    };

    const logout = async () => {
        if (dirty && !window.confirm('Есть несохранённые правки. Всё равно выйти?')) return;
        try { await api.logout(); } catch { /* всё равно выходим */ }
        setDraft(null);
        setLoginNotice('');
        setStatus('login');
    };

    return (
        <div className="adm">
            <Seo title="Админка" description="Управление сайтом" path="/admin" noindex />

            {status === 'loading' && <p className="adm-center">Загрузка…</p>}

            {status === 'offline' && (
                <div className="adm-center">
                    <h1>Сервер недоступен</h1>
                    <p>Админка работает только вместе с сервером сайта. Запустите его командой <code>npm start</code>.</p>
                </div>
            )}

            {status === 'login' && (
                <Login notice={loginNotice} onDone={async () => {
                    // Если правки были при истёкшей сессии — не затираем их загрузкой с сервера
                    if (draft) { setStatus('ready'); setLoginNotice(''); } else load();
                }} />
            )}

            {status === 'ready' && draft && (
                <>
                    <header className="adm-top">
                        <strong>Админка сайта</strong>
                        <nav className="adm-tabs">
                            {TABS.map(([key, name]) => (
                                <button key={key} type="button" className={tab === key ? 'active' : ''}
                                    onClick={() => setTab(key)}>{name}</button>
                            ))}
                        </nav>
                        <div className="adm-top-actions">
                            <a href="/" target="_blank" rel="noreferrer">Открыть сайт ↗</a>
                            <button type="button" className="adm-btn adm-btn-ghost" onClick={logout}>Выйти</button>
                        </div>
                    </header>

                    <main className="adm-main">
                        {tab === 'products' && <ProductsEditor draft={draft} change={change} />}
                        {tab === 'news' && <NewsEditor draft={draft} change={change} />}
                        {tab === 'texts' && <TextsEditor draft={draft} change={change} />}
                        {tab === 'contacts' && <ContactsEditor draft={draft} change={change} />}
                        {tab === 'security' && <PasswordForm />}
                    </main>

                    <footer className="adm-savebar">
                        <span className={message.type === 'error' ? 'adm-error' : message.type === 'ok' ? 'adm-ok' : ''}>
                            {message.text || (dirty ? 'Есть несохранённые изменения' : 'Все изменения сохранены')}
                        </span>
                        <button type="button" className="adm-btn adm-btn-primary" onClick={save} disabled={!dirty || saving}>
                            {saving ? 'Сохраняем…' : 'Сохранить'}
                        </button>
                    </footer>
                </>
            )}
        </div>
    );
}
