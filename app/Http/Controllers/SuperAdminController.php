<?php

namespace App\Http\Controllers;

use App\Models\AuditLog;
use App\Models\DesignSubmission;
use App\Models\ProvincialOffice;
use App\Models\SystemRule;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Response;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class SuperAdminController extends Controller
{
    public function dashboard()
    {
        $rules = SystemRule::query()->firstOrCreate([]);
        $year = now()->year;
        $months = collect(range(7, 12))->map(function (int $month) use ($year) {
            $label = date('M', mktime(0, 0, 0, $month, 1));

            return [
                'month' => $label,
                'total' => DesignSubmission::query()
                    ->whereYear('created_at', $year)
                    ->whereMonth('created_at', $month)
                    ->count(),
                'approved' => DesignSubmission::query()
                    ->whereYear('created_at', $year)
                    ->whereMonth('created_at', $month)
                    ->where('status', 'approved')
                    ->count(),
            ];
        });

        $openEscalations = DesignSubmission::query()
            ->where('is_escalated', true)
            ->where('status', 'pending_override')
            ->count();

        return Inertia::render('admin/super-admin-dashboard', [
            'stats' => [
                'total_users' => User::query()->where('status', 'active')->count(),
                'new_users_this_week' => User::query()
                    ->where('status', 'active')
                    ->where('created_at', '>=', now()->subWeek())
                    ->count(),
                'active_evaluators' => User::query()
                    ->where('role', 'evaluator')
                    ->where('status', 'active')
                    ->count(),
                'pending_approvals' => User::query()->where('status', 'pending')->count(),
                'system_overrides' => $openEscalations,
                'active_offices' => ProvincialOffice::query()->where('is_active', true)->count(),
            ],
            'monthlyActivity' => $months,
            'auditLogs' => AuditLog::query()
                ->with('user:id,name,role')
                ->latest()
                ->limit(8)
                ->get(),
            'rules' => $rules,
        ]);
    }

    public function users(Request $request)
    {
        $query = User::query()->with('provincialOffice:id,name');

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        if ($search = $request->string('search')->toString()) {
            $query->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        return Inertia::render('admin/super-admin-management', [
            'title' => 'Users & Roles',
            'records' => $query->latest()->paginate(20)->withQueryString(),
            'offices' => ProvincialOffice::query()->where('is_active', true)->get(['id', 'name']),
            'filters' => ['status' => $request->query('status'), 'search' => $request->query('search')],
        ]);
    }

    public function approveUser(User $user)
    {
        $validated = request()->validate([
            'role' => ['required', Rule::in(['submitter', 'evaluator', 'super_admin'])],
            'provincial_office_id' => ['nullable', 'exists:provincial_offices,id'],
        ]);

        $user->update([
            'role' => $validated['role'],
            'provincial_office_id' => $validated['provincial_office_id'] ?? null,
            'status' => 'active',
        ]);

        if ($validated['role'] === 'super_admin') {
            $user->syncRoles(['super-admin']);
        } elseif ($validated['role'] === 'evaluator') {
            $user->syncRoles(['evaluator']);
        } else {
            $user->syncRoles([]);
        }

        $this->log($user, 'Approved user account', $user->name, 'Approved');

        return back()->with('success', "{$user->name} was approved and activated.");
    }

    public function updateUserRole(Request $request, User $user)
    {
        $validated = $request->validate([
            'role' => ['required', Rule::in(['submitter', 'evaluator', 'super_admin'])],
            'provincial_office_id' => ['nullable', 'exists:provincial_offices,id'],
            'status' => ['required', Rule::in(['pending', 'active', 'suspended'])],
        ]);

        $user->update($validated);

        $roleName = $validated['role'] === 'super_admin'
            ? 'super-admin'
            : ($validated['role'] === 'evaluator' ? 'evaluator' : null);
        $user->syncRoles($roleName ? [$roleName] : []);

        $this->log($request->user(), "Updated {$user->name}", $user->name, 'Applied');

        return back()->with('success', "{$user->name}'s role and status were updated.");
    }

    public function offices()
    {
        return Inertia::render('admin/super-admin-management', [
            'title' => 'Provincial Offices',
            'records' => ProvincialOffice::query()
                ->with('leadEvaluator:id,name')
                ->withCount('users')
                ->latest()
                ->paginate(20),
            'offices' => null,
            'filters' => [],
        ]);
    }

    public function submissions()
    {
        return Inertia::render('admin/super-admin-management', [
            'title' => 'All Submissions',
            'records' => DesignSubmission::query()
                ->with(['submittedBy:id,name', 'office:id,name'])
                ->latest()
                ->paginate(20),
            'offices' => null,
            'filters' => [],
        ]);
    }

    public function escalations()
    {
        return Inertia::render('admin/super-admin-management', [
            'title' => 'Escalations & Overrides',
            'records' => DesignSubmission::query()
                ->where('is_escalated', true)
                ->with(['submittedBy:id,name', 'office:id,name'])
                ->latest()
                ->paginate(20),
            'offices' => null,
            'filters' => [],
        ]);
    }

    public function reports()
    {
        return Inertia::render('admin/super-admin-management', [
            'title' => 'System Reports',
            'records' => AuditLog::query()->with('user:id,name,role')->latest()->paginate(20),
            'offices' => null,
            'filters' => [],
        ]);
    }

    public function archive()
    {
        return Inertia::render('admin/super-admin-management', [
            'title' => 'Archive & Backups',
            'records' => DesignSubmission::query()
                ->where('status', 'approved')
                ->with(['submittedBy:id,name', 'office:id,name'])
                ->latest()
                ->paginate(20),
            'offices' => null,
            'filters' => [],
        ]);
    }

    public function settings()
    {
        return Inertia::render('admin/super-admin-management', [
            'title' => 'System Settings',
            'records' => [],
            'rules' => SystemRule::query()->firstOrCreate([]),
            'offices' => null,
            'filters' => [],
        ]);
    }

    public function updateRules(Request $request)
    {
        $validated = $request->validate([
            'max_standard_variance' => ['required', 'numeric', 'min:0', 'decimal:0,2'],
            'variance_percent_limit' => ['required', 'integer', 'min:0', 'max:100'],
            'sla_review_days' => ['required', 'integer', 'min:1', 'max:255'],
            'auto_flag_incomplete' => ['required', 'boolean'],
        ]);

        $rules = SystemRule::query()->firstOrCreate([]);
        $rules->update($validated);
        $this->log($request->user(), 'Updated system rules', 'Global system rules', 'Applied');

        return back()->with('success', 'System rules were updated.');
    }

    public function overrideSubmission(Request $request, DesignSubmission $submission)
    {
        $validated = $request->validate([
            'decision' => ['required', Rule::in(['approved', 'rejected'])],
            'remarks' => ['required', 'string', 'max:1000'],
        ]);

        $submission->update([
            'status' => $validated['decision'],
            'is_escalated' => false,
            'override_by' => $request->user()->id,
            'override_remarks' => $validated['remarks'],
        ]);

        $this->log(
            $request->user(),
            ucfirst($validated['decision']).' escalated variance',
            $submission->reference,
            $validated['decision'] === 'approved' ? 'Approved' : 'Escalated',
        );

        return back()->with('success', "Variance {$submission->reference} was {$validated['decision']}.");
    }

    public function exportCsv()
    {
        $filename = 'audit-logs-'.now()->format('Y-m-d-His').'.csv';

        return Response::streamDownload(function () {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, ['Timestamp', 'User', 'Action', 'Target', 'Status', 'Metadata']);

            AuditLog::query()->with('user:id,name')->latest()->chunk(500, function ($logs) use ($handle) {
                foreach ($logs as $log) {
                    fputcsv($handle, [
                        $log->created_at,
                        $log->user?->name,
                        $log->action,
                        $log->target,
                        $log->status,
                        json_encode($log->metadata),
                    ]);
                }
            });
            fclose($handle);
        }, $filename, ['Content-Type' => 'text/csv']);
    }

    private function log(User $actor, string $action, string $target, string $status): void
    {
        AuditLog::create([
            'user_id' => $actor->id,
            'action' => $action,
            'target' => $target,
            'status' => $status,
        ]);
    }
}
