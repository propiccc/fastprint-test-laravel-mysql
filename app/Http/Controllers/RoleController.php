<?php

namespace App\Http\Controllers;

use Exception;
use App\Helpers\RestApi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Illuminate\Support\Facades\Validator;

class RoleController extends Controller
{
    public function get(Request $request)
    {
        try {
            if (!empty($request['search'])) {
                $data = Role::where('name', 'LIKE', '%' . $request['search'] . '%')
                    ->orderBy(isset($request['order_by']) && !empty($request['order_by']) ? $request['order_by'] : 'created_at', isset($request['direction']) ? $request['direction'] : 'desc')
                    ->paginate(!empty($request["limit"]) ? $request["limit"] : 10);
            } else {
                $data = Role::orderBy(isset($request['order_by']) && !empty($request['order_by']) ? $request['order_by'] : 'created_at', isset($request['direction']) ? $request['direction'] : 'desc')->paginate(!empty($request["limit"]) ? $request["limit"] : 10);
            }
            return RestApi::success($data, 200);
        } catch (Exception $exception) {
            return RestApi::error($exception->getMessage());
        }
    }

    public function permissions($uuid)
    {
        try {
            $role = Role::where('id', $uuid)->first();
            if (empty($role)) {
                return RestApi::error('Role tidak ditemukan', 404);
            }

            $permissions = $role->permissions->map(fn($p) => ['id' => $p->id, 'name' => $p->name]);
            return RestApi::success($permissions, 200);
        } catch (Exception $exception) {
            return RestApi::error($exception->getMessage());
        }
    }

    public function updatePermissions(Request $request, $id)
    {
        $role = Role::find($id);

        if (!$role) {
            return RestApi::error('Tidak Ada Role', 404);
        }

        $validated = Validator::make($request->all(), [
            'permissions' => ['nullable', 'array'],
            'permissions.*' => ['integer', 'exists:permissions,id'],
        ])->validate();

        DB::beginTransaction();
        try {
            $permissions = Permission::whereIn(
                'id',
                $validated['permissions'] ?? []
            )
                ->where('guard_name', $role->guard_name)
                ->get();

            // SYNC (NO DOUBLE)
            $role->syncPermissions($permissions);
            DB::commit();

            return RestApi::success(
                [],
                200,
                'Permissions updated'
            );
        } catch (\Throwable $e) {
            DB::rollBack();
            return RestApi::error($e->getMessage());
        }
    }


    public function store(Request $request)
    {

        $messageSet = [];
        $validation = Validator::make($request->all(), [
            'role_name' => ['required', 'string', 'min:2'],
        ], $messageSet);

        if ($validation->fails()) {
            return RestApi::error('Validation Error', 422, $validation->errors()->messages());
        }

        $FormData = $validation->validate();
        DB::beginTransaction();
        try {
            $data = Role::create([
                'name' => $FormData['role_name'],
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
            $data = Role::where('id', $uuid)->first();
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

        $data = Role::where('id', $uuid)->first();
        if (empty($data)) {
            return RestApi::error('Tidak Ada Data', 404);
        }

        $messageSet = [];
        $validation = Validator::make($request->all(), [
            'role_name' => ['required', 'string', 'min:4', 'unique:roles,name,' . $data->id],
        ], $messageSet);

        if ($validation->fails()) {
            return RestApi::error('Validation Error', 422, $validation->errors()->messages());
        }

        $FormData = $validation->validate();


        DB::beginTransaction();
        try {

            $data->update(['name' => $FormData['role_name']]);

            DB::commit();
            return RestApi::success($data, 200, "Berhasil Di Update");
        } catch (Exception $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage());
        }
    }

    public function Destroy($uuid)
    {

        $data = Role::where('id', $uuid)->first();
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
