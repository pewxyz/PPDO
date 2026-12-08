import { Link, usePage } from '@inertiajs/react';
import {
    Activity,
    Archive,
    ArrowLeftRight,
    ChartNoAxesCombined,
    ClipboardCheck,
    FileText,
    LayoutGrid,
    UsersRound,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';

const adminNavigation = [
    { title: 'Overview', href: dashboard().url, icon: LayoutGrid },
    { title: 'Analytics', href: '/admin/analytics', icon: ChartNoAxesCombined },
    { title: 'Designs', href: '/admin/designs', icon: FileText },
    {
        title: 'Variance Triage',
        href: '/admin/variance-triage',
        icon: ArrowLeftRight,
    },
    {
        title: 'Needs Review',
        href: '/admin/needs-review',
        icon: ClipboardCheck,
    },
    { title: 'Reports', href: '/admin/reports', icon: Activity },
    { title: 'Submitters', href: '/admin/submitters', icon: UsersRound },
    {
        title: 'Approved Archive',
        href: '/admin/approved-archive',
        icon: Archive,
    },
];

export function AdminSidebar() {
    const { url } = usePage();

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
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent className="px-3 py-5">
                <SidebarGroup className="p-0">
                    <SidebarGroupLabel className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Workspace
                    </SidebarGroupLabel>
                    <SidebarMenu className="gap-1">
                        {adminNavigation.map((item) => {
                            const Icon = item.icon;
                            const active = url.startsWith(item.href);
                            const className =
                                'h-10 rounded-xl px-3 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 data-[active=true]:bg-blue-700 data-[active=true]:text-white data-[active=true]:hover:bg-blue-800 data-[active=true]:hover:text-white';

                            return (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={active}
                                        className={className}
                                    >
                                        <Link href={item.href}>
                                            <Icon className="size-[18px]" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="mt-auto border-t border-slate-100 px-4 py-4">
                <NavUser />
                <p className="px-2 pt-2 text-[10px] tracking-wide text-slate-400">
                    PPDO · ADMIN REVIEWER PORTAL
                </p>
            </SidebarFooter>
        </Sidebar>
    );
}
