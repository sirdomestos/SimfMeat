const BASE = import.meta.env.BASE_URL;

async function request(path, options = {}) {
    const res = await fetch(`${BASE}api/${path}`, {
        credentials: 'same-origin',
        ...options,
        // Свой заголовок нужен серверу как защита от подделки запросов с чужих сайтов
        headers: { 'x-requested-with': 'admin', ...(options.headers || {}) },
    });

    let data = null;
    try { data = await res.json(); } catch { /* тело не JSON */ }

    if (!res.ok) {
        const error = new Error(data?.error || `Ошибка запроса (${res.status})`);
        error.status = res.status;
        throw error;
    }
    return data;
}

const jsonBody = (method, body) => ({
    method,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
});

export const api = {
    me: () => request('me'),
    login: (username, password) => request('login', jsonBody('POST', { username, password })),
    logout: () => request('logout', { method: 'POST' }),
    content: () => request('content'),
    save: (content) => request('content', jsonBody('PUT', content)),
    changePassword: (current, next) => request('password', jsonBody('POST', { current, next })),
    upload: (blob) => request('upload', {
        method: 'POST',
        headers: { 'content-type': blob.type },
        body: blob,
    }),
};

// Фото уменьшается и сжимается в браузере до загрузки: быстрее грузится и не забивает диск
export async function resizeImage(file, max = 1000) {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; // у PNG с прозрачностью фон станет белым
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    return new Promise((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Не удалось обработать фото'))), 'image/jpeg', 0.82));
}

export const imageUrl = (path) =>
    path && path.startsWith('/') ? BASE + path.slice(1) : path;

export const uid = () => Math.random().toString(36).slice(2, 10);

// Перестановка и удаление в массиве без мутации исходного
export function moveItem(list, index, delta) {
    const to = index + delta;
    if (to < 0 || to >= list.length) return list;
    const copy = [...list];
    [copy[index], copy[to]] = [copy[to], copy[index]];
    return copy;
}
