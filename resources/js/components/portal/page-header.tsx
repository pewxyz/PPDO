type PageHeaderProps = {
    eyebrow: string;
    title: string;
    description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
    return (
        <div className="mb-7">
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-700 uppercase">
                <span className="size-1.5 rounded-full bg-blue-700" />
                {eyebrow}
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {title}
            </h1>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
                {description}
            </p>
        </div>
    );
}
