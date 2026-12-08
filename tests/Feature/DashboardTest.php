<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_the_login_page()
    {
        $response = $this->get(route('dashboard'));
        $response->assertRedirect(route('login'));
    }

    public function test_authenticated_users_can_visit_the_dashboard()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->get(route('dashboard'));
        $response->assertInertia(fn (Assert $page) => $page->component('dashboard'));
    }

    public function test_admins_receive_the_admin_dashboard()
    {
        $adminRole = Role::create(['name' => 'admin', 'guard_name' => 'web']);
        $user = User::factory()->create();
        $user->assignRole($adminRole);
        $this->actingAs($user);

        $response = $this->get(route('dashboard'));
        $response->assertInertia(fn (Assert $page) => $page->component('admin/dashboard'));
    }

    public function test_super_admins_receive_the_admin_dashboard()
    {
        $superAdminRole = Role::create(['name' => 'super-admin', 'guard_name' => 'web']);
        $user = User::factory()->create();
        $user->assignRole($superAdminRole);
        $this->actingAs($user);

        $response = $this->get(route('dashboard'));
        $response->assertRedirect('/super-admin');
    }

    public function test_regular_users_cannot_open_admin_modules()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $this->get('/admin/analytics')->assertForbidden();
    }

    public function test_admins_can_open_every_admin_module()
    {
        $adminRole = Role::create(['name' => 'admin', 'guard_name' => 'web']);
        $user = User::factory()->create();
        $user->assignRole($adminRole);
        $this->actingAs($user);

        foreach ([
            'analytics',
            'designs',
            'variance-triage',
            'needs-review',
            'reports',
            'submitters',
            'approved-archive',
        ] as $module) {
            $response = $this->get("/admin/{$module}");

            if (in_array($module, ['analytics', 'reports'], true)) {
                $response->assertInertia(
                    fn (Assert $page) => $page
                        ->component('admin/portfolio-insights')
                        ->where(
                            'pageTitle',
                            $module === 'reports'
                                ? 'Reports'
                                : 'Descriptive Analytics',
                        ),
                );

                continue;
            }

            if (
                in_array(
                    $module,
                    [
                        'designs',
                        'variance-triage',
                        'needs-review',
                        'submitters',
                        'approved-archive',
                    ],
                    true,
                )
            ) {
                $response->assertInertia(
                    fn (Assert $page) => $page->component(
                        $module === 'submitters'
                            ? 'admin/submitters'
                            : ($module === 'approved-archive'
                                ? 'admin/approved-archive'
                                : "admin/{$module}"),
                    ),
                );

                continue;
            }

            $response->assertInertia(
                fn (Assert $page) => $page
                    ->component('admin/module')
                    ->where('module', $module),
            );
        }
    }

    public function test_super_admins_can_open_admin_modules()
    {
        $superAdminRole = Role::create(['name' => 'super-admin', 'guard_name' => 'web']);
        $user = User::factory()->create();
        $user->assignRole($superAdminRole);
        $this->actingAs($user);

        $this->get('/admin/approved-archive')->assertInertia(
            fn (Assert $page) => $page
                ->component('admin/approved-archive'),
        );
    }
}
