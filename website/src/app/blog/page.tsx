import type { Metadata } from 'next';
import Link from 'next/link';
import { PostCard } from '@/components/cards';
import { CallToAction, formatDate, PageHeader } from '@/components/elements';
import { getLabels, getPosts, getSettings } from '@/lib/content';

export async function generateMetadata(): Promise<Metadata> {
    const labels = await getLabels();

    return { title: labels.blogTitle, description: labels.blogDescription };
}

export default async function BlogPage() {
    const [posts, labels, settings] = await Promise.all([getPosts(), getLabels(), getSettings()]);

    const years = [...new Set(posts.map(x => x.published.slice(0, 4)))];

    return (
        <>
            <PageHeader title={labels.blogTitle} />
            <div className='container-page max-w-3xl py-12'>
                {posts[0] && (
                    <p className='mb-8 text-sm'>
                        {labels.blogUpdated} <time dateTime={posts[0].published}>{formatDate(posts[0].published)}</time>
                    </p>
                )}
                {years.map(year => (
                    <section key={year} className='mb-12'>
                        <h2 className='mb-8 text-5xl font-light'>{year}</h2>
                        <div className='divide-base-300 grid divide-y'>
                            {posts
                                .filter(x => x.published.startsWith(year))
                                .map(post => (
                                    <div key={post.id} className='py-6'>
                                        <PostCard post={post} />
                                    </div>
                                ))}
                        </div>
                    </section>
                ))}
                <Link href='https://squidex.io/blog/2' className='btn btn-secondary rounded-full'>
                    {labels.blogNext}
                </Link>
            </div>
            <CallToAction settings={settings} />
        </>
    );
}
