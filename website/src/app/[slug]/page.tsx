import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CallToAction } from '@/components/elements';
import { Sections } from '@/components/Sections';
import { getPages, getSettings } from '@/lib/content';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const page = await getPage(params);

    return { title: page?.title, description: page?.description };
}

export default async function PageView({ params }: Props) {
    const page = await getPage(params);

    if (!page) {
        notFound();
    }

    return (
        <>
            <Sections sections={page.sections} />
            {page.showCallToAction && <CallToAction settings={await getSettings()} />}
        </>
    );
}

async function getPage(params: Props['params']) {
    const { slug } = await params;

    return (await getPages()).find(x => x.slug === slug);
}
