import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    BriefcaseBusiness,
    CheckCircle2,
    CircleAlert,
    Clock3,
    FolderOpen,
} from 'lucide-react';
import { PageHeader } from '@/components/portal/page-header';
import { StatCard } from '@/components/portal/stat-card';
import { StatusPill, type PortalStatus } from '@/components/portal/status-pill';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { edit as profile } from '@/routes/profile';

const adminMetrics = [
    {
        title: 'Total designs managed',
        icon: BriefcaseBusiness,
        iconClassName: 'bg-blue-50 text-blue-700',
    },
    {
        title: 'Pending variance triage',
        icon: Clock3,
        iconClassName: 'bg-amber-50 text-amber-700',
    },
    {
        title: 'Approved designs',
        icon: CheckCircle2,
        iconClassName: 'bg-emerald-50 text-emerald-700',
    },
    {
        title: 'Budget flags',
        icon: CircleAlert,
        iconClassName: 'bg-rose-50 text-rose-700',
    },
];

const workflowStatuses: PortalStatus[] = [
    'pending',
    'approved',
    'returned',
    'rejected',
];

export default function AdminDashboard() {
    return (
        <>
            <Head title="Admin overview" />
            <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
                <PageHeader
                    eyebrow="PPDO ADMIN REVIEWER PORTAL"
                    title="Overview"
                    description="Review provincial submissions and outstanding decisions."
                />

                <section className="flex flex-col gap-5 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-900/[0.04] sm:flex-row sm:items-center sm:justify-between sm:p-6">
                    <div className="max-w-2xl">
                        <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-blue-700 uppercase">
                            Reviewer workspace
                        </span>
                        <h2 className="mt-3 text-lg font-semibold tracking-tight text-slate-900">
                            Design and variance review
                        </h2>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                            Review queues and portfolio records will appear here
                            when those modules are connected.
                        </p>
                    </div>
                    <Button
                        className="h-10 shrink-0 rounded-xl bg-blue-700 px-4 text-white hover:bg-blue-800"
                        asChild
                    >
                        <Link href={profile()}>
                            Manage account
                            <ArrowRight className="ml-1 size-4" />
                        </Link>
                    </Button>
                </section>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {adminMetrics.map((metric) => (
                        <StatCard
                            key={metric.title}
                            title={metric.title}
                            value="—"
                            caption="Portfolio data not connected"
                            icon={metric.icon}
                            iconClassName={metric.iconClassName}
                        />
                    ))}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
                    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6 lg:col-span-8">
                        <div>
                            <h2 className="text-base font-semibold text-slate-900">
                                Monthly design submissions
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Submission trends will appear when records are
                                connected.
                            </p>
                        </div>
                        <div className="mt-5 flex h-48 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60">
                            <div className="max-w-sm px-4 text-center">
                                <span className="mx-auto flex size-10 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm ring-1 ring-slate-200/80">
                                    <FolderOpen className="size-5" />
                                </span>
                                <p className="mt-3 text-sm font-medium text-slate-700">
                                    No submission activity yet
                                </p>
                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    The monthly chart will populate from
                                    submitted design records.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="flex flex-col justify-between rounded-2xl bg-blue-700 p-6 text-white shadow-sm lg:col-span-4">
                        <div>
                            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-blue-100 uppercase">
                                Review queue
                            </span>
                            <h2 className="mt-5 text-xl font-semibold tracking-tight">
                                Your review queue is ready
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-blue-100">
                                Variance and submission reviews will be listed
                                here when the review modules are enabled.
                            </p>
                        </div>
                        <Button
                            disabled
                            className="mt-8 h-11 w-full justify-between rounded-xl bg-white px-4 font-medium text-blue-800 opacity-100 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            Review queue unavailable
                            <ArrowRight className="size-4" />
                        </Button>
                    </section>
                </div>

                <section className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6">
                    <div>
                        <h2 className="text-base font-semibold text-slate-900">
                            Review pipeline
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Current status across the reviewer portfolio
                        </p>
                    </div>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {workflowStatuses.map((status) => (
                            <div
                                key={status}
                                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                            >
                                <StatusPill status={status} />
                                <p className="mt-4 text-2xl font-bold text-slate-800 tabular-nums">
                                    —
                                </p>
                                <p className="mt-1 text-xs text-slate-400">
                                    No connected records
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Overview',
            href: dashboard(),
        },
    ],
};
