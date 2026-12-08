import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, FolderOpen } from 'lucide-react';
import { PageHeader } from '@/components/portal/page-header';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';

type AdminModuleSlug = 'variance-triage';

type ModuleContent = {
    description: string;
    emptyMessage: string;
};

const moduleContent: Record<AdminModuleSlug, ModuleContent> = {
    'variance-triage': {
        description:
            'Review variance submissions and supporting documentation.',
        emptyMessage: 'There are no variance records connected yet.',
    },
};

export default function AdminModule({
    module,
    moduleTitle,
}: {
    module: AdminModuleSlug;
    moduleTitle: string;
}) {
    const content = moduleContent[module];

    return (
        <>
            <Head title={moduleTitle} />
            <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
                <PageHeader
                    eyebrow="PPDO ADMIN REVIEWER PORTAL"
                    title={moduleTitle}
                    description={content.description}
                />
                <section className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-sm shadow-slate-900/[0.02] sm:p-12">
                    <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        <FolderOpen className="size-6" />
                    </span>
                    <h2 className="mt-4 text-base font-semibold text-slate-900">
                        No records available yet
                    </h2>
                    <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">
                        {content.emptyMessage} This page is available to
                        administrators, but its data and actions have not been
                        connected yet.
                    </p>
                    <Button
                        variant="outline"
                        className="mt-6 rounded-xl border-slate-200"
                        asChild
                    >
                        <Link href={dashboard()}>
                            <ArrowLeft className="mr-2 size-4" />
                            Return to overview
                        </Link>
                    </Button>
                </section>
            </div>
        </>
    );
}
