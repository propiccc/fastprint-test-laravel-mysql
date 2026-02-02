<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('access_menus', function (Blueprint $table) {
            $table->id();
            $table->uuid("uuid")->unique();
            $table->string('name');
            $table->string('icon')->nullable();
            $table->enum('type', ['head', 'menu'])->default('menu');
            $table->string('active')->nullable();
            $table->string('url')->nullable();
            $table->string('can')->nullable();
            $table->integer('parent_id')->default(0);

            $table->timestamps();

            $table->index(['parent_id', 'type']);
            $table->index('uuid');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('access_menus');
    }
};
