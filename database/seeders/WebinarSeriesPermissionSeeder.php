<?php

namespace Database\Seeders;

use Spatie\Permission\Models\Permission;
use Illuminate\Database\Seeder;

class WebinarSeriesPermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [
            'webinar-series-get',
            'webinar-series-create',
            'webinar-series-update',
            'webinar-series-delete'
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(
                ['name' => $permission],
                ['guard_name' => 'web']
            );
        }

        echo "✓ Webinar Series Permissions created successfully!\n";
    }
}
