import { Link, usePage } from '@inertiajs/react';
import {
    Archive,
    Building2,
    ClipboardList,
    LayoutGrid,
    Logs,
    Settings,
    ShieldCheck,
    UsersRound,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
const governanceNavigation = [
    { title: 'Overview', href: '/super-admin', icon: LayoutGrid },
    {
        title: 'Users & Roles',
        href: '/super-admin/users',
        icon: UsersRound,
        count: 3,
    },
    {
        title: 'Provincial Offices',
        href: '/super-admin/offices',
        icon: Building2,
        count: 14,
    },
];

const portfolioNavigation = [
    {
        title: 'All Submissions',
        href: '/super-admin/submissions',
        icon: ClipboardList,
    },
    {
        title: 'Escalations & Overrides',
        href: '/super-admin/escalations',
        icon: ShieldCheck,
        count: 1,
    },
    { title: 'System Reports', href: '/super-admin/reports', icon: Logs },
    {
        title: 'Archive & Backups',
        href: '/super-admin/archive',
        icon: Archive,
    },
];

export function SuperAdminSidebar() {
    const { url, props } = usePage();
    const badges =
        props.governanceBadges && typeof props.governanceBadges === 'object'
            ? (props.governanceBadges as {
                  pending_users: number;
                  offices_count: number;
                  open_escalations: number;
              })
            : null;
    const governanceItems = [
        governanceNavigation[0],
        {
            ...governanceNavigation[1],
            count: badges?.pending_users ?? governanceNavigation[1].count,
        },
        {
            ...governanceNavigation[2],
            count: badges?.offices_count ?? governanceNavigation[2].count,
        },
    ];
    const portfolioItems = [
        portfolioNavigation[0],
        {
            ...portfolioNavigation[1],
            count: badges?.open_escalations ?? portfolioNavigation[1].count,
        },
        ...portfolioNavigation.slice(2),
    ];

    return (
        <Sidebar
            collapsible="offcanvas"
            variant="sidebar"
            className="border-r border-slate-200/80 bg-white"
        >
            <SidebarHeader className="border-b border-slate-100 px-5 py-5">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            className="h-auto p-0 hover:bg-transparent"
                            asChild
                        >
                            <Link href="/super-admin" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="px-3 py-5">
                <SidebarSection
                    label="System Governance"
                    items={governanceItems}
                    currentUrl={url}
                />

                <SidebarSection
                    label="Portfolio Oversight"
                    items={portfolioItems}
                    currentUrl={url}
                    withSettings
                />
            </SidebarContent>

            <SidebarFooter className="mt-auto border-t border-slate-100 px-4 py-4">
                <NavUser />
                <p className="px-2 pt-2 text-[10px] tracking-wide text-slate-400">
                    PPDO · SUPER ADMIN CONSOLE
                </p>
            </SidebarFooter>
        </Sidebar>
    );
}

function SidebarSection({
    label,
    items,
    currentUrl,
    withSettings = false,
}: {
    label: string;
    items: Array<{
        title: string;
        href: string;
        icon: typeof LayoutGrid;
        count?: number;
    }>;
    currentUrl: string;
    withSettings?: boolean;
}) {
    return (
        <section className={withSettings ? 'mt-6' : ''}>
            <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                {label}
            </p>
            <SidebarMenu className="gap-1">
                {items.map((item) => {
                    const Icon = item.icon;
                    const active = currentUrl.startsWith(item.href);
                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={active}
                                className="h-10 rounded-lg px-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 data-[active=true]:bg-blue-700 data-[active=true]:text-white data-[active=true]:hover:bg-blue-800"
                            >
                                <Link href={item.href}>
                                    <Icon className="size-[17px]" />
                                    <span>{item.title}</span>
                                    {item.count ? (
                                        <span className="ml-auto rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 data-[active=true]:bg-white/20 data-[active=true]:text-white">
                                            {item.count}
                                        </span>
                                    ) : null}
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
                {withSettings ? (
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            isActive={currentUrl.startsWith(
                                '/super-admin/settings',
                            )}
                            className="h-10 rounded-lg px-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 data-[active=true]:bg-blue-700 data-[active=true]:text-white"
                        >
                            <Link href="/super-admin/settings">
                                <Settings className="size-[17px]" />
                                <span>System Settings</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ) : null}
            </SidebarMenu>
        </section>
    );
}
