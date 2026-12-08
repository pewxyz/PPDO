<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $superRole = Role::firstOrCreate(['name' => 'super-admin', 'guard_name' => 'web']);
        $adminRole = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
        Role::firstOrCreate(['name' => 'evaluator', 'guard_name' => 'web']);

        $testUser = User::query()->updateOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Test User',
                'role' => 'submitter',
                'status' => 'active',
                'password' => 'password',
                'email_verified_at' => now(),
            ]
        );

        $admin = User::query()->updateOrCreate(
            ['email' => 'admin@ppdo.test'],
            [
                'name' => 'PPDO Admin',
                'role' => 'evaluator',
                'status' => 'active',
                'password' => 'password',
                'email_verified_at' => now(),
            ]
        );
        $admin->assignRole($adminRole);

        $superAdmin = User::query()->updateOrCreate(
            ['email' => 'superadmin@ppdo.test'],
            [
                'name' => 'PPDO Super Admin',
                'role' => 'super_admin',
                'status' => 'active',
                'password' => 'password',
                'email_verified_at' => now(),
            ]
        );
        $superAdmin->assignRole($superRole);

        $testUser->syncRoles([]);
    }
}
