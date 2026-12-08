<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->enum('role', ['submitter', 'evaluator', 'super_admin'])->default('submitter')->after('password');
            $table->enum('status', ['pending', 'active', 'suspended'])->default('pending')->after('role');
            $table->foreignId('provincial_office_id')->nullable()->after('status');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'status', 'provincial_office_id']);
        });
    }
};
