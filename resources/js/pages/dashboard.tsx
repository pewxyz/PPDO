import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    BriefcaseBusiness,
    CheckCircle2,
    CircleAlert,
    Clock3,
    FolderOpen,
    ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '@/components/portal/page-header';
import { StatCard } from '@/components/portal/stat-card';
import { StatusPill, type PortalStatus } from '@/components/portal/status-pill';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { edit as profile } from '@/routes/profile';
import { edit as security } from '@/routes/security';

const portfolioMetrics = [
    {
        title: 'Total projects',
        icon: BriefcaseBusiness,
        iconClassName: 'bg-blue-50 text-blue-700',
    },
    {
        title: 'In review',
        icon: Clock3,
        iconClassName: 'bg-amber-50 text-amber-700',
    },
    {
        title: 'Approved',
        icon: CheckCircle2,
        iconClassName: 'bg-emerald-50 text-emerald-700',
    },
    {
        title: 'Returned',
        icon: CircleAlert,
        iconClassName: 'bg-orange-50 text-orange-700',
    },
];

const workflowStatuses: PortalStatus[] = [
    'pending',
    'approved',
    'returned',
    'rejected',
];

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />
            <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
                <PageHeader
                    eyebrow="PPDO · WORKSPACE"
                    title="Dashboard"
                    description="A clear overview of your design portfolio and review activity."
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {portfolioMetrics.map((metric) => (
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

                <section className="mt-6 flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:flex-row sm:items-center sm:justify-between sm:p-6">
                    <div className="max-w-2xl">
                        <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-blue-700 uppercase">
                            Workspace ready
                        </span>
                        <h2 className="mt-3 text-lg font-semibold tracking-tight text-slate-900">
                            Your management workspace is ready
                        </h2>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                            Portfolio modules are not connected yet. You can
                            update your account and security preferences here.
                        </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                        <Button
                            variant="outline"
                            className="h-10 rounded-xl border-slate-200 px-4 text-slate-700 hover:bg-slate-50"
                            asChild
                        >
                            <Link href={security()}>Security settings</Link>
                        </Button>
                        <Button
                            className="h-10 rounded-xl bg-blue-700 px-4 text-white hover:bg-blue-800"
                            asChild
                        >
                            <Link href={profile()}>
                                Manage account
                                <ArrowUpRight className="ml-1 size-4" />
                            </Link>
                        </Button>
                    </div>
                </section>

                <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
                    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6 lg:col-span-8">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h2 className="text-base font-semibold text-slate-900">
                                    Portfolio activity
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Monthly submissions and review activity
                                </p>
                            </div>
                            <span className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-500">
                                Activity
                            </span>
                        </div>
                        <div className="relative mt-6 flex h-52 items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-200 bg-slate-50/60">
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_24%,#e2e8f0_25%,transparent_25%,transparent_49%,#e2e8f0_50%,transparent_50%,transparent_74%,#e2e8f0_75%,transparent_75%)] opacity-60"
                            />
                            <div className="relative mx-4 max-w-sm text-center">
                                <span className="mx-auto flex size-10 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm ring-1 ring-slate-200/80">
                                    <FolderOpen className="size-5" />
                                </span>
                                <p className="mt-3 text-sm font-medium text-slate-700">
                                    Activity will appear here
                                </p>
                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Monthly trends are available when portfolio
                                    records are connected to this workspace.
                                </p>
                            </div>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
                            <span>Source: portfolio records</span>
                            <span>Awaiting data</span>
                        </div>
                    </section>

                    <section className="flex flex-col justify-between rounded-2xl bg-blue-700 p-6 text-white shadow-sm lg:col-span-4">
                        <div>
                            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-blue-100 uppercase">
                                Get started
                            </span>
                            <h2 className="mt-5 text-xl font-semibold tracking-tight">
                                Set up your account
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-blue-100">
                                Keep your profile details current and strengthen
                                access to your PPDO workspace.
                            </p>
                        </div>
                        <Button
                            className="mt-8 h-11 w-full justify-between rounded-xl bg-white px-4 font-medium text-blue-800 hover:bg-blue-50"
                            asChild
                        >
                            <Link href={profile()}>
                                Manage profile
                                <ArrowRight className="size-4" />
                            </Link>
                        </Button>
                    </section>
                </div>

                <section className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <h2 className="text-base font-semibold text-slate-900">
                                Review pipeline
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Status overview across your portfolio
                            </p>
                        </div>
                        <span className="text-xs text-slate-400">
                            Counts appear when records are connected
                        </span>
                    </div>
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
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
                    <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
                        <ShieldCheck className="size-4 shrink-0 text-slate-400" />
                        Review and submission workflows will be shown here when
                        enabled for your organization.
                    </div>
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
