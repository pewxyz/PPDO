<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DesignSubmission extends Model
{
    protected $fillable = [
        'title',
        'reference',
        'submitted_by_id',
        'provincial_office_id',
        'design_type',
        'status',
        'approved_budget',
        'variance_amount',
        'variance_percent',
        'is_escalated',
        'override_by',
        'override_remarks',
    ];

    protected static function booted(): void
    {
        static::saving(function (DesignSubmission $submission) {
            $rules = SystemRule::query()->first();
            if (! $rules) {
                return;
            }

            $varianceAmountExceeded = $submission->variance_amount !== null
                && (float) $submission->variance_amount > (float) $rules->max_standard_variance;
            $variancePercentExceeded = $submission->variance_percent !== null
                && (int) $submission->variance_percent > $rules->variance_percent_limit;

            if ($varianceAmountExceeded || $variancePercentExceeded) {
                $submission->is_escalated = true;
                $submission->status = 'pending_override';
            }
        });
    }

    protected function casts(): array
    {
        return [
            'approved_budget' => 'decimal:2',
            'variance_amount' => 'decimal:2',
            'variance_percent' => 'integer',
            'is_escalated' => 'boolean',
        ];
    }

    public function submittedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'submitted_by_id');
    }

    public function office(): BelongsTo
    {
        return $this->belongsTo(ProvincialOffice::class, 'provincial_office_id');
    }

    public function overrideBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'override_by');
    }
}
