import type { LucideIcon } from 'lucide-react';

type StatCardProps = {
    title: string;
    value: string;
    caption: string;
    icon: LucideIcon;
    iconClassName: string;
};

export function StatCard({
    title,
    value,
    caption,
    icon: Icon,
    iconClassName,
}: StatCardProps) {
    return (
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02]">
            <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">{title}</p>
                <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
                >
                    <Icon className="size-[18px]" aria-hidden="true" />
                </span>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                {value}
            </p>
            <p className="mt-1 text-xs text-slate-400">{caption}</p>
        </section>
    );
}
