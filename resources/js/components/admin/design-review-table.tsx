import { CheckCircle2, FileText, Search } from 'lucide-react';

type DesignReviewTableProps = {
    summary: string;
    statusFilter: 'all' | 'pending';
    emptyTitle: string;
    emptyMessage: string;
};

export function DesignReviewTable({
    summary,
    statusFilter,
    emptyTitle,
    emptyMessage,
}: DesignReviewTableProps) {
    return (
        <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                        Design review queue
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">{summary}</p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                    <label className="relative">
                        <span className="sr-only">Search designs</span>
                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="search"
                            disabled
                            placeholder="Search designs..."
                            className="h-9 w-full rounded-lg border border-slate-200 bg-white pr-3 pl-9 text-xs text-slate-700 placeholder:text-slate-400 disabled:cursor-not-allowed disabled:bg-slate-50 sm:w-44"
                        />
                    </label>
                    <label>
                        <span className="sr-only">Filter by status</span>
                        <select
                            disabled
                            defaultValue={statusFilter}
                            className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 disabled:cursor-not-allowed disabled:bg-slate-50 sm:w-36"
                        >
                            <option value="all">All statuses</option>
                            <option value="pending">Pending Review</option>
                            <option value="approved">Approved</option>
                            <option value="returned">Returned</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </label>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] border-collapse text-left">
                    <thead className="bg-slate-50/80">
                        <tr className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                            <th className="px-5 py-3 sm:px-6">
                                Design / reference
                            </th>
                            <th className="px-4 py-3">Submitted by</th>
                            <th className="px-4 py-3">Design type</th>
                            <th className="px-4 py-3">Budget</th>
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
                                    <FileText className="size-5" />
                                </span>
                                <h3 className="mt-4 text-sm font-semibold text-slate-800">
                                    {emptyTitle}
                                </h3>
                                <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-500">
                                    {emptyMessage}
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <span>
                    Search and status filters are unavailable until records are
                    connected.
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 text-emerald-600" />
                    Access restricted to administrators
                </span>
            </div>
        </section>
    );
}
