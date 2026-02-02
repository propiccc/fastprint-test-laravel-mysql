<?php

namespace Database\Seeders;

use App\Models\AccessMenu;
use Illuminate\Database\Seeder;

class WebinarSeriesMenuSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Find the parent menu (Master Services)
        $masterServices = AccessMenu::where('name', 'Master Services')
            ->orWhere('name', 'master-services')
            ->first();

        if (!$masterServices) {
            echo "⚠ Master Services menu not found. Please create it first.\n";
            return;
        }

        // Create Webinar Series menu
        AccessMenu::firstOrCreate(
            ['name' => 'Webinar Series'],
            [
                'url' => '/services/webinar-series',
                'parent_id' => $masterServices->id,
                'type' => 'menu',
            ]
        );

        echo "✓ Webinar Series Menu created successfully!\n";
    }
}
