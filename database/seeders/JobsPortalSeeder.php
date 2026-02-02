<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\JobsPortal;

class JobsPortalSeeder extends Seeder
{
    public function run(): void
    {
        $imageFiles = [
            '3nBd8.jpeg',
            '4DyUE.png',
            '4jLGB.png',
            '9acKz.jpeg',
            '9u8NK.png',
            'bR84m.png',
            'DP7D6.jpeg',
            'fEIuC.jpeg',
            'FpiZu.jpeg',
            'FwJxl.png',
            'jgjsr.jpeg',
            'KKMMs.jpeg',
            'lmlfe.jpeg',
        ];

        $jobs = [
            ['Tokopedia', 'Software Engineer Intern', 'Jakarta, Indonesia', 'internship'],
            ['Gojek', 'Data Analyst Intern', 'Jakarta, Indonesia', 'internship'],
            ['Traveloka', 'Frontend Engineer', 'Jakarta, Indonesia', 'full_time'],
            ['Bukalapak', 'Product Manager', 'Bandung, Indonesia', 'full_time'],
            ['Shopee', 'UI/UX Designer', 'Jakarta, Indonesia', 'contract'],
            ['Bank BCA', 'IT Infrastructure', 'Jakarta, Indonesia', 'full_time'],
            ['Telkom Indonesia', 'Backend Developer', 'Bandung, Indonesia', 'full_time'],
            ['DANA', 'Business Analyst', 'Jakarta, Indonesia', 'full_time'],
            ['Mandiri', 'Finance Analyst', 'Jakarta, Indonesia', 'full_time'],
            ['Ruangguru', 'Content Creator Intern', 'Jakarta, Indonesia', 'internship'],
            ['OVO', 'Marketing Specialist', 'Jakarta, Indonesia', 'full_time'],
            ['Bluebird', 'HR Generalist', 'Jakarta, Indonesia', 'full_time'],
            ['XL Axiata', 'Network Engineer', 'Jakarta, Indonesia', 'full_time'],
        ];

        foreach ($jobs as $index => $job) {
            [$company, $title, $address, $category] = $job;

            JobsPortal::create([
                'image'        => $imageFiles[$index] ?? $imageFiles[0],
                'company_name' => $company,
                'logo'         => $imageFiles[$index] ?? $imageFiles[0],
                'title'        => $title,
                'address'      => $address,
                'category'     => $category,
                'deadline'     => now()->addDays(rand(7, 60)),
                'description'  => "Kesempatan bergabung sebagai {$title} di {$company}. Cari kandidat yang passionate & siap scale up kariernya.",
                'link'         => 'https://google.com',
            ]);
        }

        $this->command->info(count($jobs) . ' data job portal berhasil disimpan.');
    }
}
