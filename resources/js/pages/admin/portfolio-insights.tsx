import { Head } from '@inertiajs/react';
import {
    ArrowLeftRight,
    FileText,
    FolderOpen,
    TrendingUp,
    Clock3,
} from 'lucide-react';
import { PageHeader } from '@/components/portal/page-header';
import { StatCard } from '@/components/portal/stat-card';

const primaryMetrics = [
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

const secondaryMetrics = [
    {
        title: 'Designs in portfolio',
        value: '—',
        icon: FileText,
        iconClassName: 'bg-sky-50 text-sky-700',
    },
    {
        title: 'Approved share',
        value: '—',
        icon: TrendingUp,
        iconClassName: 'bg-emerald-50 text-emerald-700',
    },
    {
        title: 'Net budget variance',
        value: '₱—',
        icon: ArrowLeftRight,
        iconClassName: 'bg-rose-50 text-rose-700',
    },
];

const designTypes = ['Project Design', 'Activity Design', 'Training Design'];

const reviewStatuses = [
    {
        label: 'Approved',
        color: 'bg-emerald-500',
    },
    {
        label: 'Pending Review',
        color: 'bg-amber-500',
    },
    {
        label: 'Returned for Correction',
        color: 'bg-orange-500',
    },
    {
        label: 'Rejected',
        color: 'bg-rose-500',
    },
];

function BreakdownPanel({
    title,
    description,
    items,
    barColor,
}: {
    title: string;
    description: string;
    items: { label: string; color?: string }[];
    barColor?: string;
}) {
    return (
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6">
            <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
            <p className="mt-1 text-xs text-slate-500">{description}</p>
            <div className="mt-5 space-y-4">
                {items.map((item) => (
                    <div key={item.label}>
                        <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                            <span className="text-slate-600">{item.label}</span>
                            <span className="font-medium text-slate-500 tabular-nums">
                                —
                            </span>
                        </div>
                        <div
                            aria-hidden="true"
                            className="h-1.5 overflow-hidden rounded-full bg-slate-100"
                        >
                            <div
                                className={`h-full w-0 rounded-full ${item.color ?? barColor}`}
                            />
                        </div>
                    </div>
                ))}
            </div>
            <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-400">
                Counts will appear when portfolio data is connected.
            </p>
        </section>
    );
}

export default function PortfolioInsights({
    pageTitle,
    pageDescription,
}: {
    pageTitle: string;
    pageDescription: string;
}) {
    return (
        <>
            <Head title={pageTitle} />
            <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
                <PageHeader
                    eyebrow="PPDO ADMIN REVIEWER PORTAL"
                    title={pageTitle}
                    description={pageDescription}
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {primaryMetrics.map((metric) => (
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

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {secondaryMetrics.map((metric) => (
                        <StatCard
                            key={metric.title}
                            title={metric.title}
                            value={metric.value}
                            caption="Data not connected"
                            icon={metric.icon}
                            iconClassName={metric.iconClassName}
                        />
                    ))}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
                    <BreakdownPanel
                        title="Submissions by design type"
                        description="Share of current records by type"
                        items={designTypes.map((label) => ({ label }))}
                        barColor="bg-slate-700"
                    />
                    <BreakdownPanel
                        title="Review outcome trends"
                        description="Current stage distribution across the portfolio"
                        items={reviewStatuses}
                    />
                </div>

                <section className="mt-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <h2 className="text-sm font-semibold text-slate-900">
                                Variance exposure by request
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Difference between actual expenses and the
                                approved allotment
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-medium tracking-wide text-slate-400 uppercase">
                                Net variance
                            </p>
                            <p className="mt-0.5 text-lg font-bold text-slate-900 tabular-nums">
                                ₱—
                            </p>
                        </div>
                    </div>
                    <div className="mt-5 flex min-h-24 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 text-center">
                        <FolderOpen className="size-5 text-slate-400" />
                        <p className="mt-2 text-sm font-medium text-slate-700">
                            Variance records aren’t connected yet
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                            Request rankings and totals will appear when
                            variance data is available.
                        </p>
                    </div>
                </section>
            </div>
        </>
    );
}
