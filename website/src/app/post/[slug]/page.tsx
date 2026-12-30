import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CallToAction, formatDate, PageHeader, Photo, RichText } from '@/components/elements';
import { getLabels, getPosts, getSettings, postUrl, type Post } from '@/lib/content';
import { SITE_URL } from '@/lib/squidex';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = (await getPosts()).find(x => x.slug === slug);

    return { title: post?.title, description: post?.summary };
}

export default async function PostPage({ params }: Props) {
    const { slug } = await params;
    const [posts, labels, settings] = await Promise.all([getPosts(), getLabels(), getSettings()]);

    const index = posts.findIndex(x => x.slug === slug);
    const post = posts[index];

    if (!post?.sections?.length) {
        notFound();
    }

    const url = encodeURIComponent(`${SITE_URL.replace(/\/$/, '')}/post/${post.slug}`);
    const title = encodeURIComponent(post.title);
    const shares = [
        { label: labels.shareX, url: `https://twitter.com/intent/tweet?text=${title}&url=${url}` },
        { label: labels.shareLinkedIn, url: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
        { label: labels.shareHackerNews, url: `https://news.ycombinator.com/submitlink?u=${url}&t=${title}` },
    ];

    const sibling = (label: string, other?: Post) =>
        other && (
            <Link href={postUrl(other)} className='border-base-300 rounded-box hover:border-primary block border p-4'>
                <span className='block text-sm'>{label}</span>
                <span className='text-neutral font-medium'>{other.title}</span>
            </Link>
        );

    return (
        <>
            <article>
                <PageHeader title={post.title}>
                    <nav aria-label='Breadcrumb' className='mb-4 text-sm'>
                        <Link href='/' className='link'>
                            {labels.home}
                        </Link>
                        {' / '}
                        <Link href='/blog' className='link'>
                            {labels.blog}
                        </Link>
                    </nav>
                </PageHeader>
                <div className='container-page max-w-3xl py-10'>
                    <p className='text-sm'>
                        <time dateTime={post.published}>{formatDate(post.published)}</time>
                        {post.readTime && ` · ${post.readTime}`}
                    </p>
                    <p className='text-neutral border-base-300 mt-4 mb-8 border-b pb-8 text-lg'>{post.summary}</p>
                    {post.sections.map((section, i) =>
                        section.schemaName === 'figure' ? (
                            <Photo key={i} id={section.image?.[0]} width={1400} alt={section.alt} className='rounded-box border-base-300 my-8 w-full border' />
                        ) : (
                            <RichText key={i} html={section.text} className='my-6' />
                        ),
                    )}
                    <div className='border-base-300 mt-10 flex flex-wrap items-center gap-4 border-t pt-6'>
                        <span className='font-semibold'>{labels.share}</span>
                        {shares.map(share => (
                            <Link key={share.label} href={share.url} className='link text-primary'>
                                {share.label}
                            </Link>
                        ))}
                    </div>
                    <div className='mt-8 grid gap-4 sm:grid-cols-2'>
                        {sibling(labels.previousPost, posts[index + 1])}
                        {sibling(labels.nextPost, posts[index - 1])}
                    </div>
                    <p className='mt-8'>
                        <Link href='/blog' className='link text-primary'>
                            {labels.backToBlog}
                        </Link>
                    </p>
                </div>
            </article>
            <CallToAction settings={settings} />
        </>
    );
}
