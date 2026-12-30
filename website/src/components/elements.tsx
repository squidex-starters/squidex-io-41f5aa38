import Link from 'next/link';
import sanitizeHtml from 'sanitize-html';
import type { Button as ButtonData, Settings } from '@/lib/content';
import { getImageUrl } from '@/lib/images';
import { BASE_PATH } from '@/lib/squidex';

export function Buttons({ buttons = [], className = '' }: { buttons?: ButtonData[]; className?: string }) {
    return (
        <div className={`flex flex-wrap items-center gap-4 ${className}`}>
            {buttons.map(button => (
                <Link
                    key={button.label}
                    href={button.url}
                    className={button.style === 'secondary' ? 'link text-neutral font-medium underline-offset-8' : 'btn btn-accent btn-lg rounded-full'}
                >
                    {button.label}
                </Link>
            ))}
        </div>
    );
}

export function Check({ off }: { off?: boolean }) {
    return (
        <svg viewBox='0 0 24 24' className={`mt-1 size-4 shrink-0 fill-none stroke-2 ${off ? 'stroke-current' : 'stroke-primary'}`} aria-hidden='true'>
            <path d={off ? 'M6 6l12 12M18 6 6 18' : 'm4 12 5 5L20 6'} />
        </svg>
    );
}

export function CheckList({ points, excluded, className = '' }: { points?: string[]; excluded?: string[]; className?: string }) {
    return (
        <ul className={`grid content-start gap-2 ${className}`}>
            {points?.map(point => (
                <li key={point} className='flex gap-2'>
                    <Check />
                    {point}
                </li>
            ))}
            {excluded?.map(point => (
                <li key={point} className='flex gap-2'>
                    <Check off />
                    <s>{point}</s>
                    <span className='sr-only'>(not included)</span>
                </li>
            ))}
        </ul>
    );
}

export function Badge({ children }: { children?: React.ReactNode }) {
    return children ? <span className='badge badge-primary badge-sm font-semibold'>{children}</span> : null;
}

export function Photo({ id, alt = '', className = '', width = 800 }: { id?: string; alt?: string; className?: string; width?: number }) {
    if (!id) {
        return null;
    }

    return <img src={getImageUrl(id, width)} alt={alt} loading='lazy' className={className} />;
}

export function RichText({ html, className = '' }: { html: string; className?: string }) {
    const safeHtml = sanitizeHtml(html, {
        transformTags: {
            a: (tagName, { href, ...attributes }) => ({
                tagName,
                attribs: { ...attributes, href: /^\/(?!\/)/.test(href) ? BASE_PATH + href : href },
            }),
        },
    })
        // Wide tables and code can be scrolled on phones, also with the keyboard.
        .replace(/<table>/g, '<div class="table-scroll" tabindex="0"><table>')
        .replace(/<\/table>/g, '</table></div>')
        .replace(/<pre>/g, '<pre tabindex="0">');

    return <div className={`prose max-w-none ${className}`} dangerouslySetInnerHTML={{ __html: safeHtml }} />;
}

export function CallToAction({ settings }: { settings: Settings }) {
    if (!settings.ctaTitle) {
        return null;
    }

    return (
        <section className='bg-base-200'>
            <div className='container-page flex flex-col items-center gap-4 py-16 text-center'>
                <h2 className='text-3xl'>{settings.ctaTitle}</h2>
                <p>{settings.ctaText}</p>
                {settings.ctaUrl && (
                    <Link href={settings.ctaUrl} className='btn btn-accent btn-lg mt-2 rounded-full'>
                        {settings.ctaLabel}
                    </Link>
                )}
            </div>
        </section>
    );
}

export function PageHeader({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
    return (
        <div className='bg-primary text-primary-content'>
            <div className='container-page py-12'>
                {children}
                <h1 className='text-3xl sm:text-4xl'>{title}</h1>
                {text && <p className='mt-3 text-lg'>{text}</p>}
            </div>
        </div>
    );
}

export function formatDate(value: string) {
    return new Date(value).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC' });
}
