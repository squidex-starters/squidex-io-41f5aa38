import Link from 'next/link';
import { postUrl, type Post, type Testimonial } from '@/lib/content';
import { formatDate, Photo } from './elements';

export function PostCard({ post }: { post: Post }) {
    return (
        <article className='relative flex flex-col gap-3'>
            <h3 className='text-2xl'>
                <Link href={postUrl(post)} className='hover:text-primary after:absolute after:inset-0'>
                    {post.title}
                </Link>
            </h3>
            <p className='leading-relaxed'>{post.summary}</p>
            <time dateTime={post.published} className='text-sm'>
                {formatDate(post.published)}
            </time>
        </article>
    );
}

function Logo({ testimonial }: { testimonial: Testimonial }) {
    return <Photo id={testimonial.logo?.[0]} width={340} alt={testimonial.company} className='h-8 w-auto max-w-44 object-contain' />;
}

export function Quote({ testimonial }: { testimonial: Testimonial }) {
    return (
        <figure className='border-base-300 bg-base-100 rounded-box mb-6 break-inside-avoid border p-6 shadow-sm'>
            <span className='text-primary font-serif text-6xl leading-none' aria-hidden='true'>
                “
            </span>
            <blockquote className='leading-relaxed whitespace-pre-line'>{testimonial.text}</blockquote>
            <figcaption className='mt-6 flex flex-wrap items-center gap-4'>
                <Photo id={testimonial.photo?.[0]} width={120} className='size-14 rounded-full object-cover' />
                <span className='text-primary grow font-semibold'>
                    {testimonial.name}
                    {testimonial.company && `, ${testimonial.company}`}
                </span>
                {testimonial.companyUrl ? (
                    <Link href={testimonial.companyUrl}>
                        <Logo testimonial={testimonial} />
                    </Link>
                ) : (
                    <Logo testimonial={testimonial} />
                )}
            </figcaption>
        </figure>
    );
}
