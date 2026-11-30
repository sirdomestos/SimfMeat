import { useContent } from '../content/ContentContext';

// eslint-disable-next-line no-undef
const SITE_URL = __SITE_URL__;

// Разметка для поисковиков: кто мы, где находимся, как связаться.
// Берётся из тех же данных, что и страница «Контакты», поэтому правки в админке попадают и сюда.
export default function OrgJsonLd() {
    const { contacts } = useContent();

    const data = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Симферопольский мясокомбинат',
        alternateName: 'СМК',
        url: `${SITE_URL}/`,
        ...(contacts.phones.length && { telephone: contacts.phones.map((p) => p.replace(/[^\d+]/g, '')) }),
        ...(contacts.emails[0] && { email: contacts.emails[0] }),
        ...(contacts.address && {
            address: {
                '@type': 'PostalAddress',
                streetAddress: contacts.address,
                addressRegion: 'Республика Крым',
                addressCountry: 'RU',
            },
        }),
    };

    return (
        <script
            type="application/ld+json"
            // `<` экранируем, чтобы данные не могли закрыть тег script
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    );
}
