<div
    style="max-width: 600px; margin: 40px auto; background: #ffffff; padding: 24px;
    border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    font-family: Arial, Helvetica, sans-serif;">

    <div style="text-align: center; margin-bottom: 24px;">
        <img
            src="{{ env('APP_URL') }}resources/js/Asset/logo-reka.png"
            alt="ReKa.id Logo"
            style="width: 90px;"
        />
    </div>

    <h2 style="color: #1f2937; margin-bottom: 12px;">
        Halo, {{ $data['user']['name'] }} 👋
    </h2>

    <p style="color: #4b5563; font-size: 15px; line-height: 1.6;">
        Terima kasih telah mendaftar di <strong>ReKa.id</strong>.
        Untuk mengaktifkan akun Anda, silakan gunakan kode verifikasi berikut:
    </p>

    <div
        style="margin: 20px 0; padding: 14px 20px; background: #f3f4f6;
        border-radius: 8px; font-size: 22px; font-weight: bold;
        letter-spacing: 2px; color: #111827; display: inline-block;">
        {{ $data['code'] }}
    </div>

    <p style="color: #4b5563; font-size: 15px; line-height: 1.6;">
        Atau, Anda juga dapat langsung memverifikasi email dengan menekan tombol di bawah ini:
    </p>

    <a
        href="{{ env('APP_URL') }}/email-verif/{{ $data['uuid'] }}"
        style="display: inline-block; margin-top: 12px;
        background-color: #3173C8; color: #ffffff;
        padding: 12px 24px; text-decoration: none;
        border-radius: 8px; font-size: 15px; font-weight: bold;">
        Verifikasi Email
    </a>

    <p style="color: #6b7280; font-size: 13px; margin-top: 28px; line-height: 1.5;">
        Jika Anda tidak merasa melakukan pendaftaran di ReKa.id,
        silakan abaikan email ini.
    </p>

    <p style="color: #9ca3af; font-size: 12px; margin-top: 20px;">
        &copy; {{ date('Y') }} ReKa.id. All rights reserved.
    </p>
</div>

