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

const submitters = [
    {
        name: 'Maria L. Santos',
        designs: 2,
        pendingReviews: 0,
        officeLocations: 'Digos City, Matan-ao',
    },
    {
        name: 'Ramon C. Villanueva',
        designs: 2,
        pendingReviews: 1,
        officeLocations: 'Bansalan, Padada',
    },
    {
        name: 'Joel P. Mendoza',
        designs: 2,
        pendingReviews: 0,
        officeLocations: 'Hagonoy, Malalag',
    },
    {
        name: 'Ana M. Cordero',
        designs: 2,
        pendingReviews: 2,
        officeLocations: 'Provincial-wide, Santa Cruz',
    },
];

export default function AdminSubmitters() {
    return (
        <>
            <Head title="Submitters" />
            <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
                <PageHeader
                    eyebrow="PPDO ADMIN REVIEWER PORTAL"
                    title="Submitters"
                    description="Browse the people and offices represented in this demo data."
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {summaryStats.map((stat) => (
                        <StatCard key={stat.title} {...stat} />
                    ))}
                </div>

                <section className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
                    <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                        <h2 className="text-sm font-semibold text-slate-900">
                            Submitter directory
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Offices represented in the shared demo portfolio
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[640px] border-collapse text-left">
                            <thead className="bg-slate-50/80">
                                <tr className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                                    <th
                                        scope="col"
                                        className="px-5 py-3 sm:px-6"
                                    >
                                        Submitter
                                    </th>
                                    <th scope="col" className="px-4 py-3">
                                        Designs
                                    </th>
                                    <th scope="col" className="px-4 py-3">
                                        Pending review
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 sm:px-6"
                                    >
                                        Office locations
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {submitters.map((submitter) => (
                                    <tr
                                        key={submitter.name}
                                        className="text-xs text-slate-600"
                                    >
                                        <th
                                            scope="row"
                                            className="px-5 py-3.5 font-semibold text-slate-800 sm:px-6"
                                        >
                                            {submitter.name}
                                        </th>
                                        <td className="px-4 py-3.5 font-medium tabular-nums">
                                            {submitter.designs}
                                        </td>
                                        <td className="px-4 py-3.5 font-medium tabular-nums">
                                            {submitter.pendingReviews}
                                        </td>
                                        <td className="px-5 py-3.5 sm:px-6">
                                            {submitter.officeLocations}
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

AdminSubmitters.layout = {
    breadcrumbs: [
        {
            title: 'Submitters',
            href: '/admin/submitters',
        },
    ],
};
