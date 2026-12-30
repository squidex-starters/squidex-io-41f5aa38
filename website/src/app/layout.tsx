import '@fontsource-variable/lexend';
import '@fontsource-variable/roboto';
import './globals.css';

import type { Metadata } from 'next';
import Link from 'next/link';
import { Photo } from '@/components/elements';
import { Header } from '@/components/Header';
import type { Link as LinkData } from '@/lib/content';
import { getSettings } from '@/lib/content';
import { getImageUrl } from '@/lib/images';
import { SITE_URL } from '@/lib/squidex';

export async function generateMetadata(): Promise<Metadata> {
    const { name } = await getSettings();

    return {
        metadataBase: new URL(SITE_URL),
        title: { default: name, template: `%s | ${name}` },
        robots: { index: !process.env.IS_PREVIEW },
    };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
    const settings = await getSettings();
    const logo = settings.logo?.[0];

    const groups = Object.entries(Object.groupBy(settings.footer ?? [], x => x.group || '')) as [string, LinkData[]][];

    return (
        <html lang='en' data-theme='site'>
            <body className='flex min-h-screen flex-col'>
                <a href='#content' className='btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50'>
                    Skip to content
                </a>
                <Header settings={settings} logo={logo && getImageUrl(logo, 100)} />
                <main id='content' className='grow'>
                    {children}
                </main>
                <footer className='border-base-300 border-t'>
                    <div className='border-base-300 border-b'>
                        <div className='container-page flex flex-wrap items-center justify-between gap-6 py-10'>
                            <h2 className='text-sm tracking-[0.4em] uppercase'>{settings.communityLabel}</h2>
                            <ul className='flex flex-wrap items-center gap-8'>
                                {settings.community?.map(link => (
                                    <li key={link.url}>
                                        <Link href={link.url}>
                                            {link.image?.[0] ? (
                                                <Photo id={link.image[0]} width={280} alt={link.label} className='h-8 w-auto' />
                                            ) : (
                                                link.label
                                            )}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className='container-page grid grid-cols-2 gap-10 py-14 md:grid-cols-[repeat(4,1fr)_auto]'>
                        {groups.map(([group, links]) => (
                            <nav key={group} aria-label={group || 'Footer'}>
                                <h2 className='mb-4 font-semibold uppercase'>{group}</h2>
                                <ul className='grid gap-3 text-sm'>
                                    {links.map(link => (
                                        <li key={link.url}>
                                            <Link href={link.url} className='link link-hover'>
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        ))}
                        <Photo id={logo} width={100} className='h-16 w-auto' />
                    </div>
                </footer>
            </body>
        </html>
    );
}
