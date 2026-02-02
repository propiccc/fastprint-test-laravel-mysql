<div
    style="max-width: 500px; margin: auto; font-family: Arial, sans-serif; background-color: #fff; padding: 20px; border-radius: 10px; box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1); text-align: center;">

    <h2 style="color: #333; margin-bottom: 10px;">Halo, {{ $data->Customer->name }}!</h2>

    <p style="color: #555; font-size: 16px;">
        Kami ingin mengingatkan bahwa Anda memiliki jadwal kursus dengan pengajar pada tanggal
        {{ $data->scedule_date }}
    </p>

    <div
        style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; font-size: 18px; font-weight: bold; color: #111; margin: 15px 0;">
        {{ $data->MainClassTime->time }}
    </div>

    <p style="color: #555; font-size: 16px;">
        Kursus akan dilakukan melalui Digital Meet (zoom, google meet, etc), Berikut Link meet untuk kursus <a href="{{$data->meet_link}}" target="_blank">(Link Meet Kursus)</a> bersama pengajar
        <strong>{{ $data->Tentor->name }}</strong>.
        Pastikan Anda siap dan terhubung tepat waktu.
    </p>

    <p style="color: #777; font-size: 14px; margin-top: 20px;">
        Jika ada pertanyaan atau kendala, jangan ragu untuk menghubungi tim support Statmate.
    </p>

    <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">

    <p style="color: #888; font-size: 12px;">
        &copy; {{ date('Y') }} Statmate. Terima kasih telah menggunakan layanan kami.
    </p>
</div>
