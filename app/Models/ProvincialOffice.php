<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ProvincialOffice extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'code', 'lead_evaluator_id', 'is_active'];

    protected function casts(): array
    {
        return ['is_active' => 'boolean'];
    }

    public function leadEvaluator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'lead_evaluator_id');
    }

    public function users(): HasMany
    {
        return $this->hasMany(User::class, 'provincial_office_id');
    }

    public function submissions(): HasMany
    {
        return $this->hasMany(DesignSubmission::class, 'provincial_office_id');
    }
}
