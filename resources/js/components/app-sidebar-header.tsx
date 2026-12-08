import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { ChevronDown, Search, Settings2 } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserMenuContent } from '@/components/user-menu-content';
import { useInitials } from '@/hooks/use-initials';
import { dashboard } from '@/routes';
import { edit as appearance } from '@/routes/appearance';
import { edit as profile } from '@/routes/profile';
import { edit as security } from '@/routes/security';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    const { auth } = usePage().props;
    const isSuperAdmin = auth.roles?.includes('super-admin');
    const getInitials = useInitials();
    const [query, setQuery] = useState('');
    const standardRoutes = [
        { label: 'Dashboard', terms: ['dashboard', 'home'], href: dashboard() },
        {
            label: 'Profile settings',
            terms: ['profile', 'account'],
            href: profile(),
        },
        {
            label: 'Security settings',
            terms: ['security', 'password'],
            href: security(),
        },
        {
            label: 'Appearance settings',
            terms: ['appearance', 'theme'],
            href: appearance(),
        },
    ];
    const superAdminRoutes = [
        {
            label: 'System Governance',
            terms: ['governance', 'dashboard'],
            href: '/super-admin',
        },
        {
            label: 'Users & Roles',
            terms: ['users', 'roles', 'accounts'],
            href: '/super-admin/users',
        },
        {
            label: 'Provincial Offices',
            terms: ['offices', 'provincial'],
            href: '/super-admin/offices',
        },
        {
            label: 'All Submissions',
            terms: ['submissions', 'designs'],
            href: '/super-admin/submissions',
        },
        {
            label: 'Escalations & Overrides',
            terms: ['escalations', 'override', 'variance'],
            href: '/super-admin/escalations',
        },
        {
            label: 'System Reports',
            terms: ['reports', 'audit'],
            href: '/super-admin/reports',
        },
        {
            label: 'Archive & Backups',
            terms: ['archive', 'backup'],
            href: '/super-admin/archive',
        },
        {
            label: 'System Settings',
            terms: ['settings', 'rules', 'threshold'],
            href: '/super-admin/settings',
        },
    ];
    const searchableRoutes = isSuperAdmin
        ? [...superAdminRoutes, ...standardRoutes]
        : standardRoutes;

    const searchPages = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const normalizedQuery = query.trim().toLowerCase();
        const match = searchableRoutes.find(
            (item) =>
                item.label.toLowerCase() === normalizedQuery ||
                item.terms.some((term) => term === normalizedQuery),
        );

        if (match) {
            router.visit(
                typeof match.href === 'string' ? match.href : match.href.url,
            );
            setQuery('');
        }
    };

    return (
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
                <SidebarTrigger className="size-9 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900" />
                <div className="flex min-w-0 items-center gap-2">
                    <span className="hidden text-sm text-slate-400 sm:inline">
                        Workspace
                    </span>
                    <span className="hidden text-slate-300 sm:inline">/</span>
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>
            </div>

            <form
                role="search"
                onSubmit={searchPages}
                className="mx-auto hidden w-full max-w-md items-center rounded-full border border-transparent bg-slate-100/80 px-4 transition focus-within:border-blue-200 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-50 md:flex"
            >
                <Search className="size-4 shrink-0 text-slate-400" />
                <input
                    aria-label="Search workspace pages"
                    autoComplete="off"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search pages and settings..."
                    className="h-10 min-w-0 flex-1 border-0 bg-transparent px-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:ring-0"
                />
                <span className="hidden text-[10px] text-slate-400 lg:inline">
                    Enter
                </span>
            </form>

            <div className="ml-auto flex items-center gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    className="hidden h-9 gap-2 rounded-full border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 hover:bg-slate-50 sm:inline-flex"
                    asChild
                >
                    <Link href={appearance()}>
                        <Settings2 className="size-3.5" />
                        Preferences
                    </Link>
                </Button>
                {auth.user && (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                className="h-10 gap-2 rounded-full px-1.5 pl-2 hover:bg-slate-100"
                            >
                                <span className="hidden text-right leading-tight sm:grid">
                                    <span className="max-w-32 truncate text-xs font-semibold text-slate-800">
                                        {auth.user.name}
                                    </span>
                                    <span className="text-[10px] text-slate-500">
                                        Workspace member
                                    </span>
                                </span>
                                <Avatar className="size-8">
                                    <AvatarImage
                                        src={auth.user.avatar}
                                        alt={auth.user.name}
                                    />
                                    <AvatarFallback className="bg-blue-50 text-xs font-semibold text-blue-700">
                                        {getInitials(auth.user.name)}
                                    </AvatarFallback>
                                </Avatar>
                                <ChevronDown className="hidden size-3.5 text-slate-400 sm:block" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            className="w-60 rounded-xl border-slate-200"
                            align="end"
                            sideOffset={10}
                        >
                            <UserMenuContent user={auth.user} />
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}
            </div>
        </header>
    );
}
