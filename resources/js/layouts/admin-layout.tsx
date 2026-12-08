import { usePage } from '@inertiajs/react';
import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import { AdminSidebar } from '@/components/admin-sidebar';
import { SuperAdminSidebar } from '@/components/super-admin-sidebar';
import type { AppLayoutProps } from '@/types';

export default function AdminLayout({
    children,
    breadcrumbs = [],
}: AppLayoutProps) {
    const page = usePage();
    const isSuperAdmin =
        page.props.auth &&
        typeof page.props.auth === 'object' &&
        'roles' in page.props.auth &&
        Array.isArray(page.props.auth.roles) &&
        page.props.auth.roles.includes('super-admin');
    const moduleTitle =
        typeof page.props.moduleTitle === 'string'
            ? page.props.moduleTitle
            : typeof page.props.pageTitle === 'string'
              ? page.props.pageTitle
              : null;
    const pageBreadcrumbs =
        breadcrumbs.length > 0
            ? breadcrumbs
            : moduleTitle
              ? [{ title: moduleTitle, href: page.url }]
              : [];

    return (
        <AppShell variant="sidebar">
            {isSuperAdmin ? <SuperAdminSidebar /> : <AdminSidebar />}
            <AppContent variant="sidebar" className="min-w-0 overflow-x-clip">
                <AppSidebarHeader breadcrumbs={pageBreadcrumbs} />
                {children}
            </AppContent>
        </AppShell>
    );
}
