<?php

namespace App\Http\Controllers;

use Exception;
use App\Helpers\RestApi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Permission;
use Illuminate\Support\Facades\Validator;

class PermissionController extends Controller
{
    public function get(Request $request)
    {
        try {

            $data = Permission::query();

            if (!empty($request['search'])) {
                $data = $data->where('name', 'LIKE', '%' . $request['search'] . '%')
                    ->orderBy(isset($request['order_by']) && !empty($request['order_by']) ? $request['order_by'] : 'created_at', isset($request['direction']) ? $request['direction'] : 'desc')
                    ->paginate(!empty($request["limit"]) ? $request["limit"] : 10);
            } else {
                $data = $data->orderBy(isset($request['order_by']) && !empty($request['order_by']) ? $request['order_by'] : 'created_at', isset($request['direction']) ? $request['direction'] : 'desc')->paginate(!empty($request["limit"]) ? $request["limit"] : 10);
            }

            return RestApi::success($data, 200);
        } catch (Exception $exception) {
            return RestApi::error($exception->getMessage());
        }
    }

    public function getSelect()
    {
        try {
            $data = Permission::all(['id', 'name'])
                ->map(fn($item) => [
                    'label' => $item->name,
                    'value' => $item->id,
                ]);
            return RestApi::success($data, 200);
        } catch (Exception $exception) {
            return RestApi::error($exception->getMessage(), $exception->getCode());
        }
    }

    public function store(Request $request)
    {

        $messageSet = [];
        $validation = Validator::make($request->all(), [
            'permission_name' => ['required', 'string', 'min:2'],
            'type' => ['required', 'in:perm,menu'],
        ], $messageSet);

        if ($validation->fails()) {
            return RestApi::error('Validation Error', 422, $validation->errors()->messages());
        }

        $FormData = $validation->validate();
        DB::beginTransaction();
        try {
            $data = Permission::create([
                'name' => $FormData['permission_name'],
                'type' => $FormData['type'],
            ]);

            DB::commit();
            return RestApi::success($data, 201, "Berhasil Di Create");
        } catch (Exception $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage());
        }
    }

    public function show($uuid)
    {
        DB::beginTransaction();
        try {
            $data = Permission::where('id', $uuid)->first();
            if (empty($data)) {
                return RestApi::error('Data Tidak Ada', 404);
            }
            return RestApi::success($data, 200);
        } catch (Exception $exception) {
            return RestApi::error($exception->getMessage());
        }
    }

    public function update(Request $request, $uuid)
    {

        $data = Permission::where('id', $uuid)->first();
        if (empty($data)) {
            return RestApi::error('Tidak Ada Data', 404);
        }

        $messageSet = [];
        $validation = Validator::make($request->all(), [
            'permission_name' => ['required', 'string', 'min:4', 'unique:roles,name,' . $data->id],
            'type' => ['required', 'in:perm,menu'],
        ], $messageSet);

        if ($validation->fails()) {
            return RestApi::error('Validation Error', 422, $validation->errors()->messages());
        }

        $FormData = $validation->validate();

        DB::beginTransaction();
        try {

            $data->update([
                'name' => $FormData['permission_name'],
                'type' => $FormData['type']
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

        $data = Permission::where('id', $uuid)->first();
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
