<?php

namespace Database\Seeders;

use App\Models\Testimonial;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TestimonialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Daftar nama file yang sudah ada di:
        // public/storage/testimonials/ → pastikan symlink sudah dibuat!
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

        $testimonials = [
            ['Sarah Wijaya', 'Fresh Graduate', 'ReKa.id sangat membantu saya dalam mempersiapkan CV dan interview. Sekarang saya sudah diterima di perusahaan impian!'],
            ['Ahmad Rizki', 'Career Switcher', 'Program Career Consultation-nya luar biasa! Mentor sangat profesional dan memberikan guidance yang tepat untuk karir saya.'],
            ['Dinda Pratiwi', 'Job Seeker', 'Webinar Series ReKa.id selalu update dengan tren industri terkini. Sangat recommended untuk yang ingin upgrade skill!'],
            ['Budi Santoso', 'Entry Level', 'Thanks to ReKa.id, saya bisa lebih percaya diri saat interview dan akhirnya landed my first job!'],
            ['Rina Kusuma', 'Data Analyst', 'Mentor ReKa.id super helpful! Dapet banyak insight untuk karir di bidang data.'],
            ['Bagas Putra', 'UX Designer', 'Webinar ReKa.id bener-bener ngubah cara pandangku soal desain digital. Insightful banget!'],
            ['Yusuf Rahman', 'Intern', 'Berkat ReKa.id aku dapet kesempatan magang di startup impian. Worth it banget!'],
            ['Lina Sari', 'Software Engineer', 'ReKa.id membantu saya mempersiapkan technical interview dengan sangat baik. Materinya relevan dan praktis.'],
            ['Fajar Nugroho', 'Product Manager', 'Pelatihan product management-nya sangat aplikatif. Langsung bisa dipraktikkan di pekerjaan sehari-hari.'],
            ['Dewi Anggraini', 'HR Specialist', 'Sebagai recruiter, saya lihat kualitas kandidat dari ReKa.id sangat tinggi. Mereka siap kerja!'],
            ['Eko Setiawan', 'Freelancer', 'Berhasil meningkatkan portofolio dan personal branding lewat bimbingan ReKa.id. Klien jadi lebih percaya!'],
            ['Maya Putri', 'Marketing Executive', 'Insight dari webinar ReKa.id membantu saya mengoptimalkan strategi digital marketing di perusahaan.'],
            ['Rudi Hartono', 'Finance Analyst', 'Panduan karir dan resume untuk bidang keuangan sangat spesifik dan membantu. Highly recommended!'],
        ];

        foreach ($imageFiles as $index => $fileName) {
            if (!isset($testimonials[$index])) break;

            [$name, $position, $message] = $testimonials[$index];

            Testimonial::create([
                'name' => $name,
                'image' => "{$fileName}",
                'position' => $position,
                'rating' => 5,
                'message' => $message,
            ]);
        }

        $this->command->info('Testimonial seeder ' . count($imageFiles) . ' data berhasil.');
    }
}
