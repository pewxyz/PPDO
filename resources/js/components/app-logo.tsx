import { Landmark } from 'lucide-react';

export default function AppLogo() {
    return (
        <div className="flex items-center gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-700">
                <Landmark className="size-4" aria-hidden="true" />
            </div>
            <div className="grid min-w-0 text-left leading-tight">
                <span className="truncate text-xs font-bold tracking-tight text-slate-900">
                    PPDO
                </span>
                <span className="truncate text-[10px] text-slate-500">
                    Design Management System
                </span>
            </div>
        </div>
    );
}
