import { Head } from '@inertiajs/react';
import { PageHeader } from '@/components/portal/page-header';
import { DesignQueueStats } from '@/components/admin/design-queue-stats';
import { DesignReviewTable } from '@/components/admin/design-review-table';

export default function AdminDesigns() {
    return (
        <>
            <Head title="Design review queue" />
            <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
                <PageHeader
                    eyebrow="PPDO ADMIN REVIEWER PORTAL"
                    title="Design review queue"
                    description="Assess submitted designs and provide clear decisions."
                />

                <DesignQueueStats />
                <DesignReviewTable
                    summary="Design records are not connected yet"
                    statusFilter="all"
                    emptyTitle="No design submissions available"
                    emptyMessage="This queue will show references, submitters, budgets, and review actions when design records are connected to the workspace."
                />
            </div>
        </>
    );
}

AdminDesigns.layout = {
    breadcrumbs: [
        {
            title: 'Design review queue',
            href: '/admin/designs',
        },
    ],
};
