<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('system_rules', function (Blueprint $table) {
            $table->id();
            $table->decimal('max_standard_variance', 15, 2)->default(500000);
            $table->unsignedTinyInteger('variance_percent_limit')->default(15);
            $table->unsignedTinyInteger('sla_review_days')->default(5);
            $table->boolean('auto_flag_incomplete')->default(true);
            $table->timestamps();
        });

        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('action');
            $table->string('target');
            $table->enum('status', ['Applied', 'Approved', 'Escalated', 'Recorded']);
            $table->json('metadata')->nullable();
            $table->timestamps();
        });

        Schema::create('design_submissions', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('reference')->unique();
            $table->foreignId('submitted_by_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('provincial_office_id')->nullable()->constrained('provincial_offices')->nullOnDelete();
            $table->string('design_type')->default('Project Design');
            $table->string('status')->default('pending_review');
            $table->decimal('approved_budget', 15, 2)->default(0);
            $table->decimal('variance_amount', 15, 2)->nullable();
            $table->unsignedTinyInteger('variance_percent')->nullable();
            $table->boolean('is_escalated')->default(false);
            $table->foreignId('override_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('override_remarks')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('design_submissions');
        Schema::dropIfExists('audit_logs');
        Schema::dropIfExists('system_rules');
    }
};
