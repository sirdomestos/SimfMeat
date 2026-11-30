// React 19 сам переносит <title>, <meta> и <link> из компонента в <head>,
// поэтому у каждой страницы получается свой заголовок и описание.
// eslint-disable-next-line no-undef
const SITE_URL = __SITE_URL__;

export default function Seo({ title, description, path = '/', noindex = false }) {
    const url = `${SITE_URL}${path}`;

    return (
        <>
            <title>{title}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={url} />
            <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />

            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
        </>
    );
}
