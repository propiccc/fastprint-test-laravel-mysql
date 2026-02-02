<?php

namespace App\Services;

use Exception;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Http;

class FonteService
{
    protected $account_token;

    // Konstanta endpoint API Fonnte
    protected $endpoint = [
        'send_message'  => 'https://api.fonnte.com/send',
        'add_device'    => 'https://api.fonnte.com/add-device',
        'qr_activation' => 'https://api.fonnte.com/qr',
        'get_devices'   => 'https://api.fonnte.com/get-devices',
        'device_profile' => 'https://api.fonnte.com/device',
        'delete_device' => 'https://api.fonnte.com/delete-device',
        'disconnect'    => 'https://api.fonnte.com/disconnect',

    ];

    public function __construct()
    {
        $this->account_token = env('FONTE_ACCOUNT_TOKEN');
    }

    public function makeRequest($type, $params = [], $useAccountToken = true, $deviceToken = null)
    {

        $token = $useAccountToken
            ? $this->account_token
            : ($deviceToken ?? null);

        if (!$token) {
            // return ['status' => false, 'error' => 'API token or device token is required.'];
            throw new \Exception('API token or device token is required.');
        }

        $endpoint = $this->endpoint[$type];

        // Gunakan JSON format dan pastikan Content-Type header benar
        $response = Http::withHeaders([
            'Authorization' => $token,
            'Content-Type'  => 'application/json', // Tambahkan header
        ])->post($endpoint, $params);


        Log::info("xendit respond", ['endpoint' => $endpoint, 'params' => $params, 'response' => $response->json()]);

        if ($response->failed()) {
            Log::error('Fonnte API Request Failed', [
                'endpoint' => $endpoint,
                'params'   => $params,
                'status'   => $response->status(),
                'body'     => $response->body()
            ]);

            throw new Exception('Fonnte API Request Failed: ' . $response->body(), $response->status());
        }

        Log::info('Fonnte API Response', ['endpoint' => $endpoint, 'response' => $response->json()]);
        return ['status' => true, 'data' => $response->json()];
    }
}
