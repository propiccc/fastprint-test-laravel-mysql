<?php

namespace App\Helpers;

use App\Models\NumberingsValue;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use App\Models\NumberingValue;
use Carbon\Carbon;

class NumberingHelper
{

    public static function generate(string $type, string $prefix = '', int $padding = 4): string
    {
        $now = Carbon::now();
        $year = $now->year;
        $month = $now->month;

        return DB::transaction(function () use ($type, $year, $month, $prefix, $padding) {
            // cari record sesuai type, year, month
            $record = NumberingValue::lockForUpdate()->firstOrCreate(
                [
                    'type' => $type,
                    'year' => $year,
                    'month' => $month,
                ],
                [
                    'type' => $type,
                    'year' => $year,
                    'month' => $month,
                    'last_value' => 0,
                ]
            );

            // increment last_value
            $record->last_value += 1;
            $record->save();

            // format nomor -> contoh: INV/2025/10/00001
            $number = $prefix
                . '/' . $year
                . '/' . str_pad($month, 2, '0', STR_PAD_LEFT)
                . '/' . str_pad($record->last_value, $padding, '0', STR_PAD_LEFT);

            return $number;
        });
    }
}
