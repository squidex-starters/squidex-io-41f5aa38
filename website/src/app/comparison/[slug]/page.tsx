import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CallToAction, CheckList, PageHeader, RichText } from '@/components/elements';
import { getComparisons, getSettings } from '@/lib/content';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const comparison = (await getComparisons()).find(x => x.slug === slug);

    return { title: comparison?.title, description: comparison?.summary };
}

export default async function ComparisonPage({ params }: Props) {
    const { slug } = await params;
    const [comparisons, settings] = await Promise.all([getComparisons(), getSettings()]);

    const comparison = comparisons.find(x => x.slug === slug);

    if (!comparison?.body) {
        notFound();
    }

    const sides = [
        { name: comparison.ownName, price: comparison.ownPrice, points: comparison.ownPoints },
        { name: comparison.otherName, price: undefined, points: comparison.otherPoints },
    ];

    return (
        <>
            <PageHeader title={comparison.title} text={comparison.summary} />
            <div className='container-page max-w-3xl py-12'>
                <div className='grid gap-6 sm:grid-cols-2'>
                    {sides.map(side => (
                        <section key={side.name} className='border-base-300 rounded-box border p-6 shadow-sm'>
                            <h2 className='mb-3 text-2xl'>{side.name}</h2>
                            {side.price && <p className='text-neutral mb-3 text-xl font-semibold'>{side.price}</p>}
                            <CheckList points={side.points} />
                        </section>
                    ))}
                </div>
                <p className='mt-3 mb-10 text-sm'>{comparison.footnote}</p>
                <RichText html={comparison.body} />
            </div>
            <CallToAction settings={settings} />
        </>
    );
}
