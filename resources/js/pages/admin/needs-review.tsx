import { Head } from '@inertiajs/react';
import { PageHeader } from '@/components/portal/page-header';
import { DesignQueueStats } from '@/components/admin/design-queue-stats';
import { DesignReviewTable } from '@/components/admin/design-review-table';

export default function NeedsReview() {
    return (
        <>
            <Head title="Needs Review" />
            <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
                <PageHeader
                    eyebrow="PPDO ADMIN REVIEWER PORTAL"
                    title="Needs Review"
                    description="Prioritize submitted designs awaiting PPDO review."
                />
                <DesignQueueStats />
                <DesignReviewTable
                    summary="Pending review records are not connected yet"
                    statusFilter="pending"
                    emptyTitle="No pending design records available"
                    emptyMessage="Designs awaiting review will appear here when submission records are connected to the workspace."
                />
            </div>
        </>
    );
}

NeedsReview.layout = {
    breadcrumbs: [
        {
            title: 'Needs Review',
            href: '/admin/needs-review',
        },
    ],
};
