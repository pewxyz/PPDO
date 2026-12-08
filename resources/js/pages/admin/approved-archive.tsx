import { Head } from '@inertiajs/react';
import { ArrowLeftRight, Clock3, FileText, TrendingUp } from 'lucide-react';
import { PageHeader } from '@/components/portal/page-header';
import { StatCard } from '@/components/portal/stat-card';

const summaryStats = [
    {
        title: 'Total submissions',
        value: '8',
        caption: 'shared portfolio',
        icon: FileText,
        iconClassName: 'bg-sky-50 text-sky-700',
    },
    {
        title: 'Pending reviews',
        value: '3',
        caption: 'design queue',
        icon: Clock3,
        iconClassName: 'bg-amber-50 text-amber-700',
    },
    {
        title: 'Variance requests',
        value: '1',
        caption: '1 awaiting triage',
        icon: ArrowLeftRight,
        iconClassName: 'bg-rose-50 text-rose-700',
    },
    {
        title: 'Approval rate',
        value: '38%',
        caption: 'current portfolio',
        icon: TrendingUp,
        iconClassName: 'bg-emerald-50 text-emerald-700',
    },
];

const approvedDesigns = [
    {
        name: 'Davao del Sur Provincial Road Network Improvement',
        reference: 'PPDO-2026-014',
        location: 'Digos City',
        type: 'Project Design',
        budget: '₱4,850,000',
        varianceRequests: 1,
    },
    {
        name: 'Youth Leadership and Civic Participation Camp',
        reference: 'PPDO-2026-009',
        location: 'Padada',
        type: 'Training Design',
        budget: '₱315,000',
        varianceRequests: 0,
    },
    {
        name: 'Agricultural Value Chain Consultation',
        reference: 'PPDO-2025-008',
        location: 'Malalag',
        type: 'Activity Design',
        budget: '₱426,000',
        varianceRequests: 0,
    },
];

export default function ApprovedArchive() {
    return (
        <>
            <Head title="Approved Archive" />
            <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
                <PageHeader
                    eyebrow="PPDO ADMIN REVIEWER PORTAL"
                    title="Approved Archive"
                    description="Browse approved design baselines and their linked variance history."
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {summaryStats.map((stat) => (
                        <StatCard key={stat.title} {...stat} />
                    ))}
                </div>

                <section className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
                    <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
                        <div>
                            <h2 className="text-sm font-semibold text-slate-900">
                                Approved design archive
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Approved baselines with related variance
                                requests
                            </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 tabular-nums">
                            {approvedDesigns.length} approved
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[820px] border-collapse text-left">
                            <thead className="bg-slate-50/80">
                                <tr className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                                    <th
                                        scope="col"
                                        className="px-5 py-3 sm:px-6"
                                    >
                                        Approved design
                                    </th>
                                    <th scope="col" className="px-4 py-3">
                                        Design type
                                    </th>
                                    <th scope="col" className="px-4 py-3">
                                        Approved budget
                                    </th>
                                    <th scope="col" className="px-4 py-3">
                                        Variance history
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 text-right sm:px-6"
                                    >
                                        Record
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {approvedDesigns.map((design) => (
                                    <tr
                                        key={design.reference}
                                        className="text-xs text-slate-600"
                                    >
                                        <th
                                            scope="row"
                                            className="px-5 py-4 sm:px-6"
                                        >
                                            <p className="font-semibold text-slate-800">
                                                {design.name}
                                            </p>
                                            <p className="mt-1 text-[11px] font-normal text-slate-400">
                                                {design.reference} ·{' '}
                                                {design.location}
                                            </p>
                                        </th>
                                        <td className="px-4 py-4">
                                            {design.type}
                                        </td>
                                        <td className="px-4 py-4 font-medium text-slate-800 tabular-nums">
                                            {design.budget}
                                        </td>
                                        <td className="px-4 py-4 tabular-nums">
                                            {design.varianceRequests}{' '}
                                            {design.varianceRequests === 1
                                                ? 'request'
                                                : 'requests'}
                                        </td>
                                        <td className="px-5 py-4 text-right sm:px-6">
                                            <button
                                                type="button"
                                                disabled
                                                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-medium text-slate-600 disabled:cursor-not-allowed"
                                            >
                                                View baseline
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </>
    );
}

ApprovedArchive.layout = {
    breadcrumbs: [
        {
            title: 'Approved Archive',
            href: '/admin/approved-archive',
        },
    ],
};
