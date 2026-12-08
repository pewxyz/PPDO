import { Head } from '@inertiajs/react';
import { ArrowLeftRight, FileText, TrendingUp, Clock3 } from 'lucide-react';
import { PageHeader } from '@/components/portal/page-header';
import { StatCard } from '@/components/portal/stat-card';

const triageMetrics = [
    {
        title: 'Total submissions',
        icon: FileText,
        iconClassName: 'bg-sky-50 text-sky-700',
    },
    {
        title: 'Pending reviews',
        icon: Clock3,
        iconClassName: 'bg-amber-50 text-amber-700',
    },
    {
        title: 'Variance requests',
        icon: ArrowLeftRight,
        iconClassName: 'bg-rose-50 text-rose-700',
    },
    {
        title: 'Approval rate',
        icon: TrendingUp,
        iconClassName: 'bg-emerald-50 text-emerald-700',
    },
];

export default function VarianceTriage() {
    return (
        <>
            <Head title="Variance Triage" />
            <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
                <PageHeader
                    eyebrow="PPDO ADMIN REVIEWER PORTAL"
                    title="Variance Triage"
                    description="Review requests for budget or timeframe changes."
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {triageMetrics.map((metric) => (
                        <StatCard
                            key={metric.title}
                            title={metric.title}
                            value="—"
                            caption="Data not connected"
                            icon={metric.icon}
                            iconClassName={metric.iconClassName}
                        />
                    ))}
                </div>

                <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
                    <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                        <h2 className="text-sm font-semibold text-slate-900">
                            Variance review queue
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Variance requests link to an approved design.
                            Records are not connected yet.
                        </p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] border-collapse text-left">
                            <thead className="bg-slate-50/80">
                                <tr className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                                    <th className="px-5 py-3 sm:px-6">
                                        Linked design
                                    </th>
                                    <th className="px-4 py-3">
                                        Variance category
                                    </th>
                                    <th className="px-4 py-3">Budget change</th>
                                    <th className="px-4 py-3">Submitted</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-5 py-3 text-right sm:px-6">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="border-t border-slate-100 px-6 py-16 text-center"
                                    >
                                        <span className="mx-auto flex size-11 items-center justify-center rounded-xl bg-slate-50 text-slate-400 ring-1 ring-slate-200/80">
                                            <ArrowLeftRight className="size-5" />
                                        </span>
                                        <h3 className="mt-4 text-sm font-semibold text-slate-800">
                                            No variance requests available
                                        </h3>
                                        <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-500">
                                            Linked designs, requested budget or
                                            timeframe changes, submission dates,
                                            and review actions will appear when
                                            variance records are connected.
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400 sm:px-6">
                        Queue counts and triage actions are unavailable until
                        variance data is connected.
                    </div>
                </section>
            </div>
        </>
    );
}

VarianceTriage.layout = {
    breadcrumbs: [
        {
            title: 'Variance Triage',
            href: '/admin/variance-triage',
        },
    ],
};
