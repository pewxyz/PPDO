import { CircleCheck, CircleX, Clock3, RotateCcw } from 'lucide-react';

const statusStyles = {
    approved: {
        label: 'Approved',
        className: 'border-emerald-200 bg-emerald-50 text-emerald-700',
        Icon: CircleCheck,
    },
    pending: {
        label: 'Pending review',
        className: 'border-amber-200 bg-amber-50 text-amber-700',
        Icon: Clock3,
    },
    returned: {
        label: 'Returned',
        className: 'border-orange-200 bg-orange-50 text-orange-700',
        Icon: RotateCcw,
    },
    rejected: {
        label: 'Rejected',
        className: 'border-rose-200 bg-rose-50 text-rose-700',
        Icon: CircleX,
    },
} as const;

export type PortalStatus = keyof typeof statusStyles;

export function StatusPill({ status }: { status: PortalStatus }) {
    const { label, className, Icon } = statusStyles[status];

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${className}`}
        >
            <Icon className="size-3" aria-hidden="true" />
            {label}
        </span>
    );
}
