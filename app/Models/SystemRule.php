<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SystemRule extends Model
{
    protected $fillable = [
        'max_standard_variance',
        'variance_percent_limit',
        'sla_review_days',
        'auto_flag_incomplete',
    ];

    protected function casts(): array
    {
        return [
            'max_standard_variance' => 'decimal:2',
            'variance_percent_limit' => 'integer',
            'sla_review_days' => 'integer',
            'auto_flag_incomplete' => 'boolean',
        ];
    }
}
