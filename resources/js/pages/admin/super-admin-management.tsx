import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { PageHeader } from '@/components/portal/page-header';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

type RecordItem = {
    id: number;
    name?: string;
    title?: string;
    reference?: string;
    email?: string;
    role?: string;
    status?: string;
    code?: string;
    is_active?: boolean;
    users_count?: number;
    variance_amount?: string;
    variance_percent?: number;
    override_remarks?: string;
    action?: string;
    target?: string;
    created_at?: string;
    submitted_by?: { name: string } | null;
    office?: { name: string } | null;
};

export default function SuperAdminManagement({
    title,
    records,
    offices,
    filters,
}: {
    title: string;
    records:
        | {
              data: RecordItem[];
              links?: Array<{
                  url: string | null;
                  label: string;
                  active: boolean;
              }>;
          }
        | RecordItem[];
    offices?: Array<{ id: number; name: string }> | null;
    filters?: { status?: string; search?: string };
}) {
    const rows = Array.isArray(records) ? records : records.data;
    const links = Array.isArray(records) ? [] : (records.links ?? []);
    const [selectedUser, setSelectedUser] = useState<RecordItem | null>(null);
    const [selectedSubmission, setSelectedSubmission] =
        useState<RecordItem | null>(null);
    const userForm = useForm({
        role: 'submitter',
        provincial_office_id: '',
        status: 'active',
    });
    const overrideForm = useForm({ decision: 'approved', remarks: '' });
    const [search, setSearch] = useState(filters?.search ?? '');
    const [status, setStatus] = useState(filters?.status ?? '');

    const applyFilters = () => {
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (status) params.set('status', status);
        router.visit(`/super-admin/users${params.size ? `?${params}` : ''}`);
    };

    return (
        <>
            <Head title={title} />
            <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
                <PageHeader
                    eyebrow="PPDO SUPER ADMIN CONSOLE"
                    title={title}
                    description={`Manage ${title.toLowerCase()} and live system records.`}
                />

                {title === 'Users & Roles' ? (
                    <div className="mb-4 flex flex-wrap gap-2">
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            onKeyDown={(event) =>
                                event.key === 'Enter' && applyFilters()
                            }
                            placeholder="Search users..."
                            className="h-10 w-64 rounded-lg border border-slate-200 px-3 text-sm"
                        />
                        <select
                            value={status}
                            onChange={(event) => {
                                setStatus(event.target.value);
                            }}
                            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
                        >
                            <option value="">All statuses</option>
                            <option value="pending">Pending</option>
                            <option value="active">Active</option>
                            <option value="suspended">Suspended</option>
                        </select>
                        <button
                            type="button"
                            onClick={applyFilters}
                            className="h-10 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white"
                        >
                            Filter
                        </button>
                    </div>
                ) : null}

                <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px] text-left">
                            <thead>
                                <tr className="border-b border-slate-100 bg-slate-50/80 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                                    <th className="px-5 py-3">Record</th>
                                    <th className="px-4 py-3">Details</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-5 py-3 text-right">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {rows.map((row) => (
                                    <tr
                                        key={row.id}
                                        className="text-xs text-slate-600"
                                    >
                                        <td className="px-5 py-4 font-semibold text-slate-800">
                                            {row.name ??
                                                row.title ??
                                                row.target ??
                                                row.reference ??
                                                'Record'}
                                        </td>
                                        <td className="px-4 py-4">
                                            {row.email ??
                                                row.code ??
                                                row.action ??
                                                row.office?.name ??
                                                row.submitted_by?.name ??
                                                row.reference ??
                                                '—'}
                                            {row.variance_amount
                                                ? ` · ₱${row.variance_amount}`
                                                : ''}
                                        </td>
                                        <td className="px-4 py-4">
                                            {row.status ??
                                                (row.is_active === false
                                                    ? 'Inactive'
                                                    : 'Active')}
                                        </td>
                                        <td className="px-5 py-4 text-right">
                                            {title === 'Users & Roles' ? (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedUser(row);
                                                        userForm.setData({
                                                            role:
                                                                row.role ??
                                                                'submitter',
                                                            provincial_office_id:
                                                                '',
                                                            status:
                                                                row.status ??
                                                                'active',
                                                        });
                                                    }}
                                                    className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-medium"
                                                >
                                                    Manage
                                                </button>
                                            ) : title ===
                                              'Escalations & Overrides' ? (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedSubmission(
                                                            row,
                                                        )
                                                    }
                                                    className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-medium"
                                                >
                                                    Override
                                                </button>
                                            ) : (
                                                '—'
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {rows.length === 0 ? (
                            <div className="px-6 py-16 text-center text-sm text-slate-500">
                                No records available.
                            </div>
                        ) : null}
                    </div>
                    {links.length ? (
                        <div className="flex gap-1 border-t border-slate-100 px-5 py-3">
                            {links.map((link, index) => (
                                <button
                                    key={`${link.label}-${index}`}
                                    type="button"
                                    disabled={!link.url}
                                    onClick={() =>
                                        link.url && router.visit(link.url)
                                    }
                                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs disabled:opacity-40"
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ))}
                        </div>
                    ) : null}
                </section>
            </div>

            <Dialog
                open={Boolean(selectedUser)}
                onOpenChange={(open) => !open && setSelectedUser(null)}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Manage {selectedUser?.name}</DialogTitle>
                        <DialogDescription>
                            Update account role, office, and status.
                        </DialogDescription>
                    </DialogHeader>
                    <form
                        onSubmit={(event) => {
                            event.preventDefault();
                            if (selectedUser)
                                userForm.put(
                                    `/super-admin/users/${selectedUser.id}/role`,
                                    { onSuccess: () => setSelectedUser(null) },
                                );
                        }}
                        className="grid gap-3"
                    >
                        <select
                            value={userForm.data.role}
                            onChange={(event) =>
                                userForm.setData('role', event.target.value)
                            }
                            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
                        >
                            <option value="submitter">Submitter</option>
                            <option value="evaluator">Evaluator</option>
                            <option value="super_admin">Super Admin</option>
                        </select>
                        <select
                            value={userForm.data.provincial_office_id}
                            onChange={(event) =>
                                userForm.setData(
                                    'provincial_office_id',
                                    event.target.value,
                                )
                            }
                            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
                        >
                            <option value="">No provincial office</option>
                            {offices?.map((office) => (
                                <option key={office.id} value={office.id}>
                                    {office.name}
                                </option>
                            ))}
                        </select>
                        <select
                            value={userForm.data.status}
                            onChange={(event) =>
                                userForm.setData('status', event.target.value)
                            }
                            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
                        >
                            <option value="pending">Pending</option>
                            <option value="active">Active</option>
                            <option value="suspended">Suspended</option>
                        </select>
                        <DialogFooter>
                            <button
                                type="button"
                                onClick={() => setSelectedUser(null)}
                                className="h-10 rounded-lg border border-slate-200 px-4 text-xs"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="h-10 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white"
                            >
                                Save changes
                            </button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog
                open={Boolean(selectedSubmission)}
                onOpenChange={(open) => !open && setSelectedSubmission(null)}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Resolve variance override</DialogTitle>
                        <DialogDescription>
                            {selectedSubmission?.title ??
                                selectedSubmission?.reference}
                        </DialogDescription>
                    </DialogHeader>
                    <form
                        onSubmit={(event) => {
                            event.preventDefault();
                            if (selectedSubmission) {
                                overrideForm.put(
                                    `/super-admin/submissions/${selectedSubmission.id}/override`,
                                    {
                                        onSuccess: () =>
                                            setSelectedSubmission(null),
                                    },
                                );
                            }
                        }}
                        className="grid gap-3"
                    >
                        <select
                            value={overrideForm.data.decision}
                            onChange={(event) =>
                                overrideForm.setData(
                                    'decision',
                                    event.target.value,
                                )
                            }
                            className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
                        >
                            <option value="approved">Approve</option>
                            <option value="rejected">Reject</option>
                        </select>
                        <textarea
                            required
                            value={overrideForm.data.remarks}
                            onChange={(event) =>
                                overrideForm.setData(
                                    'remarks',
                                    event.target.value,
                                )
                            }
                            placeholder="Mandatory remarks"
                            className="min-h-24 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                        />
                        <DialogFooter>
                            <button
                                type="button"
                                onClick={() => setSelectedSubmission(null)}
                                className="h-10 rounded-lg border border-slate-200 px-4 text-xs"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="h-10 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white"
                            >
                                Submit decision
                            </button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
