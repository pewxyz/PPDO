<?php

use App\Http\Controllers\SuperAdminController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function (Request $request) {
        if ($request->user()->role === 'super_admin' || $request->user()->hasRole('super-admin')) {
            return redirect()->route('super-admin.dashboard');
        }

        $page = $request->user()->hasRole('admin') ? 'admin/dashboard' : 'dashboard';

        return Inertia::render($page);
    })->name('dashboard');
});

Route::middleware(['auth', 'verified', 'super_admin'])
    ->prefix('super-admin')
    ->name('super-admin.')
    ->group(function () {
        Route::get('/', [SuperAdminController::class, 'dashboard'])->name('dashboard');
        Route::get('/users', [SuperAdminController::class, 'users'])->name('users');
        Route::post('/users/{user}/approve', [SuperAdminController::class, 'approveUser'])->name('users.approve');
        Route::put('/users/{user}/role', [SuperAdminController::class, 'updateUserRole'])->name('users.role');
        Route::get('/offices', [SuperAdminController::class, 'offices'])->name('offices');
        Route::get('/submissions', [SuperAdminController::class, 'submissions'])->name('submissions');
        Route::get('/escalations', [SuperAdminController::class, 'escalations'])->name('escalations');
        Route::put('/submissions/{submission}/override', [SuperAdminController::class, 'overrideSubmission'])->name('submissions.override');
        Route::get('/reports', [SuperAdminController::class, 'reports'])->name('reports');
        Route::get('/archive', [SuperAdminController::class, 'archive'])->name('archive');
        Route::get('/settings', [SuperAdminController::class, 'settings'])->name('settings');
        Route::put('/rules', [SuperAdminController::class, 'updateRules'])->name('rules.update');
        Route::get('/audit/export', [SuperAdminController::class, 'exportCsv'])->name('audit.export');
    });

$adminModules = [
    'analytics' => 'Descriptive Analytics',
    'designs' => 'Designs',
    'variance-triage' => 'Variance Triage',
    'needs-review' => 'Needs Review',
    'reports' => 'Reports',
    'submitters' => 'Submitters',
    'approved-archive' => 'Approved Archive',
];

Route::middleware(['auth', 'verified'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () use ($adminModules) {
        Route::get('{module}', function (Request $request, string $module) use ($adminModules) {
            abort_unless($request->user()->hasAnyRole(['admin', 'super-admin']), 403);

            if (in_array($module, ['analytics', 'reports'], true)) {
                $pageTitle = $adminModules[$module];
                $pageDescription = $module === 'reports'
                    ? 'Review portfolio metrics and variance trends.'
                    : 'Explore portfolio outcomes, design mix, and variance patterns.';

                return Inertia::render('admin/portfolio-insights', [
                    'pageTitle' => $pageTitle,
                    'pageDescription' => $pageDescription,
                ]);
            }

            if ($module === 'designs') {
                return Inertia::render('admin/designs');
            }

            if ($module === 'variance-triage') {
                return Inertia::render('admin/variance-triage');
            }

            if ($module === 'needs-review') {
                return Inertia::render('admin/needs-review');
            }

            if ($module === 'submitters') {
                return Inertia::render('admin/submitters');
            }

            if ($module === 'approved-archive') {
                return Inertia::render('admin/approved-archive');
            }

            return Inertia::render('admin/module', [
                'module' => $module,
                'moduleTitle' => $adminModules[$module],
            ]);
        })
            ->whereIn('module', array_keys($adminModules))
            ->name('module');
    });

require __DIR__.'/settings.php';
