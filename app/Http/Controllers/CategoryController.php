<?php

namespace App\Http\Controllers;

use Exception;
use App\Models\Category;
use App\Helpers\RestApi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Validator;

class CategoryController extends Controller
{
    public function Get(Request $request)
    {
        try {
            $data = Category::query();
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
            'nama_kategory' => ['required', 'min:1', 'string'],
        ], $messageSet);

        if ($validation->fails()) {
            return RestApi::error('Validation Error', 422, $validation->errors()->messages());
        }

        $FormData = $validation->validate();
        DB::beginTransaction();
        try {
            $data = Category::create([
                'nama_kategory' => $FormData['nama_kategory']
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
            $data = Category::where('uuid', $uuid)->first();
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

            $data = Category::where('uuid', $uuid)->first();
            if (empty($data)) {
                return RestApi::error('Tidak Ada Data', 404);
            }

            $messageSet = [];
            $validation = Validator::make($request->all(), [
                'nama_kategory' => ['required', 'min:1', 'string'],
            ], $messageSet);

            if ($validation->fails()) {
                return RestApi::error('Validation Error', 422, $validation->errors()->messages());
            }

            $FormData = $validation->validate();
            $data->update([
                'nama_kategory' => $FormData['nama_kategory']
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

        $data = Category::where('uuid', $uuid)->first();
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

    public function getSelect()
    {
        try {
            $data = Category::all(['id_category', 'nama_kategory'])
                ->map(fn($item) => [
                    'label' => $item->nama_kategory,
                    'value' => $item->id_category,
                ]);
            return RestApi::success($data, 200);
        } catch (Exception $exception) {
            return RestApi::error($exception->getMessage(), $exception->getCode());
        }
    }
}
