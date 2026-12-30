import Link from 'next/link';
import type { Section, TopicItem } from '@/lib/content';
import { getComparisons, getFaqs, getPlans, getPosts, getSettings, getTestimonials } from '@/lib/content';
import { PostCard, Quote } from './cards';
import { Badge, Buttons, Check, CheckList, PageHeader, Photo, RichText } from './elements';

export function Sections({ sections = [] }: { sections?: Section[] }) {
    const topics = sections.flatMap(x => (x.schemaName === 'topic' ? [x] : []));
    const render = (list: Section[]) => list.map((section, index) => <SectionView key={index} section={section} />);

    if (topics.length === 0) {
        return render(sections);
    }

    // Pages with topics have a side navigation, like a documentation.
    return (
        <>
            {render(sections.filter(x => x.schemaName !== 'topic'))}
            <div className='container-page grid gap-10 py-12 lg:grid-cols-[14rem_1fr] lg:gap-16'>
                <nav aria-label='Topics'>
                    <ul className='flex flex-wrap gap-2 lg:sticky lg:top-24 lg:block'>
                        {topics.map(topic => (
                            <li key={topic.anchor} className='border-base-300 lg:border-b'>
                                <a href={`#${topic.anchor}`} className='hover:text-primary rounded-field bg-base-200 block px-3 py-2 lg:bg-transparent lg:px-0'>
                                    {topic.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className='grid min-w-0 gap-16'>{render(topics)}</div>
            </div>
        </>
    );
}

async function SectionView({ section }: { section: Section }) {
    switch (section.schemaName) {
        case 'hero':
            return (
                <section className='from-base-100 to-base-200 bg-linear-to-b'>
                    <div className='container-page section flex flex-col items-center text-center'>
                        {section.eyebrow && (
                            <p className='bg-base-200 mb-6 flex items-center gap-3 rounded-full px-4 py-1 text-sm font-medium'>
                                <Badge>{section.badge}</Badge>
                                {section.eyebrow}
                            </p>
                        )}
                        <h1 className='text-4xl sm:text-5xl'>
                            {section.title} <Highlight>{section.highlight}</Highlight> {section.titleAfter}
                            <span className='block'>
                                {section.titleSecond} <Highlight>{section.highlightSecond}</Highlight>
                            </span>
                        </h1>
                        <div className='text-neutral mt-8 text-lg leading-loose'>
                            {section.lines?.map(line => <p key={line}>{line}</p>)}
                        </div>
                        <Buttons buttons={section.buttons} className='mt-8 justify-center gap-8' />
                        <ul className='mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 font-semibold'>
                            {section.points?.map(point => (
                                <li key={point} className='flex gap-2'>
                                    <Check />
                                    {point}
                                </li>
                            ))}
                        </ul>
                        {section.screenshot?.[0] && (
                            <figure className='rounded-box border-base-300 bg-base-300 mt-14 w-full max-w-4xl border-8 shadow-2xl'>
                                <figcaption className='bg-base-200 flex items-center gap-2 px-3 py-2 text-xs'>
                                    {['bg-error', 'bg-warning', 'bg-success'].map(color => (
                                        <span key={color} className={`size-2.5 rounded-full ${color}`} aria-hidden='true' />
                                    ))}
                                    <span className='bg-base-100 mx-auto truncate rounded-full px-10 py-0.5'>{section.screenshotUrl}</span>
                                </figcaption>
                                <Photo id={section.screenshot[0]} width={1200} alt={section.screenshotAlt} className='w-full' />
                            </figure>
                        )}
                    </div>
                </section>
            );
        case 'page-header':
            return <PageHeader title={section.title} text={section.text} />;
        case 'steps':
            return (
                <section className='bg-primary text-primary-content'>
                    <div className='container-page section max-w-5xl'>
                        <h2 className='title-large text-primary-content text-center'>{section.title}</h2>
                        <p className='mt-3 text-center'>{section.text}</p>
                        <div className='bg-base-100 text-base-content rounded-box mt-10 grid gap-8 p-6 shadow-xl md:grid-cols-2 md:p-10'>
                            <div>
                                <h3 className='mb-4 text-xl'>{section.stepsTitle}</h3>
                                <p className='mb-4'>{section.stepsText}</p>
                                <CheckList points={section.steps} />
                                {section.buttonUrl && (
                                    <Link href={section.buttonUrl} className='btn btn-accent mt-6 rounded-full'>
                                        {section.buttonLabel}
                                    </Link>
                                )}
                            </div>
                            <div>
                                {section.details?.map(detail => (
                                    <details key={detail.question} className='collapse-plus border-base-300 collapse rounded-none border-b'>
                                        <summary className='collapse-title px-0 font-medium'>{detail.question}</summary>
                                        <p className='collapse-content px-0 break-words whitespace-pre-line'>{detail.answer}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            );
        case 'card-grid':
            return (
                <section id={section.anchor} className='container-page section'>
                    <h2 className='title-large text-center'>{section.title}</h2>
                    <p className='mx-auto mt-3 mb-12 max-w-2xl text-center'>{section.text}</p>
                    <div className={`grid gap-10 sm:grid-cols-2 ${section.cards?.length === 4 ? '' : 'lg:grid-cols-3'}`}>
                        {section.cards?.map(card => (
                            <article key={card.title} className='flex flex-col items-center gap-3 text-center'>
                                <Photo id={card.image?.[0]} width={400} className={card.linkUrl ? 'h-40 w-full object-contain' : 'size-24'} />
                                <h3 className='text-xl'>{card.title}</h3>
                                {card.subtitle && <p className='text-primary font-semibold'>{card.subtitle}</p>}
                                <p className='grow'>{card.text}</p>
                                {card.linkUrl && (
                                    <Link href={card.linkUrl} className='btn btn-secondary rounded-full'>
                                        {card.linkLabel || card.title}
                                    </Link>
                                )}
                            </article>
                        ))}
                    </div>
                </section>
            );
        case 'code-example':
            return (
                <section className='bg-base-200'>
                    <div className='container-page section max-w-4xl text-center'>
                        <h2 className='title-large'>{section.title}</h2>
                        <p className='mt-3'>{section.text}</p>
                        <pre tabIndex={0} className='bg-base-100 rounded-box mt-8 overflow-x-auto p-6 text-left text-sm shadow-lg'>
                            <code>{section.code}</code>
                        </pre>
                        {section.linkUrl && (
                            <Link href={section.linkUrl} className='link text-primary mt-4 inline-block'>
                                {section.linkLabel}
                            </Link>
                        )}
                    </div>
                </section>
            );
        case 'quotes': {
            const all = await getTestimonials();
            const testimonials = (section.testimonials ?? []).flatMap(id => all.find(x => x.id === id) ?? []);

            return (
                <section className='container-page section'>
                    <h2 className='title-large mb-12 text-center'>{section.title}</h2>
                    <div className='gap-6 md:columns-2 lg:columns-3'>
                        {testimonials.map(testimonial => (
                            <Quote key={testimonial.id} testimonial={testimonial} />
                        ))}
                    </div>
                </section>
            );
        }
        case 'comparison-list': {
            const [comparisons, settings] = await Promise.all([getComparisons(), getSettings()]);

            return (
                <section className='bg-base-200'>
                    <div className='container-page section'>
                        <h2 className='title-large mb-12 text-center'>{section.title}</h2>
                        <div className='flex flex-wrap justify-center gap-6'>
                            {comparisons.map(comparison => (
                                <article key={comparison.id} className='bg-base-100 rounded-box flex w-72 flex-col items-center gap-3 p-6 text-center shadow-sm'>
                                    <div className='flex items-center gap-4'>
                                        <Photo id={settings.logo?.[0]} width={100} alt={settings.name} className='h-16 w-auto' />
                                        <span>{section.versus}</span>
                                        <Photo id={comparison.logo?.[0]} width={100} className='size-16' />
                                    </div>
                                    <h3 className='text-lg'>{comparison.title}</h3>
                                    <p className='grow'>{comparison.summary}</p>
                                    <Link
                                        href={comparison.body ? `/comparison/${comparison.slug}` : comparison.originalUrl || '/'}
                                        className='btn btn-secondary rounded-full'
                                    >
                                        {section.buttonLabel}
                                        <span className='sr-only'> {comparison.title}</span>
                                    </Link>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            );
        }
        case 'image-text':
            return (
                <section className='container-page flex max-w-4xl flex-col items-center gap-8 py-12 md:flex-row md:items-start'>
                    <Photo id={section.image?.[0]} width={400} className='w-36 shrink-0' />
                    <div className='min-w-0 grow'>
                        <h2 className='mb-2 text-2xl'>{section.title}</h2>
                        {section.subtitle && <p className='mb-3 font-semibold'>{section.subtitle}</p>}
                        {section.text && <RichText html={section.text} />}
                        <CheckList points={section.points} className='mt-5' />
                        {section.buttonUrl && (
                            <Link href={section.buttonUrl} className='btn btn-secondary mt-6 h-auto min-h-10 rounded-full py-2'>
                                {section.buttonLabel}
                            </Link>
                        )}
                    </div>
                </section>
            );
        case 'post-list':
            return (
                <section className='container-page section'>
                    <div className='mb-10 flex flex-wrap items-baseline justify-between gap-4'>
                        <h2 className='title-large'>{section.title}</h2>
                        <Link href='/blog' className='link text-primary font-medium'>
                            {section.linkLabel}
                        </Link>
                    </div>
                    <div className='grid gap-10 md:grid-cols-2'>
                        {(await getPosts()).slice(0, section.limit).map(post => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                </section>
            );
        case 'topic':
            return (
                <section id={section.anchor}>
                    <h2 className='mb-4 text-3xl'>{section.title}</h2>
                    <p className='whitespace-pre-line'>{section.text}</p>
                    <div className='mt-8 grid gap-10'>
                        {section.items?.map((item, index) => (
                            <Item key={item.title} item={item} reverse={index % 2 === 1} />
                        ))}
                    </div>
                </section>
            );
        case 'hosting-options':
            return (
                <section className='container-page section'>
                    <h2 className='title-large mb-10 text-center'>{section.title}</h2>
                    <div className='grid gap-6 lg:grid-cols-3'>
                        {section.options?.map(option => (
                            <article key={option.name} className='bg-base-100 rounded-box border-base-300 flex flex-col gap-4 border p-6 shadow-lg'>
                                <h3 className='flex flex-wrap items-center justify-center gap-2 text-xl'>
                                    {option.name} <Badge>{option.badge}</Badge>
                                </h3>
                                <p className='text-center'>
                                    {option.prefix} <span className='text-neutral text-3xl'>{option.price}</span>
                                    <span className='block text-sm uppercase'>{option.period}</span>
                                </p>
                                <p className='text-sm'>{option.text}</p>
                                <CheckList points={option.points} className='grow' />
                                {option.buttonUrl && (
                                    <Link href={option.buttonUrl} className='btn btn-secondary rounded-full'>
                                        {option.buttonLabel}
                                        <span className='sr-only'> {option.name}</span>
                                    </Link>
                                )}
                            </article>
                        ))}
                    </div>
                </section>
            );
        case 'plan-list':
            return (
                <section id={section.anchor} className='container-page section'>
                    <h2 className='title-large mb-10 text-center'>{section.title}</h2>
                    <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
                        {(await getPlans()).map(plan => (
                            <article
                                key={plan.id}
                                className={`rounded-box bg-base-100 flex flex-col gap-4 border p-6 shadow-sm ${plan.badge ? 'border-primary border-2' : 'border-base-300'}`}
                            >
                                <div className='min-h-6 text-center'>
                                    <Badge>{plan.badge}</Badge>
                                </div>
                                <h3 className='text-center text-xl'>{plan.name}</h3>
                                <p className='text-center'>
                                    <span className='text-neutral text-3xl'>{plan.price}</span>
                                    <span className='block min-h-6 text-sm'>{plan.period}</span>
                                    <span className='block min-h-6 text-sm font-semibold'>{plan.yearly}</span>
                                </p>
                                <CheckList points={plan.points} excluded={plan.excluded} className='grow' />
                                <Link href={plan.buttonUrl} className='btn btn-accent rounded-full'>
                                    {plan.buttonLabel}
                                    <span className='sr-only'> {plan.name}</span>
                                </Link>
                                {plan.note && <p className='text-sm'>{plan.note}</p>}
                                <Photo id={plan.noteImage?.[0]} width={240} alt='Powered by Squidex' className='w-28 self-center' />
                            </article>
                        ))}
                    </div>
                </section>
            );
        case 'faq-list':
            return (
                <section className='container-page section max-w-4xl'>
                    <h2 className='title-large mb-8'>{section.title}</h2>
                    {(await getFaqs()).map(faq => (
                        <details key={faq.id} className='collapse-plus border-base-300 collapse rounded-none border-b'>
                            <summary className='collapse-title px-0 text-lg font-medium'>{faq.question}</summary>
                            <p className='collapse-content px-0 break-words'>{faq.answer}</p>
                        </details>
                    ))}
                </section>
            );
        case 'rich-text':
            return (
                <section id={section.anchor} className='container-page max-w-4xl py-10'>
                    <RichText html={section.text} />
                </section>
            );
        default:
            // Editors can already use a new section before the website knows it.
            return null;
    }
}

function Highlight({ children }: { children?: string }) {
    return <strong className='text-primary font-semibold'>{children}</strong>;
}

function Item({ item, reverse }: { item: TopicItem; reverse: boolean }) {
    const image = item.image?.[0];

    return (
        <article className={`flex flex-col gap-6 md:items-center ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
            {image && (
                <div className='shrink-0 md:w-2/5'>
                    <Photo id={image} className='mx-auto max-h-80 w-auto max-w-full object-contain' />
                </div>
            )}
            <div className='min-w-0'>
                <h3 className='mb-2 flex flex-wrap items-center gap-2 text-xl'>
                    {item.title} <Badge>{item.badge}</Badge>
                </h3>
                <p className='whitespace-pre-line'>{item.text}</p>
                {item.linkUrl && (
                    <p className='mt-3 flex flex-wrap gap-x-3'>
                        {item.linkIntro && <span>{item.linkIntro}</span>}
                        <Link href={item.linkUrl} className='link text-primary'>
                            {item.linkLabel}
                            <span className='sr-only'> ({item.title})</span>
                        </Link>
                        {item.secondUrl && (
                            <Link href={item.secondUrl} className='link text-primary'>
                                {item.secondLabel}
                                <span className='sr-only'> ({item.title})</span>
                            </Link>
                        )}
                    </p>
                )}
            </div>
        </article>
    );
}
