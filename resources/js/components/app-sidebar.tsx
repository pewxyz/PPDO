import { Link } from '@inertiajs/react';
import { LayoutGrid, ShieldCheck, Sun, UserRound } from 'lucide-react';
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
import { edit as appearance } from '@/routes/appearance';
import { edit as profile } from '@/routes/profile';
import { edit as security } from '@/routes/security';
import { usePage } from '@inertiajs/react';

const navigation = [
    { title: 'Dashboard', href: dashboard(), icon: LayoutGrid },
    { title: 'Profile', href: profile(), icon: UserRound },
    { title: 'Security', href: security(), icon: ShieldCheck },
    { title: 'Appearance', href: appearance(), icon: Sun },
];

export function AppSidebar() {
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
                        {url.startsWith('/dashboard') ? 'Workspace' : 'Account'}
                    </SidebarGroupLabel>
                    <SidebarMenu className="gap-1">
                        {navigation
                            .filter(
                                (item) =>
                                    item.title === 'Dashboard' ||
                                    !url.startsWith('/dashboard'),
                            )
                            .map((item) => {
                                const active = url.startsWith(item.href.url);

                                return (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={active}
                                            className="h-10 rounded-xl px-3 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 data-[active=true]:bg-blue-700 data-[active=true]:text-white data-[active=true]:hover:bg-blue-800 data-[active=true]:hover:text-white"
                                        >
                                            <Link href={item.href}>
                                                <item.icon className="size-[18px]" />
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
                    PPDO · SECURE WORKSPACE
                </p>
            </SidebarFooter>
        </Sidebar>
    );
}
