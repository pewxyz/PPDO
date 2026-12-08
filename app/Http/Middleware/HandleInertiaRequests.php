<?php

namespace App\Http\Middleware;

use App\Models\DesignSubmission;
use App\Models\ProvincialOffice;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();
        $isSuperAdmin = $user && (
            $user->role === 'super_admin'
            || $user->hasRole('super-admin')
        );

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $user,
                'roles' => $isSuperAdmin
                    ? [...$user->getRoleNames()->values()->all(), 'super-admin']
                    : $user?->getRoleNames()->values()->all() ?? [],
            ],
            'governanceBadges' => $isSuperAdmin ? [
                'pending_users' => User::query()->where('status', 'pending')->count(),
                'offices_count' => ProvincialOffice::query()->where('is_active', true)->count(),
                'open_escalations' => DesignSubmission::query()
                    ->where('is_escalated', true)
                    ->where('status', 'pending_override')
                    ->count(),
            ] : null,
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}
