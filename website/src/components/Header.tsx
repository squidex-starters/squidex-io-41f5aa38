'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import type { Settings } from '@/lib/content';

export function Header({ settings, logo }: { settings: Settings; logo?: string }) {
    const pathname = usePathname();
    const menu = useRef<HTMLDetailsElement>(null);

    useEffect(() => {
        if (menu.current) {
            menu.current.open = false;
        }
    }, [pathname]);

    const items = settings.menu?.map(link => (
        <li key={link.url}>
            <Link href={link.url} aria-current={pathname === link.url ? 'page' : undefined}>
                {link.label}
            </Link>
        </li>
    ));

    const buttons = settings.buttons?.map(button => (
        <Link
            key={button.label}
            href={button.url}
            className={`btn btn-sm rounded-full uppercase ${button.style === 'secondary' ? 'btn-secondary' : 'btn-accent'}`}
        >
            {button.label}
        </Link>
    ));

    return (
        <header className='bg-base-100 border-base-300 sticky top-0 z-30 border-b'>
            <div className='container-page flex items-center justify-between gap-4 py-3'>
                <Link href='/' className='text-neutral font-display flex items-center gap-2 text-2xl font-semibold lowercase'>
                    {logo && <img src={logo} alt='' className='h-9 w-auto' />}
                    {settings.name}
                </Link>
                <nav aria-label='Main' className='ml-auto hidden lg:block'>
                    <ul className='menu menu-horizontal text-sm font-medium'>{items}</ul>
                </nav>
                <div className='hidden gap-2 lg:flex'>{buttons}</div>
                <details className='dropdown dropdown-end lg:hidden' ref={menu}>
                    <summary className='btn btn-ghost btn-square' aria-label='Menu'>
                        <svg viewBox='0 0 24 24' className='size-6 stroke-current stroke-2' aria-hidden='true'>
                            <path d='M4 7h16M4 12h16M4 17h16' />
                        </svg>
                    </summary>
                    <nav aria-label='Mobile' className='dropdown-content bg-base-100 rounded-box w-64 p-3 shadow-lg'>
                        <ul className='menu w-full text-base'>{items}</ul>
                        <div className='flex flex-wrap gap-2 px-3 pt-2'>{buttons}</div>
                    </nav>
                </details>
            </div>
        </header>
    );
}
