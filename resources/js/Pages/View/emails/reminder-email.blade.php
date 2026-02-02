<x-mail::message>
    <div style="text-align: center;">
        <img src="{{ asset('/LandingPage/assets/img/tellgia-logo-circle-white.png') }}" alt="Tellgia Logo" style="width: 80px; margin-bottom: 20px;">
    </div>

    <h2 style="text-align: center; color: #333;">Halo, [username]!</h2>

    <p style="text-align: center; color: #555; font-size: 16px;">
        Ini adalah pengingat bahwa Anda memiliki jadwal konsultasi dengan psikolog pada:
    </p>

    <div style="text-align: center; background-color: #f3f4f6; padding: 15px; border-radius: 8px; font-size: 18px; font-weight: bold; color: #111;">
        16.00 - 16.30 WIB
    </div>

    <p style="text-align: center; color: #555; font-size: 16px; margin-top: 15px;">
        Konsultasi akan dilakukan melalui WhatsApp dengan psikolog [Nama Psikolog].
        Pastikan Anda siap dan terhubung tepat waktu.
    </p>

    <x-mail::button :url="[wa.me/111]">
        Mulai Konsultasi
    </x-mail::button>

    <p style="text-align: center; color: #555; font-size: 14px; margin-top: 20px;">
        Jika ada pertanyaan atau kendala, silakan hubungi tim support Tellgia.
    </p>

    <p style="text-align: center; color: #888; font-size: 12px;">
        &copy; {{ date('Y') }} Tellgia. Terima Kasih Telah Menggunakan jasa Kami.
    </p>
</x-mail::message>
