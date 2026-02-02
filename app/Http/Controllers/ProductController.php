<?php

namespace App\Http\Controllers;

use Exception;
use App\Models\Product;
use App\Helpers\RestApi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Validator;

class ProductController extends Controller
{
    public function Get(Request $request)
    {
        try {
            $data = Product::query()->with(['status', 'category']);

            if (isset($request['status']) != null && !empty($request['status']) && $request['status'] != "") {
                $data = $data->where('status_id', $request['status']);
            }

            if (!empty($request['search'])) {
                $data = $data->where('created_at', 'LIKE', '%' . $request['search'] . '%')
                    ->orWhere('created_at', 'LIKE', '%' . $request['search'] . '%');
            }
            $data = $data->orderBy(isset($request['order']) && !empty($request['order']) ? $request['order'] : 'created_at', isset($request['direction']) ? $request['direction'] : 'desc')->paginate(!empty($request["limit"]) ? $request["limit"] : 10);
            return RestApi::success($data, 200);
        } catch (Exception $exception) {
            return RestApi::error($exception->getMessage() . 'Line : ' . $exception->getLine());
        }
    }

    public function Store(Request $request)
    {

        $messageSet = [];
        $validation = Validator::make($request->all(), [
            'nama_produk' => ['required', 'min:1', 'string'],
            'harga' => ['required', 'numeric', 'min:1'],
            'category_id' => ['required', 'numeric'],
            'status_id' => ['required', 'numeric']
        ], $messageSet);

        if ($validation->fails()) {
            return RestApi::error('Validation Error', 422, $validation->errors()->messages());
        }

        $FormData = $validation->validate();
        DB::beginTransaction();
        try {
            $data = Product::create([
                'nama_produk' => $FormData['nama_produk'],
                'harga' => $FormData['harga'],
                'category_id' => $FormData['category_id'],
                'status_id' => $FormData['status_id'],
            ]);
            DB::commit();
            return RestApi::success($data, 201, "Berhasil Di Create");
        } catch (Exception $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage());
        }
    }

    public function Show($uuid)
    {
        DB::beginTransaction();
        try {
            $data = Product::where('uuid', $uuid)->first();
            if (empty($data)) {
                return RestApi::error('Data Tidak Ada', 404);
            }
            return RestApi::success($data, 200);
        } catch (Exception $exception) {
            return RestApi::error($exception->getMessage());
        }
    }

    public function Update(Request $request, $uuid)
    {

        DB::beginTransaction();
        try {

            $data = Product::where('uuid', $uuid)->first();
            if (empty($data)) {
                return RestApi::error('Tidak Ada Data', 404);
            }

            $messageSet = [];
            $validation = Validator::make($request->all(), [
                'nama_produk' => ['required', 'min:1', 'string'],
                'harga' => ['required', 'numeric', 'min:1'],
                'category_id' => ['required', 'numeric'],
                'status_id' => ['required', 'numeric']
            ], $messageSet);

            if ($validation->fails()) {
                return RestApi::error('Validation Error', 422, $validation->errors()->messages());
            }

            $FormData = $validation->validate();
            $data->update([
                'nama_produk' => $FormData['nama_produk'],
                'harga' => $FormData['harga'],
                'category_id' => $FormData['category_id'],
                'status_id' => $FormData['status_id'],
            ]);

            DB::commit();
            return RestApi::success($data, 200, "Berhasil Di Update");
        } catch (Exception $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage());
        }
    }

    public function Destroy($uuid)
    {

        $data = Product::where('uuid', $uuid)->first();
        if (empty($data)) {
            return RestApi::error('Tidak Ada Data');
        }

        DB::beginTransaction();
        try {
            $data->delete();
            DB::commit();
            return RestApi::success(null, 200, "Data Berhasil Di Delete");
        } catch (Exception $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage());
        }
    }
}
