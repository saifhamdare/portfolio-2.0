import type { Metadata } from 'next';

export const siteUrl = new URL('https://saifhamdare-portfolio.netlify.app');
export const siteName = 'Saif Hamdare';
export const pagePaths = ['/', '/about', '/portfolio', '/contact'] as const;
type PagePath = (typeof pagePaths)[number];

const pages: Record<PagePath, { title: string; description: string }> = {
    '/': {
        title: 'Saif Hamdare | Frontend Engineer',
        description: 'Saif Hamdare is a frontend engineer with 4+ years of experience building enterprise web applications with React, TypeScript, and Next.js.',
    },
    '/about': {
        title: 'About Saif Hamdare | Frontend Engineering Experience',
        description: 'Explore Saif Hamdare’s frontend engineering experience at CRISIL, Riggle, and ImpactGuru, along with his technical skills and education.',
    },
    '/portfolio': {
        title: 'Projects | Saif Hamdare, Frontend Engineer',
        description: 'Explore Saif Hamdare’s frontend work on Riggle, ImpactGuru, CarePal Secure, and PolicyGuru, with screenshots and project details.',
    },
    '/contact': {
        title: 'Contact | Saif Hamdare, Frontend Engineer',
        description: 'Contact Saif Hamdare about frontend engineering, or connect through LinkedIn and GitHub.',
    },
};

export function pageMetadata(path: PagePath): Metadata {
    const { title, description } = pages[path];
    const image = { url: new URL('/small1.png', siteUrl), alt: 'Saif Hamdare' };

    return {
        title,
        description,
        alternates: { canonical: new URL(path, siteUrl) },
        openGraph: {
            title,
            description,
            url: new URL(path, siteUrl),
            siteName,
            type: 'website',
            images: [image],
        },
        twitter: {
            card: 'summary',
            title,
            description,
            images: [image],
        },
    };
}
