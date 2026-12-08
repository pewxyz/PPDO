import { Link, router, usePage } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SidebarMenu, SidebarMenuItem } from '@/components/ui/sidebar';
import { useInitials } from '@/hooks/use-initials';
import { logout } from '@/routes';

export function NavUser() {
    const { auth } = usePage().props;
    const getInitials = useInitials();

    if (!auth.user) {
        return null;
    }

    return (
        <SidebarMenu className="gap-3">
            <SidebarMenuItem>
                <div className="flex min-w-0 items-center gap-3 px-1">
                    <Avatar className="size-9 shrink-0">
                        <AvatarImage
                            src={auth.user.avatar}
                            alt={auth.user.name}
                        />
                        <AvatarFallback className="bg-blue-50 text-xs font-semibold text-blue-700">
                            {getInitials(auth.user.name)}
                        </AvatarFallback>
                    </Avatar>
                    <div className="grid min-w-0 flex-1 text-left leading-tight">
                        <span className="truncate text-sm font-semibold text-slate-800">
                            {auth.user.name}
                        </span>
                        <span className="truncate text-xs text-slate-500">
                            Workspace member
                        </span>
                    </div>
                </div>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <Link
                    href={logout()}
                    as="button"
                    onClick={() => router.flushAll()}
                    data-test="logout-button"
                    className="flex h-9 w-full items-center gap-2 rounded-lg px-2 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                    <LogOut className="size-4" />
                    Log out
                </Link>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}
