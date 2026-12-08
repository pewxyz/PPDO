import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import {
    ArrowRight,
    Clock3,
    Flag,
    ShieldCheck,
    UsersRound,
} from 'lucide-react';
import { PageHeader } from '@/components/portal/page-header';
import { StatCard } from '@/components/portal/stat-card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

type RuleRecord = {
    max_standard_variance: string;
    variance_percent_limit: number;
    sla_review_days: number;
    auto_flag_incomplete: boolean;
};

type AuditRow = {
    id: number;
    created_at: string;
    action: string;
    target: string;
    status: 'Applied' | 'Approved' | 'Escalated' | 'Recorded';
    user?: { name: string; role: string } | null;
};

export default function SuperAdminDashboard({
    stats,
    monthlyActivity,
    auditLogs,
    rules,
}: {
    stats: {
        total_users: number;
        new_users_this_week: number;
        active_evaluators: number;
        pending_approvals: number;
        system_overrides: number;
        active_offices: number;
    };
    monthlyActivity: Array<{ month: string; total: number; approved: number }>;
    auditLogs: AuditRow[];
    rules: RuleRecord;
}) {
    const [rulesOpen, setRulesOpen] = useState(false);
    const ruleForm = useForm({
        max_standard_variance: String(rules.max_standard_variance),
        variance_percent_limit: rules.variance_percent_limit,
        sla_review_days: rules.sla_review_days,
        auto_flag_incomplete: Boolean(rules.auto_flag_incomplete),
    });

    const systemMetrics = [
        {
            title: 'Total system users',
            value: String(stats.total_users),
            caption: `+${stats.new_users_this_week} this week`,
            icon: UsersRound,
            iconClassName: 'bg-sky-50 text-sky-700',
        },
        {
            title: 'Active evaluators',
            value: String(stats.active_evaluators),
            caption: `across ${stats.active_offices} offices`,
            icon: ShieldCheck,
            iconClassName: 'bg-slate-100 text-slate-700',
        },
        {
            title: 'Pending approvals',
            value: String(stats.pending_approvals),
            caption: 'awaiting verification',
            icon: Clock3,
            iconClassName: 'bg-amber-50 text-amber-700',
        },
        {
            title: 'System overrides',
            value: String(stats.system_overrides),
            caption: stats.system_overrides
                ? 'threshold alert triggered'
                : 'no open alerts',
            icon: Flag,
            iconClassName: 'bg-rose-50 text-rose-700',
        },
    ];
    const submissionsTotal = monthlyActivity.reduce(
        (sum, month) => sum + month.total,
        0,
    );
    const chartMax = Math.max(
        1,
        ...monthlyActivity.map((month) => month.total),
    );
    const peakMonth = monthlyActivity.reduce(
        (peak, month) => (month.total > peak.total ? month : peak),
        monthlyActivity[0] ?? { month: '', total: 0, approved: 0 },
    );

    const openPendingUsers = () =>
        router.visit('/super-admin/users?status=pending');

    return (
        <>
            <Head title="System Governance" />
            <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
                <PageHeader
                    eyebrow="PPDO SUPER ADMIN CONSOLE"
                    title="System Governance"
                    description="Review system-wide operations, manage user roles, configure thresholds, and audit decisions."
                />

                <section className="flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
                    <div>
                        <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                            Governance &amp; compliance
                        </p>
                        <h2 className="mt-2 text-lg font-semibold text-slate-900">
                            Global system configuration and access requests
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            {stats.pending_approvals} pending evaluator
                            applications need verification, and{' '}
                            {stats.system_overrides} high-value budget variance
                            items exceed standard limits.
                        </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => setRulesOpen(true)}
                            className="h-10 rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700"
                        >
                            Configure rules
                        </button>
                        <button
                            type="button"
                            onClick={openPendingUsers}
                            className="h-10 rounded-xl bg-blue-700 px-4 text-xs font-semibold text-white"
                        >
                            Review access request
                        </button>
                    </div>
                </section>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {systemMetrics.map((metric) => (
                        <StatCard key={metric.title} {...metric} />
                    ))}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
                    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-8">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-sm font-semibold text-slate-900">
                                    System activity by provincial office
                                </h2>
                                <p className="mt-1 text-xs text-slate-500">
                                    Turnaround time and active submissions · Jul
                                    – Dec {new Date().getFullYear()}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-lg font-bold text-slate-900 tabular-nums">
                                    {submissionsTotal}
                                </p>
                                <p className="text-[10px] text-slate-400">
                                    submissions total
                                </p>
                            </div>
                        </div>
                        <div className="mt-6 flex h-32 items-end justify-around gap-3 border-b border-slate-100 px-2">
                            {monthlyActivity.map((month) => (
                                <div
                                    key={month.month}
                                    className="flex h-full flex-1 items-end justify-center gap-1"
                                >
                                    {month.month === peakMonth.month &&
                                    month.total > 0 ? (
                                        <span className="-mb-1 self-end rounded-full bg-slate-900 px-2 py-1 text-[9px] font-semibold text-white">
                                            +{month.total} submissions
                                        </span>
                                    ) : null}
                                    <div className="flex h-full items-end gap-1">
                                        <span
                                            className="w-5 rounded-t-md bg-blue-700"
                                            style={{
                                                height: `${Math.max(4, (month.total / chartMax) * 100)}%`,
                                            }}
                                        />
                                        <span
                                            className="w-5 rounded-t-md bg-blue-100"
                                            style={{
                                                height: `${Math.max(4, (month.approved / chartMax) * 100)}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-2 flex justify-around px-2 text-[10px] text-slate-400">
                            {monthlyActivity.map((month) => (
                                <span key={month.month}>{month.month}</span>
                            ))}
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[10px] text-slate-400">
                            <span>
                                Source: consolidated PPDO system audit log
                            </span>
                            <span>{stats.pending_approvals} pending audit</span>
                        </div>
                    </section>

                    <section className="flex flex-col justify-between rounded-2xl bg-blue-700 p-6 text-white shadow-sm lg:col-span-4">
                        <div>
                            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-blue-100 uppercase">
                                Priority action
                            </span>
                            <h2 className="mt-5 text-lg font-semibold">
                                {stats.pending_approvals} pending approvals
                                &amp; {stats.system_overrides} override require
                                review
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-blue-100">
                                Verify newly registered provincial evaluators
                                and authorize high-value budget variance.
                            </p>
                        </div>
                        <Link
                            href="/super-admin/escalations"
                            className="mt-8 flex h-11 items-center justify-center rounded-xl bg-white text-sm font-semibold text-slate-800"
                        >
                            Go to Approval Queue{' '}
                            <ArrowRight className="ml-2 size-4" />
                        </Link>
                    </section>
                </div>

                <section className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
                        <div>
                            <h2 className="text-sm font-semibold text-slate-900">
                                Recent system activity &amp; audit trail
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Immutable real-time governance log of role
                                changes, threshold updates, and override actions
                            </p>
                        </div>
                        <Link
                            href="/super-admin/reports"
                            className="text-xs font-medium text-slate-600"
                        >
                            Open full audit log{' '}
                            <ArrowRight className="inline size-3.5" />
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[820px] text-left">
                            <thead>
                                <tr className="border-b border-slate-100 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                                    <th className="px-5 py-3 sm:px-6">
                                        Timestamp
                                    </th>
                                    <th className="px-4 py-3">
                                        User &amp; Role
                                    </th>
                                    <th className="px-4 py-3">
                                        Action Performed
                                    </th>
                                    <th className="px-4 py-3">
                                        Target / Location
                                    </th>
                                    <th className="px-5 py-3 sm:px-6">
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {auditLogs.map((row) => (
                                    <tr
                                        key={row.id}
                                        className="text-[11px] text-slate-600"
                                    >
                                        <td className="px-5 py-3 sm:px-6">
                                            {new Date(
                                                row.created_at,
                                            ).toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3">
                                            {row.user?.name ?? 'System'}
                                            {row.user?.role
                                                ? ` (${row.user.role})`
                                                : ''}
                                        </td>
                                        <td className="px-4 py-3">
                                            {row.action}
                                        </td>
                                        <td className="px-4 py-3">
                                            {row.target}
                                        </td>
                                        <td className="px-5 py-3 sm:px-6">
                                            <span
                                                className={`rounded-full border px-2 py-1 text-[10px] ${row.status === 'Applied' || row.status === 'Approved' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-amber-200 bg-amber-50 text-amber-700'}`}
                                            >
                                                {row.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>

            <Dialog open={rulesOpen} onOpenChange={setRulesOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Configure system rules</DialogTitle>
                        <DialogDescription>
                            Update global variance and review thresholds.
                        </DialogDescription>
                    </DialogHeader>
                    <form
                        onSubmit={(event) => {
                            event.preventDefault();
                            ruleForm.put('/super-admin/rules', {
                                onSuccess: () => setRulesOpen(false),
                            });
                        }}
                        className="grid gap-4"
                    >
                        <label className="grid gap-1 text-xs font-medium text-slate-700">
                            Maximum standard variance
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={ruleForm.data.max_standard_variance}
                                onChange={(event) =>
                                    ruleForm.setData(
                                        'max_standard_variance',
                                        event.target.value,
                                    )
                                }
                                className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
                            />
                        </label>
                        <label className="grid gap-1 text-xs font-medium text-slate-700">
                            Variance percent limit
                            <input
                                type="number"
                                min="0"
                                max="100"
                                value={ruleForm.data.variance_percent_limit}
                                onChange={(event) =>
                                    ruleForm.setData(
                                        'variance_percent_limit',
                                        Number(event.target.value),
                                    )
                                }
                                className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
                            />
                        </label>
                        <label className="grid gap-1 text-xs font-medium text-slate-700">
                            SLA review days
                            <input
                                type="number"
                                min="1"
                                max="255"
                                value={ruleForm.data.sla_review_days}
                                onChange={(event) =>
                                    ruleForm.setData(
                                        'sla_review_days',
                                        Number(event.target.value),
                                    )
                                }
                                className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
                            />
                        </label>
                        <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                            <input
                                type="checkbox"
                                checked={ruleForm.data.auto_flag_incomplete}
                                onChange={(event) =>
                                    ruleForm.setData(
                                        'auto_flag_incomplete',
                                        event.target.checked,
                                    )
                                }
                            />
                            Automatically flag incomplete submissions
                        </label>
                        <DialogFooter>
                            <button
                                type="button"
                                onClick={() => setRulesOpen(false)}
                                className="h-10 rounded-lg border border-slate-200 px-4 text-xs font-semibold text-slate-700"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={ruleForm.processing}
                                className="h-10 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white"
                            >
                                Save rules
                            </button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

SuperAdminDashboard.layout = {
    breadcrumbs: [{ title: 'System Governance', href: '/super-admin' }],
};
