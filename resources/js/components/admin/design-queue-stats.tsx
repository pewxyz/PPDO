import { ArrowLeftRight, FileText, TrendingUp, Clock3 } from 'lucide-react';
import { StatCard } from '@/components/portal/stat-card';

const metrics = [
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

export function DesignQueueStats() {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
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
    );
}
